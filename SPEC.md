# AI 3D Desktop Pet - 技术规格说明书

## 1. 项目概述

**项目名称**: AI Desktop Pet  
**项目类型**: 桌面应用程序（Electron + Web 3D）  
**核心功能**: 基于AI大模型的3D虚拟桌宠，具备智能对话、AI驱动动作、系统工具集成  
**目标用户**: 希望拥有智能AI助手/陪伴桌宠的用户

---

## 2. 技术架构

### 2.1 技术栈

| 层级 | 技术选型 | 说明 |
|------|---------|------|
| **桌面框架** | Electron 28+ | 跨平台桌面应用框架 |
| **3D渲染引擎** | Three.js | WebGL 3D渲染 |
| **前端框架** | Vanilla JS / 原生Web Components | 轻量、启动快 |
| **AI服务** | 通义千问 / GPT-4 / DeepSeek | LLM对话 |
| **模型格式** | GLTF/GLB | Web友好3D格式 |
| **动画系统** | GSAP + 自定义Tween | 流畅动作过渡 |

### 2.2 系统架构图

```
┌─────────────────────────────────────────────────────────┐
│                    Electron Main Process               │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  │
│  │ Window  │  │  Tray   │  │ Storage │  │   IPC   │  │
│  │ Manager │  │ Manager │  │ Manager │  │ Handler │  │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘  │
└─────────────────────────────────────────────────────────┘
                            │ IPC
┌─────────────────────────────────────────────────────────┐
│                   Electron Renderer Process              │
│  ┌─────────────────────────────────────────────────┐    │
│  │                  3D Scene (Three.js)            │    │
│  │   ┌─────────┐  ┌─────────┐  ┌─────────┐        │    │
│  │   │  Pet    │  │ Lighting│  │ Camera  │        │    │
│  │   │ Model   │  │ & Shadow│  │ Control │        │    │
│  │   └─────────┘  └─────────┘  └─────────┘        │    │
│  └─────────────────────────────────────────────────┘    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ AI Service   │  │ Emotion      │  │ Chat         │   │
│  │ (LLM API)    │→│ Engine       │→│ System       │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## 3. 功能模块详细设计

### 3.1 核心功能列表

| 功能 | 优先级 | 说明 |
|------|-------|------|
| AI对话 | P0 | LLM对话，支持多轮上下文 |
| AI动作 | P0 | 根据对话情感触发3D动作 |
| 窗口置顶 | P0 | 桌宠始终在最前 |
| 透明背景 | P0 | 窗口透明，桌宠悬浮 |
| 点击交互 | P1 | 点击桌宠触发动作/对话 |
| 系统托盘 | P1 | 最小化到托盘 |
| 记忆功能 | P2 | 记住对话历史和个人偏好 |
| 天气播报 | P2 | 定时播报天气/日程 |
| 闹钟提醒 | P2 | 设置提醒 |

### 3.2 AI对话系统

**对话流程**:
```
用户输入 → 情感分析 → LLM处理 → 动作触发 → 响应输出
```

**LLM接口设计**:
```javascript
// 请求格式
{
  messages: [
    { role: "system", content: "你是一个可爱的桌宠..." },
    { role: "user", content: "用户输入" }
  ],
  temperature: 0.8,
  max_tokens: 500
}

// 响应格式
{
  reply: "回复文本",
  emotion: "happy",  // 情感标签
  action: "wave"     // 动作名称
}
```

### 3.3 AI动作引擎

**情感分类**:
| 情感 | 触发动作示例 |
|------|------------|
| happy | wave, jump, dance, clap |
| sad | cry, hug_self, droop |
| angry | stamp, cross_arms, huff |
| shy | cover_face, turn_away, blush |
| thinking | tap_chin, look_around, nod |
| surprised | jump, eyes_wide, hands_up |
| idle | breathe, blink, look_around, sway |

**动作优先级**:
1. 对话触发动作（优先级最高）
2. 用户交互动作（点击等）
3. 待机动作循环

### 3.4 3D场景设计

**场景构成**:
- 背景：透明（无实体背景）
- 地面：可选简单圆形阴影
- 宠物：中心位置，可360度旋转
- 相机：固定俯视角，跟随宠物

**光照设置**:
- 环境光：柔和白光 (intensity: 0.4)
- 主光源：正面软光 (模拟自然光)
- 边缘光：可选边缘轮廓光

**渲染参数**:
- 抗锯齿：MSAA 4x
- 阴影：PCFSoftShadowMap
- 后处理：可选Bloom（发光效果）
- 帧率目标：60fps

---

## 4. 数据结构设计

### 4.1 存储结构

```javascript
// 本地存储 (electron-store)
{
  "settings": {
    "aiProvider": "qwen",      // qwen | gpt | deepseek
    "apiKey": "xxx",           // 加密存储
    "petName": "小雪",
    "petPersonality": "活泼可爱",
    "alwaysOnTop": true,
    "windowOpacity": 1.0,
    "startMinimized": false,
    "autoStart": false
  },
  "memory": {
    "conversationHistory": [], // 最近20轮对话
    "userPreferences": {},     // 用户偏好
    "petMood": "happy"         // 当前心情
  }
}
```

### 4.2 桌宠模型规格

**推荐规格**:
- 格式：GLTF/GLB
- 面数：< 50000 triangles
- 骨骼：< 50 bones
- 动画：支持FBX导出为glTF
- 贴图：2K分辨率上限
- 骨架绑定：Mixamo / VRoid 兼容

---

## 5. UI/UX 设计

### 5.1 窗口设计

```
┌─────────────────────────────────────┐
│  [─] [□] [×]    标题栏 (可拖拽)      │
├─────────────────────────────────────┤
│                                     │
│           3D 桌宠区域               │
│           (透明背景)                 │
│                                     │
├─────────────────────────────────────┤
│  💬 对话气泡 (点击展开对话面板)       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 输入框                    [发送]│   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

