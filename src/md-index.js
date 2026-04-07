/**
 * 埋点入口模块
 * 负责初始化自动埋点，绑定点击事件
 */
import { MD } from './md-core.js';
import { getReference } from './utils.js';

// 点击事件映射表
const clickMapper = new Map();

/**
 * 为单个元素绑定点击事件
 * @param {Object} item - 埋点配置项
 */
function generatorClick(item) {
  const ele = getReference(item.ele);

  // 元素存在且未绑定过
  if (ele && !clickMapper.get(item.ele)) {
    const handler = MD.doClickLog.bind(null, item.data);
    clickMapper.set(item.ele, { ele, handler });
    ele.addEventListener('click', handler);
  }

  // 元素不存在，移除已绑定的事件
  if (!ele && clickMapper.get(item.ele)) {
    const mapped = clickMapper.get(item.ele);
    if (mapped && mapped.ele) {
      mapped.ele.removeEventListener('click', mapped.handler);
    }
    clickMapper.delete(item.ele);
  }
}

/**
 * 处理点击埋点配置
 * @param {Array} click - 点击埋点配置数组
 */
function handleClick(click) {
  click.forEach((item) => {
    if (typeof item.ele === 'string') {
      generatorClick(item);
    } else if (Array.isArray(item.ele)) {
      // 支持多个选择器
      item.ele.forEach((eleChild) => {
        generatorClick({ ...item, ele: eleChild });
      });
    }
  });
}

/**
 * 解绑所有点击事件
 */
export function unbindAllClicks() {
  clickMapper.forEach((mapped, key) => {
    if (mapped && mapped.ele) {
      mapped.ele.removeEventListener('click', mapped.handler);
    }
  });
  clickMapper.clear();
}

/**
 * 埋点连接器 - 主入口函数
 * @param {Object} config - 配置对象
 * @param {Array} config.show - 曝光埋点配置数组
 * @param {Array} config.click - 点击埋点配置数组
 * @returns {Function} 销毁函数
 */
export default function createTracker(config) {
  const { show = [], click = [] } = config;

  // 初始化曝光埋点
  if (show.length > 0) {
    MD.doShowLog(show);
  }

  // 初始化点击埋点
  if (click.length > 0) {
    handleClick(click);

    // 监听 DOM 变化，动态绑定点击事件
    const observer = new MutationObserver(() => {
      handleClick(click);
    });
    observer.observe(document, {
      attributes: true,
      childList: true,
      subtree: true
    });

    // 返回销毁函数
    return () => {
      observer.disconnect();
      unbindAllClicks();
    };
  }

  return () => {};
}
