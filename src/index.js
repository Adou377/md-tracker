/**
 * md-tracker 埋点库入口
 * 轻量级埋点追踪库，支持自动曝光埋点、点击埋点和手动埋点
 */

// 导出主入口函数
export { default as createTracker, unbindAllClicks } from './md-index.js';

// 导出手动埋点函数
export { logExposure, logClick, initManualMD, createLogger } from './manual-md.js';

// 导出核心功能
export { MD, setConfig, getConfig, resetExposure } from './md-core.js';

// 导出工具函数
export { obj2query, urlJoin, appendJsScript, getReference } from './utils.js';

// 导出请求函数
export { jsonp, ajax } from './request.js';

// 默认导出主入口
export { default } from './md-index.js';
