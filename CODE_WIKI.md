# md-tracker Code Wiki

## 目录
- [项目概述](#项目概述)
- [整体架构](#整体架构)
- [主要模块职责](#主要模块职责)
- [关键类与函数说明](#关键类与函数说明)
- [依赖关系](#依赖关系)
- [项目运行方式](#项目运行方式)
- [API 参考](#api-参考)
- [数据结构](#数据结构)

---

## 项目概述

**md-tracker** 是一个轻量级埋点追踪库，专注于提供简单易用的自动曝光埋点、点击埋点和手动埋点功能。

### 核心特性
- 🚀 **零依赖** - 纯原生 JavaScript 实现，无需任何第三方库
- 📦 **体积小** - 核心代码精简，适合移动端场景
- 🎯 **自动埋点** - 基于 IntersectionObserver 实现自动曝光监听
- 🖱️ **点击埋点** - 自动绑定点击事件，支持动态 DOM
- ✋ **手动埋点** - 提供便捷的手动埋点 API
- 📝 **TypeScript** - 完整的类型定义支持

### 项目信息
- **名称**: md-tracker
- **版本**: 1.0.0
- **许可证**: MIT
- **入口文件**: [src/index.js](file:///workspace/src/index.js)
- **类型定义**: [types/index.d.ts](file:///workspace/types/index.d.ts)

---

## 整体架构

md-tracker 采用模块化架构设计，各模块职责清晰，耦合度低。整体架构图如下：

```
┌─────────────────────────────────────────────────────────────┐
│                        应用层 (API)                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │ createTracker│  │  手动埋点API  │  │    工具函数      │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      业务逻辑层                                │
│  ┌──────────────────┐  ┌──────────────────────────────────┐ │
│  │  md-core.js      │  │          md-index.js              │ │
│  │  (核心埋点逻辑)  │  │      (自动埋点入口)              │ │
│  └──────────────────┘  └──────────────────────────────────┘ │
│  ┌──────────────────┐                                        │
│  │  manual-md.js    │                                        │
│  │  (手动埋点逻辑)  │                                        │
│  └──────────────────┘                                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                       基础设施层                                │
│  ┌──────────────────┐  ┌──────────────────────────────────┐ │
│  │   request.js     │  │           utils.js                 │ │
│  │  (网络请求)      │  │         (工具函数)                 │ │
│  └──────────────────┘  └──────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 主要模块职责

### 1. 入口模块 ([src/index.js](file:///workspace/src/index.js))

**职责**: 统一导出所有公开 API，作为包的主入口点。

**导出内容**:
- 主入口函数: `createTracker`, `unbindAllClicks`
- 手动埋点函数: `logExposure`, `logClick`, `initManualMD`, `createLogger`
- 核心功能: `MD`, `setConfig`, `getConfig`, `resetExposure`
- 工具函数: `obj2query`, `urlJoin`, `appendJsScript`, `getReference`
- 请求函数: `jsonp`, `ajax`

### 2. 核心埋点模块 ([src/md-core.js](file:///workspace/src/md-core.js))

**职责**: 实现埋点的核心逻辑，包括曝光监听、点击处理、配置管理等。

**核心功能**:
- 全局配置管理 (`setConfig`, `getConfig`)
- 埋点参数校验 (`validateParam`)
- 曝光埋点发送 (`doExposureLog`)
- 点击埋点发送 (`doClickLog`)
- 曝光监听注册 (`registryIntersectionObserver`)
- 曝光状态管理 (`showedMapper`, `resetExposure`)

### 3. 自动埋点入口模块 ([src/md-index.js](file:///workspace/src/md-index.js))

**职责**: 提供自动埋点的主入口函数，负责初始化自动埋点和绑定点击事件。

**核心功能**:
- `createTracker`: 主入口函数，初始化曝光和点击埋点
- `handleClick`: 处理点击埋点配置
- `generatorClick`: 为单个元素绑定点击事件
- `unbindAllClicks`: 解绑所有点击事件

### 4. 手动埋点模块 ([src/manual-md.js](file:///workspace/src/manual-md.js))

**职责**: 提供手动调用埋点的 API，支持队列化发送。

**核心功能**:
- `initManualMD`: 初始化手动埋点配置
- `logExposure`: 手动曝光埋点
- `logClick`: 手动点击埋点
- `createLogger`: 创建便捷的埋点函数工厂
- 日志队列管理 (`logActions`)

### 5. 网络请求模块 ([src/request.js](file:///workspace/src/request.js))

**职责**: 封装网络请求功能，提供 JSONP 和 AJAX 请求。

**核心功能**:
- `jsonp`: JSONP 跨域请求（用于曝光埋点）
- `ajax`: AJAX 请求（用于点击埋点）

### 6. 工具函数模块 ([src/utils.js](file:///workspace/src/utils.js))

**职责**: 提供通用的工具函数。

**核心功能**:
- `obj2query`: 对象转 query 字符串
- `urlJoin`: URL 拼接
- `appendJsScript`: 动态加载 JS 脚本
- `getReference`: 获取 DOM 元素引用
- `deepClone`: 深拷贝对象

### 7. 类型定义模块 ([types/index.d.ts](file:///workspace/types/index.d.ts))

**职责**: 提供完整的 TypeScript 类型定义。

---

## 关键类与函数说明

### 主入口函数

#### createTracker(config)
**文件**: [src/md-index.js](file:///workspace/src/md-index.js#L71-L101)

**描述**: 创建埋点追踪器，初始化自动曝光和点击埋点。

**参数**:
- `config.show`: `TrackingConfig[]` - 曝光埋点配置数组
- `config.click`: `TrackingConfig[]` - 点击埋点配置数组

**返回值**: `Function` - 销毁函数，调用后停止所有监听

**使用示例**:
```javascript
const destroy = createTracker({
  show: trackingConfig,
  click: trackingConfig
});
```

### 核心函数

#### setConfig(options)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L25-L27)

**描述**: 设置全局配置。

**参数**:
- `options.exposureUrl`: `string` - 曝光埋点URL，默认 '/exposure/standard'
- `options.clickUrl`: `string` - 点击埋点URL，默认 '/log/click'
- `options.useJsonp`: `boolean` - 是否使用 JSONP 发送曝光埋点，默认 true

#### doExposureLog(data)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L94-L108)

**描述**: 发送曝光埋点。

**参数**:
- `data`: `TrackingData` - 埋点数据

**流程**:
1. 校验参数
2. 构建请求 URL
3. 根据配置选择 JSONP 或 AJAX 发送

#### doClickLog(data)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L81-L88)

**描述**: 发送点击埋点。

**参数**:
- `data`: `TrackingData` - 埋点数据

#### validateParam(param)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L49-L75)

**描述**: 校验埋点参数的合法性。

**校验规则**:
- 参数不能为空
- `dcm` 字段必填
- `dpm` 和 `dom` 至少有一个
- `dpm` 格式应为 4 段（如：appId.pageId.elementId.actionType）
- `dom` 格式应为 4 段
- `dcm` 格式应为 4 段

#### generatorShow(item)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L114-L148)

**描述**: 为单个元素生成曝光监听。

**核心逻辑**:
- 使用 `IntersectionObserver` 监听元素可见性
- 当元素进入视口时触发曝光埋点
- 支持只曝光一次或多次曝光
- 使用 `showedMapper` 记录曝光状态

#### registryIntersectionObserver(items)
**文件**: [src/md-core.js](file:///workspace/src/md-core.js#L154-L165)

**描述**: 批量注册曝光监听器。

**支持**:
- 单个选择器
- 选择器数组

### 手动埋点函数

#### logExposure(data)
**文件**: [src/manual-md.js](file:///workspace/src/manual-md.js#L78-L82)

**描述**: 手动发送曝光埋点。

**参数**:
- `data`: `TrackingData` - 埋点数据

#### logClick(data)
**文件**: [src/manual-md.js](file:///workspace/src/manual-md.js#L88-L92)

**描述**: 手动发送点击埋点。

**参数**:
- `data`: `TrackingData` - 埋点数据

#### createLogger(baseData)
**文件**: [src/manual-md.js](file:///workspace/src/manual-md.js#L99-L116)

**描述**: 创建便捷的埋点函数工厂。

**参数**:
- `baseData`: `TrackingData` - 基础埋点数据

**返回值**:
- `exposure(id, id2, id3)`: 便捷曝光埋点方法
- `click(id, id2, id3)`: 便捷点击埋点方法

### 网络请求函数

#### jsonp(url, params)
**文件**: [src/request.js](file:///workspace/src/request.js#L13-L17)

**描述**: JSONP 跨域请求。

**参数**:
- `url`: `string` - 请求地址
- `params`: `Object` - 请求参数

**返回值**: `Promise<boolean>`

#### ajax(url, params, method, headers, requestContentType)
**文件**: [src/request.js](file:///workspace/src/request.js#L28-L142)

**描述**: AJAX 请求。

**参数**:
- `url`: `string` - 请求地址
- `params`: `Object` - 请求参数
- `method`: `string` - 请求方法，默认 'get'
- `headers`: `Object` - 请求头
- `requestContentType`: `string` - 内容类型，可选 'form' | 'json' | 'plain'

**返回值**: `Promise<string>`

### 工具函数

#### obj2query(obj)
**文件**: [src/utils.js](file:///workspace/src/utils.js#L13-L27)

**描述**: 对象转 query 字符串。

**参数**:
- `obj`: `Object` - 待转换对象

**返回值**: `string`

#### urlJoin(url, query)
**文件**: [src/utils.js](file:///workspace/src/utils.js#L37-L44)

**描述**: URL 拼接。

**参数**:
- `url`: `string` - 基础URL
- `query`: `string` - query参数

**返回值**: `string`

---

## 依赖关系

### 内部依赖关系

```
index.js
├── md-index.js
│   ├── md-core.js
│   │   ├── utils.js
│   │   └── request.js
│   └── utils.js
├── manual-md.js
│   ├── request.js
│   └── md-core.js
├── md-core.js
│   ├── utils.js
│   └── request.js
├── utils.js
└── request.js
    └── utils.js
```

### 模块依赖图

| 模块 | 依赖 |
|------|------|
| [index.js](file:///workspace/src/index.js) | md-index.js, manual-md.js, md-core.js, utils.js, request.js |
| [md-index.js](file:///workspace/src/md-index.js) | md-core.js, utils.js |
| [md-core.js](file:///workspace/src/md-core.js) | utils.js, request.js |
| [manual-md.js](file:///workspace/src/manual-md.js) | request.js, md-core.js |
| [request.js](file:///workspace/src/request.js) | utils.js |
| [utils.js](file:///workspace/src/utils.js) | 无 |

### 外部依赖

**无外部依赖** - 纯原生 JavaScript 实现。

---

## 项目运行方式

### 安装

```bash
npm install md-tracker
```

### 快速使用

#### 1. 自动埋点

```javascript
import createTracker from 'md-tracker';

const trackingConfig = [
  {
    ele: '.banner',
    data: {
      dpm: '123.110.1.1',
      dcm: '202.456.0.0',
      appId: 'your-app-id'
    },
    once: false
  }
];

const destroy = createTracker({
  show: trackingConfig,
  click: trackingConfig
});
```

#### 2. 手动埋点

```javascript
import { logExposure, logClick, initManualMD } from 'md-tracker';

initManualMD({
  appId: 'your-app-id',
  logInterval: 50
});

logExposure({
  dpm: '123.110.5.1',
  dcm: '202.456.0.0'
});

logClick({
  dpm: '123.110.6.1',
  dcm: '202.456.0.0'
});
```

#### 3. 配置埋点服务端点

```javascript
import { setConfig } from 'md-tracker';

setConfig({
  exposureUrl: '/exposure/standard',
  clickUrl: '/log/click',
  useJsonp: true
});
```

### 开发环境

```bash
# 克隆项目
git clone <repository-url>
cd md-tracker

# 目前没有构建脚本，直接使用源码即可
```

---

## API 参考

### 主 API

| API | 描述 | 文件 |
|-----|------|------|
| `createTracker(config)` | 创建埋点追踪器 | [md-index.js](file:///workspace/src/md-index.js#L71-L101) |
| `unbindAllClicks()` | 解绑所有点击事件 | [md-index.js](file:///workspace/src/md-index.js#L55-L62) |

### 手动埋点 API

| API | 描述 | 文件 |
|-----|------|------|
| `logExposure(data)` | 手动曝光埋点 | [manual-md.js](file:///workspace/src/manual-md.js#L78-L82) |
| `logClick(data)` | 手动点击埋点 | [manual-md.js](file:///workspace/src/manual-md.js#L88-L92) |
| `initManualMD(options)` | 初始化手动埋点配置 | [manual-md.js](file:///workspace/src/manual-md.js#L26-L28) |
| `createLogger(baseData)` | 创建便捷埋点函数工厂 | [manual-md.js](file:///workspace/src/manual-md.js#L99-L116) |

### 配置 API

| API | 描述 | 文件 |
|-----|------|------|
| `setConfig(options)` | 设置全局配置 | [md-core.js](file:///workspace/src/md-core.js#L25-L27) |
| `getConfig()` | 获取当前配置 | [md-core.js](file:///workspace/src/md-core.js#L33-L35) |
| `resetExposure(ele)` | 重置元素曝光状态 | [md-core.js](file:///workspace/src/md-core.js#L186-L190) |

### 工具 API

| API | 描述 | 文件 |
|-----|------|------|
| `obj2query(obj)` | 对象转 query 字符串 | [utils.js](file:///workspace/src/utils.js#L13-L27) |
| `urlJoin(url, query)` | URL 拼接 | [utils.js](file:///workspace/src/utils.js#L37-L44) |
| `appendJsScript(url, parentNode)` | 动态加载 JS 脚本 | [utils.js](file:///workspace/src/utils.js#L52-L70) |
| `getReference(ele)` | 获取 DOM 元素引用 | [utils.js](file:///workspace/src/utils.js#L77-L84) |

### 网络请求 API

| API | 描述 | 文件 |
|-----|------|------|
| `jsonp(url, params)` | JSONP 跨域请求 | [request.js](file:///workspace/src/request.js#L13-L17) |
| `ajax(url, params, method, headers, requestContentType)` | AJAX 请求 | [request.js](file:///workspace/src/request.js#L28-L142) |

---

## 数据结构

### TrackingData（埋点数据）

```typescript
interface TrackingData {
  dpm?: string;      // 页面元素位置标识，格式：{appId}.{页面ID}.{元素ID}.{操作类型}
  dcm: string;       // 渠道维度标识，格式：202.{projectId}.{状态}.{扩展}
  domain?: string;   // 业务域名
  appId?: string;    // 应用ID
  dom?: string;      // 渠道标识
  [key: string]: any; // 其他自定义参数
}
```

### TrackingConfig（埋点配置项）

```typescript
interface TrackingConfig {
  ele: string | string[];  // 元素选择器或选择器数组
  data: TrackingData;       // 埋点数据
  once?: boolean;           // 是否只曝光一次，默认 true
  logClick?: boolean;       // 是否记录点击埋点，默认 true
  logExposure?: boolean;    // 是否记录曝光埋点，默认 true
}
```

### TrackerOptions（全局配置）

```typescript
interface TrackerOptions {
  exposureUrl?: string;  // 曝光埋点URL，默认 '/exposure/standard'
  clickUrl?: string;     // 点击埋点URL，默认 '/log/click'
  useJsonp?: boolean;    // 是否使用 JSONP 发送曝光埋点，默认 true
}
```

### ManualMDOptions（手动埋点配置）

```typescript
interface ManualMDOptions {
  appId: string;          // 应用ID
  logInterval?: number;   // 日志发送间隔(ms)，默认 50
}
```

### CreateTrackerConfig（创建追踪器配置）

```typescript
interface CreateTrackerConfig {
  show?: TrackingConfig[];   // 曝光埋点配置数组
  click?: TrackingConfig[];  // 点击埋点配置数组
}
```

---

## 核心机制详解

### 1. 曝光埋点机制

**技术实现**: 使用 `IntersectionObserver` API

**流程**:
1. 遍历配置数组，为每个元素创建 `IntersectionObserver`
2. 监听元素进入视口事件
3. 检查元素是否已曝光（通过 `showedMapper`）
4. 如果未曝光，发送曝光埋点并记录状态
5. 支持只曝光一次或多次曝光（通过 `once` 参数）

**关键代码**: [generatorShow](file:///workspace/src/md-core.js#L114-L148)

### 2. 点击埋点机制

**技术实现**: 使用 `addEventListener` + `MutationObserver`

**流程**:
1. 遍历配置数组，为每个元素绑定点击事件
2. 使用 `clickMapper` 记录已绑定的事件，避免重复绑定
3. 使用 `MutationObserver` 监听 DOM 变化
4. 当 DOM 变化时，重新检查并绑定新元素的点击事件

**关键代码**: [generatorClick](file:///workspace/src/md-index.js#L15-L33)

### 3. 手动埋点队列机制

**技术实现**: 队列 + 定时器

**流程**:
1. 调用 `logExposure` 或 `logClick` 时，将日志推入 `logActions` 队列
2. `doLog` 函数检查队列并依次发送
3. 使用 `logging` 标志防止并发发送
4. 每次发送后延迟 `logInterval` 毫秒再处理下一条

**关键代码**: [pushLog](file:///workspace/src/manual-md.js#L35-L38), [doLog](file:///workspace/src/manual-md.js#L43-L72)

### 4. 动态 DOM 支持

**技术实现**: 使用 `MutationObserver`

**应用场景**:
- 曝光埋点: 监听 DOM 变化，为新添加的元素注册曝光监听
- 点击埋点: 监听 DOM 变化，为新添加的元素绑定点击事件

**关键代码**:
- 曝光: [doShowLog](file:///workspace/src/md-core.js#L171-L180)
- 点击: [createTracker](file:///workspace/src/md-index.js#L71-L101)

---

## 最佳实践

### 1. 埋点数据格式规范

- **dpm**: `{appId}.{页面ID}.{元素ID}.{操作类型}`
  - 示例: `123.110.1.1`
- **dcm**: `202.{projectId}.{状态}.{扩展}`
  - 示例: `202.456.0.0`
- **dom**: `{channel}.{position}.{subPosition}.{extension}`
  - 示例: `channel.0.0.0`

### 2. 性能优化建议

- 合理使用 `once: true` 减少重复曝光
- 避免过多的埋点配置项
- 使用 `destroy()` 函数在不需要时清理监听器
- 合理设置 `logInterval` 避免请求过于频繁

### 3. 错误处理

- 埋点发送失败会在控制台输出警告，但不会影响主流程
- 建议在生产环境中监控埋点发送成功率
- 参数校验失败会输出警告信息，便于调试

---

## 文件结构

```
md-tracker/
├── src/
│   ├── index.js       # 包入口，统一导出所有 API
│   ├── utils.js       # 工具函数模块
│   ├── request.js     # 网络请求模块（JSONP + AJAX）
│   ├── md-core.js     # 自动埋点核心逻辑
│   ├── md-index.js    # 自动埋点入口模块
│   └── manual-md.js   # 手动埋点模块
├── types/
│   └── index.d.ts     # TypeScript 类型定义
├── package.json       # 项目配置
├── README.md          # 项目说明
└── CODE_WIKI.md       # 本文档
```

---

## 许可证

MIT License
