# Todo List (React)

## 📝 项目简介
一个基于 React 开发的高效、轻量级待办事项管理应用。本项目不仅实现了基础的任务增删改查，还通过浏览器本地存储确保数据持久化，并提供了平滑的用户交互反馈。

## ✨ 功能特性
- ✅ **任务基础管理**：支持添加新任务、标记完成状态、编辑已有任务以及单个删除。
- ✅ **持久化存储**：利用 `localStorage` 技术，确保用户刷新页面或重启浏览器后数据不丢失。
- ✅ **实时进度追踪**：动态计算任务完成百分比，并通过可视化进度条展示任务进展。
- ✅ **智能交互反馈**：
    - 输入校验：针对空输入提供“抖动动画”视觉提示。
    - 二次确认：删除任务或清空列表时触发浏览器原生确认弹窗，防止误操作。
    - 批量操作：支持一键清空所有已完成任务，保持列表整洁。

## 🛠️ 技术栈
- **框架**: React (Hooks: `useState`, `useEffect`)
- **构建工具**: Vite
- **存储**: LocalStorage API
- **样式**: CSS3 (Flexbox 布局, Keyframes 动画)

## 📸 项目截图
![主界面](./screenshots/screenshot1.png)
![添加代办](./screenshots/screenshot2.png)
![标记完成](./screenshots/screenshot3.png)
![删除提醒](./screenshots/screenshot4.png)
![清空已完成](./screenshots/screenshot5.png)

## 🚀 本地运行
```bash
# 安装项目依赖
npm install

# 启动开发服务器
npm run dev

# 启动后访问：
http://localhost:5173
```

## 💡 项目亮点
- **健壮的数据预处理**:在初始化 `useState` 时，通过 `try...catch` 块对 `localStorage` 的JSON解析进行了异常捕获，有效防止了本地存储脏数据导致应用崩溃。
- **优雅的状态驱动UI**:利用条件渲染实现了“普通预览”与“行内编辑”模式的无缝切换，并使用 `autoFocus` 提升了编辑时的用户体验。
- **计算属性优化**:在视图区渲染前，提前在“逻辑计算区”处理好 `percentage` 等衍生变量，确保了 JSX 结构的纯净与可读性。
- **副作用精准控制**:通过 useEffect 的依赖项数组 `[todos]` 实现对数据的实时监听与自动同步，确保了数据流向的清晰可预测。