### 5.2 窗口属性

| 属性 | 值 | 说明 |
|------|---|------|
| 初始尺寸 | 400 x 500 | 可调整 |
| 最小尺寸 | 300 x 400 | 防止过小 |
| 透明背景 | rgba(0,0,0,0) | 完全透明 |
| 置顶 | alwaysOnTop: true | 可切换 |
| 可拖拽 | true | 标题栏拖动 |
| 可缩放 | true | 边角缩放 |

### 5.3 交互设计

| 交互 | 触发 | 响应 |
|------|------|------|
| 点击桌宠 | 单击 | 触发随机可爱动作 |
| 双击桌宠 | 双击 | 展开/收起对话面板 |
| 拖拽桌宠 | 按住拖动 | 移动宠物位置 |
| 右键菜单 | 右击 | 弹出设置菜单 |

---

## 6. AI服务接入

### 6.1 支持的AI服务商

| 服务商 | 模型 | API格式 |
|--------|------|---------|
| 通义千问 | qwen-turbo / qwen-max | OpenAI兼容 |
| OpenAI | GPT-4 / GPT-3.5 | OpenAI标准 |
| DeepSeek | deepseek-chat | OpenAI兼容 |

### 6.2 通义千问配置示例

```javascript
const AI_CONFIG = {
  provider: 'qwen',
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: 'qwen-turbo',
  systemPrompt: `你是{{petName}}，一个{{personality}}的AI桌宠。`
}
```

---

## 7. 项目结构

```
ai-desktop-pet/
├── package.json              # 项目配置
├── electron/
│   ├── main.js               # 主进程入口
│   ├── preload.js            # 预加载脚本
│   ├── tray.js               # 系统托盘
│   └── store.js              # 数据存储
├── src/
│   ├── index.html            # 入口HTML
│   ├── styles/
│   │   └── main.css          # 主样式
│   ├── scripts/
│   │   ├── app.js            # 应用主逻辑
│   │   ├── scene.js          # Three.js场景
│   │   ├── pet.js            # 桌宠控制
│   │   ├── animations.js     # 动画系统
│   │   ├── chat.js           # 对话系统
│   │   ├── ai/
│   │   │   ├── service.js    # AI服务封装
│   │   │   └── emotion.js    # 情感分析
│   │   └── utils/
│   │       └── ipc.js        # IPC通信
│   └── assets/
│       ├── models/           # 3D模型
│       │   └── pet.glb
│       ├── animations/       # 动画文件
│       └── sounds/           # 音效
├── public/
│   └── icons/                # 应用图标
├── build/                    # 构建资源
└── dist/                     # 打包输出
```

---

## 8. 开发规范

### 8.1 代码规范

- 使用 ES6+ 语法
- 3D相关代码标注 THREE_ 相关注释
- AI服务调用使用 async/await
- 错误处理：try-catch + 用户提示

### 8.2 性能目标

| 指标 | 目标值 |
|------|-------|
| 启动时间 | < 3秒 |
| 内存占用 | < 300MB |
| CPU占用 | < 10%（空闲时）|
| 帧率 | 60fps（3D渲染）|

### 8.3 兼容性

- Windows 10/11
- macOS 11+
- 内存 ≥ 4GB
- GPU 支持 WebGL 2.0

---

## 9. 待实现功能 (Future)

- [ ] 语音识别输入（Speech-to-Text）
- [ ] 语音合成输出（Text-to-Speech）
- [ ] 实时动作捕捉
- [ ] AR增强现实模式
- [ ] 多宠物支持
- [ ] 皮肤/模型商店
- [ ] 云端记忆同步

---

## 10. 风险与注意事项

1. **API密钥安全**：不要在前端明文存储，使用环境变量
2. **模型版权**：使用开源/自制模型，避免侵权
3. **窗口性能**：透明窗口会消耗更多GPU资源
4. **系统兼容**：不同系统托盘实现有差异

---

*文档版本：1.0*  
*最后更新：2024年*