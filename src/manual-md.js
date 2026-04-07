/**
 * 手动埋点模块
 * 提供手动调用曝光和点击埋点的函数
 */
import { jsonp, ajax } from './request.js';
import { getConfig } from './md-core.js';

// 日志队列
const logActions = [];

// 配置选项
const _options = {
  appId: '',
  logInterval: 50
};

// 发送状态
let logging = false;

/**
 * 初始化手动埋点配置
 * @param {Object} options - 配置选项
 * @param {string} options.appId - 应用ID
 * @param {number} [options.logInterval=50] - 日志发送间隔(ms)
 */
export function initManualMD(options) {
  Object.assign(_options, options);
}

/**
 * 添加日志到队列
 * @param {number} type - 类型：1=曝光，2=点击
 * @param {Object} data - 埋点数据
 */
function pushLog(type, data) {
  logActions.push({ type, data });
  doLog();
}

/**
 * 执行日志发送
 */
function doLog() {
  if (logging || logActions.length === 0) {
    return;
  }

  logging = true;
  const { type, data } = logActions.shift();
  const config = getConfig();
  const params = { appId: _options.appId, ...data };

  switch (type) {
    case 1: // 曝光
      const exposureUrl = (data.domain || '') + config.exposureUrl;
      if (config.useJsonp) {
        jsonp(exposureUrl, params).catch(() => {});
      } else {
        ajax(exposureUrl, params).catch(() => {});
      }
      break;
    case 2: // 点击
      ajax(config.clickUrl, params).catch(() => {});
      break;
  }

  // 延迟后继续处理队列
  setTimeout(() => {
    logging = false;
    doLog();
  }, _options.logInterval);
}

/**
 * 曝光埋点
 * @param {Object} data - 埋点数据
 */
export function logExposure(data) {
  if (data) {
    pushLog(1, data);
  }
}

/**
 * 点击埋点
 * @param {Object} data - 埋点数据
 */
export function logClick(data) {
  if (data) {
    pushLog(2, data);
  }
}

/**
 * 创建便捷的埋点函数工厂
 * @param {Object} baseData - 基础数据
 * @returns {Object} 包含 exposure 和 click 方法的对象
 */
export function createLogger(baseData) {
  return {
    exposure: (id, id2 = 1, id3 = 0) => {
      logExposure({
        ...baseData,
        dpm: baseData.dpm ? `${baseData.dpm}.${id}.${id2}` : undefined,
        dcm: baseData.dcm ? `${baseData.dcm.split('.').slice(0, 2).join('.')}.${id3}.0` : undefined
      });
    },
    click: (id, id2 = 1, id3 = 0) => {
      logClick({
        ...baseData,
        dpm: baseData.dpm ? `${baseData.dpm}.${id}.${id2}` : undefined,
        dcm: baseData.dcm ? `${baseData.dcm.split('.').slice(0, 2).join('.')}.${id3}.0` : undefined
      });
    }
  };
}
