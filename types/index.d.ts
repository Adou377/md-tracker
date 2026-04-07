/**
 * md-tracker TypeScript 类型定义
 */

/**
 * 埋点数据结构
 */
export interface TrackingData {
  /** 页面元素位置标识，格式：{appId}.{页面ID}.{元素ID}.{操作类型} */
  dpm?: string;
  /** 渠道维度标识，格式：202.{projectId}.{状态}.{扩展} */
  dcm: string;
  /** 业务域名 */
  domain?: string;
  /** 应用ID */
  appId?: string;
  /** 渠道标识 */
  dom?: string;
  /** 其他自定义参数 */
  [key: string]: any;
}

/**
 * 埋点配置项
 */
export interface TrackingConfig {
  /** 元素选择器或选择器数组 */
  ele: string | string[];
  /** 埋点数据 */
  data: TrackingData;
  /** 是否只曝光一次，默认 true */
  once?: boolean;
  /** 是否记录点击埋点，默认 true */
  logClick?: boolean;
  /** 是否记录曝光埋点，默认 true */
  logExposure?: boolean;
}

/**
 * 埋点初始化配置
 */
export interface TrackerOptions {
  /** 曝光埋点URL，默认 '/exposure/standard' */
  exposureUrl?: string;
  /** 点击埋点URL，默认 '/log/click' */
  clickUrl?: string;
  /** 是否使用 JSONP 发送曝光埋点，默认 true */
  useJsonp?: boolean;
}

/**
 * 手动埋点初始化配置
 */
export interface ManualMDOptions {
  /** 应用ID */
  appId: string;
  /** 日志发送间隔(ms)，默认 50 */
  logInterval?: number;
}

/**
 * 创建埋点追踪器配置
 */
export interface CreateTrackerConfig {
  /** 曝光埋点配置数组 */
  show?: TrackingConfig[];
  /** 点击埋点配置数组 */
  click?: TrackingConfig[];
}

/**
 * 创建埋点追踪器
 * @param config - 配置对象
 * @returns 销毁函数
 */
export function createTracker(config: CreateTrackerConfig): () => void;

/**
 * 设置全局配置
 * @param options - 配置选项
 */
export function setConfig(options: TrackerOptions): void;

/**
 * 获取当前配置
 */
export function getConfig(): TrackerOptions;

/**
 * 手动曝光埋点
 * @param data - 埋点数据
 */
export function logExposure(data: TrackingData): void;

/**
 * 手动点击埋点
 * @param data - 埋点数据
 */
export function logClick(data: TrackingData): void;

/**
 * 初始化手动埋点配置
 * @param options - 配置选项
 */
export function initManualMD(options: ManualMDOptions): void;

/**
 * 重置元素曝光状态
 * @param ele - 元素选择器
 */
export function resetExposure(ele: string): void;

/**
 * 解绑所有点击事件
 */
export function unbindAllClicks(): void;

/**
 * 对象转 query 字符串
 * @param obj - 待转换对象
 */
export function obj2query(obj: Record<string, any>): string;

/**
 * URL 拼接
 * @param url - 基础URL
 * @param query - query参数
 */
export function urlJoin(url: string, query: string): string;

/**
 * 动态加载 JS 脚本
 * @param url - JS脚本地址
 * @param parentNode - 父节点
 */
export function appendJsScript(url: string, parentNode?: HTMLElement): Promise<boolean>;

/**
 * 获取 DOM 元素引用
 * @param ele - 选择器或元素
 */
export function getReference(ele: string | HTMLElement): HTMLElement | null;

/**
 * JSONP 跨域请求
 * @param url - 请求地址
 * @param params - 请求参数
 */
export function jsonp(url: string, params?: Record<string, any>): Promise<boolean>;

/**
 * AJAX 请求
 * @param url - 请求地址
 * @param params - 请求参数
 * @param method - 请求方法
 * @param headers - 请求头
 * @param requestContentType - 内容类型
 */
export function ajax(
  url: string,
  params?: Record<string, any>,
  method?: 'get' | 'post',
  headers?: Record<string, string>,
  requestContentType?: 'form' | 'json' | 'plain'
): Promise<string>;

/**
 * MD 核心对象
 */
export const MD: {
  doClickLog: (data: TrackingData) => void;
  doShowLog: (items: TrackingConfig[]) => void;
  doExposureLog: (data: TrackingData) => void;
  resetExposure: (ele: string) => void;
};

/**
 * 创建便捷的埋点函数工厂
 * @param baseData - 基础数据
 */
export function createLogger(baseData: TrackingData): {
  exposure: (id: number, id2?: number, id3?: number) => void;
  click: (id: number, id2?: number, id3?: number) => void;
};
