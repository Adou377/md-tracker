/**
 * 自动埋点核心模块
 * 使用 IntersectionObserver 实现曝光监听
 * 使用 MutationObserver 监听 DOM 变化动态绑定事件
 */
import { getReference } from './utils.js';
import { ajax, jsonp } from './request.js';

// 已曝光记录
const showedMapper = {};

// 默认配置
const defaultConfig = {
  exposureUrl: '/exposure/standard',
  clickUrl: '/log/click',
  useJsonp: true
};

let config = { ...defaultConfig };

/**
 * 设置全局配置
 * @param {Object} options - 配置选项
 */
export function setConfig(options) {
  config = { ...defaultConfig, ...options };
}

/**
 * 获取当前配置
 * @returns {Object}
 */
export function getConfig() {
  return { ...config };
}

/**
 * 分割字符串
 */
function split(str, separator) {
  return str.split(separator);
}

/**
 * 校验埋点参数
 * @param {Object} param - 埋点参数
 * @returns {boolean}
 */
function validateParam(param) {
  if (!param) {
    console.warn('[md-tracker] 参数不能为空');
    return false;
  }
  if (!param.dcm) {
    console.warn('[md-tracker] dcm 必填。当前的参数为：', param);
    return false;
  }
  if (!param.dpm && !param.dom) {
    console.warn('[md-tracker] dpm 和 dom 至少有一个。当前的参数为：', param);
    return false;
  }
  if (param.dpm && split(param.dpm, '.').length !== 4) {
    console.warn('[md-tracker] dpm 格式不正确，应为4段。当前的参数为：', param);
    return false;
  }
  if (param.dom && split(param.dom, '.').length !== 4) {
    console.warn('[md-tracker] dom 格式不正确，应为4段。当前的参数为：', param);
    return false;
  }
  if (split(param.dcm, '.').length !== 4) {
    console.warn('[md-tracker] dcm 格式不正确，应为4段。当前的参数为：', param);
    return false;
  }
  return true;
}

/**
 * 发送点击埋点
 * @param {Object} data - 埋点数据
 */
function doClickLog(data) {
  if (!validateParam(data)) {
    return;
  }
  ajax(config.clickUrl, data).catch(err => {
    console.warn('[md-tracker] 点击埋点发送失败:', err.message);
  });
}

/**
 * 发送曝光埋点
 * @param {Object} data - 埋点数据
 */
function doExposureLog(data) {
  if (!validateParam(data)) {
    return;
  }
  const url = (data.domain || '') + config.exposureUrl;
  if (config.useJsonp) {
    jsonp(url, data).catch(err => {
      console.warn('[md-tracker] 曝光埋点发送失败:', err.message);
    });
  } else {
    ajax(url, data).catch(err => {
      console.warn('[md-tracker] 曝光埋点发送失败:', err.message);
    });
  }
}

/**
 * 为单个元素生成曝光监听
 * @param {Object} item - 埋点配置项
 */
function generatorShow(item) {
  const element = getReference(item.ele);
  if (!element) return;

  if (!item || !validateParam(item.data)) {
    return;
  }

  const observer = new IntersectionObserver((changes) => {
    const { once = true, ele, data = {} } = item;

    changes.forEach((change) => {
      // 元素出现在视口中
      if (change.intersectionRatio > 0) {
        // 已经曝光过了
        if (showedMapper[ele]) {
          return;
        }
        showedMapper[ele] = true;
        observer.unobserve(change.target);

        // 发送曝光埋点
        doExposureLog(data);
      } else {
        // 元素消失在视口
        if (!once) {
          // 如果需要多次曝光，重置状态
          showedMapper[ele] = false;
        }
      }
    });
  }, {});

  observer.observe(element);
}

/**
 * 注册曝光监听
 * @param {Array} items - 埋点配置数组
 */
function registryIntersectionObserver(items) {
  items.forEach((item) => {
    if (typeof item.ele === 'string') {
      generatorShow(item);
    } else if (Array.isArray(item.ele)) {
      // 支持多个选择器
      item.ele.forEach((eleChild) => {
        generatorShow({ ...item, ele: eleChild });
      });
    }
  });
}

/**
 * 执行曝光埋点初始化
 * @param {Array} items - 埋点配置数组
 */
function doShowLog(items) {
  // 先注册一次
  registryIntersectionObserver(items);

  // 监听 DOM 变化，动态绑定新元素
  const observer = new MutationObserver(() => {
    registryIntersectionObserver(items);
  });
  observer.observe(document, { childList: true, subtree: true });
}

/**
 * 重置元素曝光状态
 * @param {string} ele - 元素选择器
 */
export function resetExposure(ele) {
  if (showedMapper[ele]) {
    showedMapper[ele] = false;
  }
}

// 导出 MD 对象
export const MD = {
  doClickLog,
  doShowLog,
  doExposureLog,
  resetExposure
};
