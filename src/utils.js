/**
 * 工具函数模块
 * 包含埋点系统所需的基础工具函数
 */

/**
 * 对象转 query 字符串
 * @param {Object} obj - 待转换对象
 * @returns {string} query字符串
 * @example
 * obj2query({aaa: 'hello', bb: 123}) // 'aaa=hello&bb=123'
 */
export function obj2query(obj) {
  if (!obj) {
    return '';
  }
  const arr = [];
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      if (value !== undefined && value !== null) {
        arr.push(key + '=' + encodeURIComponent(value));
      }
    }
  }
  return arr.join('&');
}

/**
 * URL 拼接
 * @param {string} url - 基础URL
 * @param {string} query - query参数
 * @returns {string} 拼接后的URL
 * @example
 * urlJoin('http://duiba.com.cn', 'aaa=hello') // 'http://duiba.com.cn?aaa=hello'
 */
export function urlJoin(url, query) {
  if (!query) {
    return url;
  }
  url += url.indexOf('?') < 0 ? '?' : '';
  url += url[url.length - 1] === '?' ? '' : '&';
  return url + query;
}

/**
 * 动态加载 JS 脚本
 * @param {string} url - JS脚本地址
 * @param {HTMLElement} [parentNode=document.head] - 父节点
 * @returns {Promise<boolean>}
 */
export function appendJsScript(url, parentNode = document.head) {
  return new Promise((resolve, reject) => {
    const scriptEl = document.createElement('script');
    scriptEl.src = url;
    scriptEl.onload = function () {
      if (scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
      resolve(true);
    };
    scriptEl.onerror = function () {
      if (scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
      reject(new Error('网络异常: ' + url));
    };
    parentNode.appendChild(scriptEl);
  });
}

/**
 * 获取 DOM 元素引用
 * @param {string|HTMLElement} ele - 选择器或元素
 * @returns {HTMLElement|null}
 */
export function getReference(ele) {
  if (ele instanceof HTMLElement) {
    return ele;
  } else if (typeof ele === 'string') {
    return document.querySelector(ele);
  }
  return null;
}

/**
 * 深拷贝对象（简单实现）
 * @param {Object} obj - 待拷贝对象
 * @returns {Object}
 */
export function deepClone(obj) {
  if (!obj || typeof obj !== 'object') {
    return obj;
  }
  return JSON.parse(JSON.stringify(obj));
}
