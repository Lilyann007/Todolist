# ✅ React Todo List

## 📝 项目简介

一个基于 React 开发的现代化待办事项管理应用。支持任务添加、完成标记、删除功能，并使用 localStorage 实现数据持久化。


## 📸 项目截图
![主界面](screenshots/main-interface.png)
![添加代办](screenshots/add-todo.png)
![标记完成](screenshots/mark-complete.png)
![删除提醒](screenshots/delete-confirm.png)
![清空已完成](screenshots/clear-completed.png)


## ✨ 主要功能

- ✅ **任务管理**：添加、完成、删除待办事项
- 💾 **数据持久化**：使用 localStorage 保存数据，刷新不丢失
- 📊 **进度追踪**：实时显示完成进度和统计
- 🎨 **友好界面**：简洁清爽的用户界面
- 📱 **响应式设计**：适配不同设备

## 🛠️ 技术栈

- **框架**：React (Hooks: useState, useEffect)
- **数据存储**：localStorage
- **样式**：CSS3

## 🌟 项目亮点

- ✅ **组件化开发**：清晰的组件拆分和复用
- ✅ **状态管理**：使用 React Hooks 管理应用状态
- ✅ **生命周期管理**：useEffect 实现数据持久化
- ✅ **用户体验**：友好的空状态提示和交互反馈

## 📂 项目结构
```
todo-list/
├── src/
│   ├── App.js          # 主应用组件
│   ├── App.css         # 样式文件
│   └── index.js        # 入口文件
├── public/
└── package.json
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动项目
```bash
npm start
```

访问 http://localhost:3000

## 💡 核心代码

### 状态管理
```javascript
const [todos, setTodos] = useState([]);
const [completedCount, setCompletedCount] = useState(0);
```

### 数据持久化
```javascript
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
```

## 👤 作者

**Lilyann**  
GitHub: [@Lilyann007](https://github.com/Lilyann007)

## 📄 许可

MIT License