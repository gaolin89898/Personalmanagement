# AI Desktop Pet

一个基于 Electron + Three.js 的智能AI桌宠应用，支持与AI大模型对话、AI驱动动作、系统托盘等功能。

## ✨ 功能特性

- 🎮 **3D桌宠**：基于Three.js的可爱3D桌宠形象
- 🤖 **AI对话**：支持通义千问、GPT、DeepSeek等AI服务
- 🎭 **AI动作**：根据对话情感自动触发动作（开心、害羞、思考等）
- 💬 **对话系统**：支持多轮对话上下文记忆
- 🖥️ **系统托盘**：最小化到托盘，不占用任务栏
- ⏰️ **窗口置顶**：始终保持在桌面最前
- ⚙️ **个性化设置**：自定义桌宠名称、性格、API配置

## 🛠️ 技术栈

- **桌面框架**: Electron 28+
- **3D渲染**: Three.js
- **AI服务**: 通义千问 / GPT-4 / DeepSeek
- **存储**: electron-store

## 📁 项目结构

```
ai-desktop-pet/
├── electron/           # Electron主进程
│   ├── main.js        # 主进程入口
│   ├── preload.js     # 预加载脚本
│   ├── store.js       # 数据存储
│   └── tray.js        # 系统托盘
├── src/               # 渲染进程（前端）
│   ├── index.html     # 入口HTML
│   ├── styles/        # 样式文件
│   └── scripts/       # 脚本文件
│       ├── app.js     # 主应用
│       ├── scene.js   # 3D场景
│       ├── pet.js     # 桌宠模型
│       ├── chat.js    # 对话系统
│       ├── animations.js  # 动画系统
│       └── ai/        # AI服务
├── public/            # 静态资源
├── package.json       # 项目配置
└── SPEC.md           # 技术文档
```

## 🚀 快速开始

### 1. 安装依赖

```bash
cd ai-desktop-pet
npm install
```

### 2. 配置AI服务

在应用设置中配置你的AI服务商API密钥：

- **通义千问**：https://dashscope.console.aliyun.com/
- **OpenAI GPT**：https://platform.openai.com/
- **DeepSeek**：https://platform.deepseek.com/

### 3. 运行应用

```bash
npm start
```

## 📦 构建应用

### Windows

```bash
npm run build:win
```

### macOS

```bash
npm run build:mac
```

### Linux

```bash
npm run build:linux
```

构建完成后，可执行文件位于 `dist/` 目录。

## 🎮 使用说明

### 基础操作

| 操作 | 说明 |
|------|------|
| 单击桌宠 | 触发随机可爱动作 |
| 双击桌宠 | 展开/收起对话面板 |
| 右键点击 | 打开快捷菜单 |

### AI动作

桌宠会根据对话情感自动触发动作：

| 情感 | 触发动作 |
|------|---------|
| 开心 | 挥手、跳跃、跳舞 |
| 害羞 | 捂脸、转身、脸红 |
| 思考 | 托下巴、环顾、点头 |
| 生气 | 跺脚、抱臂、哼声 |
| 惊讶 | 跳起、瞪眼、举手 |

## 🔧 自定义模型

如需使用自定义3D模型：

1. 准备 GLTF/GLB 格式模型
2. 将模型放入 `src/assets/models/` 目录
3. 修改 `src/scripts/pet.js` 中的 `loadModel()` 方法

## ⚠️ 注意事项

1. **API密钥安全**：请勿将API密钥泄露给他人
2. **模型版权**：使用开源或自制模型，避免侵权
3. **系统要求**：需要支持 WebGL 2.0 的显卡

## 📝 开发相关

### 添加新动作

在 `src/scripts/pet.js` 中添加新的动作方法：

```javascript
animateNewAction() {
  // 实现新动作
}
```

### 添加新的AI服务商

在 `src/scripts/ai/service.js` 中扩展配置：

```javascript
switch (provider) {
  case 'newProvider':
    this.baseURL = 'https://api.newprovider.com/v1';
    break;
}
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ using Electron + Three.js**