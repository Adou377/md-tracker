/**
 * 网络请求模块
 * 包含 JSONP 和 AJAX 请求实现
 */
import { obj2query, urlJoin, appendJsScript } from './utils.js';

/**
 * JSONP 跨域请求
 * @param {string} url - 请求地址
 * @param {Object} [params={}] - 请求参数
 * @returns {Promise<boolean>}
 */
export function jsonp(url, params = {}) {
  params._t = Date.now();
  const realUrl = urlJoin(url, obj2query(params));
  return appendJsScript(realUrl);
}

/**
 * AJAX 请求
 * @param {string} url - 请求地址
 * @param {Object} [params={}] - 请求参数
 * @param {string} [method='get'] - 请求方法
 * @param {Object} [headers={}] - 请求头
 * @param {string} [requestContentType='form'] - 内容类型
 * @returns {Promise<string>}
 */
export function ajax(url, params = {}, method = 'get', headers = {}, requestContentType = 'form') {
  return new Promise((resolve, reject) => {
    let xhr;

    // 兼容性处理
    if (window.XMLHttpRequest) {
      xhr = new XMLHttpRequest();
    } else if (window.ActiveXObject) {
      xhr = new window.ActiveXObject('Microsoft.XMLHTTP');
    } else {
      reject(new Error('浏览器不支持 XMLHttpRequest'));
      return;
    }

    // 过滤 undefined 值
    if (params) {
      params = JSON.parse(JSON.stringify(params));
    }

    const isGet = method.toUpperCase() === 'GET';
    let body;
    const now = Date.now();

    // 根据内容类型处理请求体
    switch (requestContentType) {
      case 'form':
        headers['Content-Type'] = 'application/x-www-form-urlencoded';
        params._t = now;
        body = obj2query(params);
        break;
      case 'json':
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(params);
        break;
      case 'plain':
        headers['Content-Type'] = 'text/plain';
        body = params;
        break;
      default:
        headers['Content-Type'] = 'application/x-www-form-urlencoded';
        params._t = now;
        body = obj2query(params);
    }

    let openUrl = url;

    // 支持 URL 预处理钩子
    const urlProcess = window['url_process'];
    if (urlProcess) {
      openUrl = urlProcess(openUrl);
    }

    if (isGet) {
      openUrl = urlJoin(openUrl, body);
    } else {
      openUrl = urlJoin(openUrl, '_t=' + now);
    }

    xhr.timeout = 10000;
    xhr.open(method, openUrl, true);

    // 设置请求头
    for (const key in headers) {
      if (Object.prototype.hasOwnProperty.call(headers, key)) {
        xhr.setRequestHeader(key, headers[key]);
      }
    }

    xhr.responseType = 'text';

    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        resolve(xhr.response);
      }
    };

    xhr.onerror = () => {
      reject(new Error('网络错误，请检查网络是否通畅'));
    };

    xhr.onloadend = () => {
      const { status } = xhr;
      if (status !== 200) {
        let message = '网络错误，请检查网络是否通畅';
        switch (status) {
          case 404:
            message = url + ' 404 (Not Found)';
            break;
          case 429:
            message = '活动太火爆了，请稍后再试~';
            try {
              const respObj = JSON.parse(xhr.response);
              if (respObj.message) {
                message = respObj.message;
              }
            } catch (e) {
              // 忽略解析错误
            }
            break;
        }
        reject(new Error(message));
      }
    };

    xhr.ontimeout = () => {
      reject(new Error('请求超时'));
    };

    if (isGet) {
      xhr.send();
    } else {
      xhr.send(body);
    }
  });
}
