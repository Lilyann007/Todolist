import { useState,useEffect } from "react";
import "./App.css";

function App(){
  // --- 1. 状态声明区 ---
  const [todos,setTodos] = useState(() => {
    try {
      // 1. 去抽屉（localStorage）里取一个叫 "my-todos" 的东西
      const savedTodos = localStorage.getItem("my-todos");
      // 2. 如果取到了，就把这个字符串转回数组；没取到，就返回空数组 []
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch (error) {
      console.error("本地存储解析失败，已重置：",error);
      return [];
    }
  });

  useEffect(() => {
    // 每当 todos 数组发生变化，就执行这里的代码
    // 将数组转成字符串存进去（localStorage 只能存字符串）
    localStorage.setItem("my-todos",JSON.stringify(todos));
  },[todos]); // 这个 [todos] 叫“依赖项”，意思就是“盯着它，它变了我就动”

  const [inputValue,setInputValue] = useState("");

  const [isError,setIsError] = useState(false); //新增：错误状态

  //定义草稿状态
  const [editingId,setEditingId] = useState(null);
  const [editText,setEditText] = useState("");


  // --- 2. 逻辑计算区 (变量声明在这里) ---
  // 只要 todos 发生变化，App 函数就会重新运行，这里的变量也会被重新计算
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const remainingTodos = totalTodos - completedTodos;

  // 提前算好百分比，视图区（JSX）就会非常干净
  const percentage = totalTodos === 0 ? 0 : Math.round((completedTodos/totalTodos)*100);

  const clearCompleted = () => {
    // 只有当确定要删除时才执行
    if(window.confirm("确定要清除所有已完成的任务吗？")){
      // 逻辑：只保留那些 completed 为 false 的任务
      const activeTodos = todos.filter(todo => !todo.completed);
      setTodos(activeTodos);
    }
  }

  // 1. 点击“编辑”按钮：进入编辑模式，并把当前内容填入“草稿箱”
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text); // 将当前的文字填充到输入框
  }

  //2. 取消编辑：清空状态即可
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  }

  //3. 保存修改：更新大列表
  const saveEdit = (id) => {
    if(editText.trim() === "") return; //不允许为空

    const newTodos = todos.map(todo => 
      todo.id === id ? {...todo,text:editText} : todo
    );
    setTodos(newTodos);
    setEditingId(null); //退出编辑模式
  }


// --- 3. 事件处理区 ---
  const handleAddTodo = function(){
    const text = inputValue.trim();
    if(!text) {
      setIsError(true); //开启错误状态
      //0.5s后自动关闭，好让下次点击能再次触发动画
      setTimeout(() => {setIsError(false)}, 500);
      
      return; //检查空值，拦截，不往下走
    }
    
    const newTodo = {
      id:Date.now(),
      text:text, // 这里键名和变量名一样
      completed:false,
    };

    // // // const newTodo = {
    //   id:Date.now(),
    //   text,   // 效果等同于 text: text
    //   completed:false
    // // };
    // 这种写法在工作中非常普遍，会让你的代码块看起来非常清爽。
    
    setTodos([...todos,newTodo]);
    setInputValue("");
  }

  const handleDeleteTodo= function(idToDelete) {
    // window.confirm 会弹出一个带“确定”和“取消”的对话框
    const isConfirmed = window.confirm("确定要删除这项任务吗？");
    if(isConfirmed){
       setTodos(todos.filter((todo) => idToDelete !== todo.id));
    }
  }

  const handleToggleTodo = function(idToToggle){
    setTodos(todos.map((todo) => (
      idToToggle === todo.id
      ? {...todo,completed:!todo.completed}
      :todo
    )));
  }
  

  // --- 4. 视图区 (JSX) ---
  return(
    <div className="container">
      <h1>我的待办清单</h1>

      {/* 统计栏 */}
      <div className="todo-status">
        <div className="stat-item">
          <span className="stat-label">全部</span>
          <span className="stat-value">{totalTodos}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">待办</span>
          <span className="stat-value">{remainingTodos}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">已完成</span>
          <span className="stat-value">{completedTodos}</span>
        </div>
        {/* 增加清空按钮
        completedTodos > 0 && ... 这是一个高级用法，意思是“只有当有已完成任务时，才显示这个按钮”*/}
        {completedTodos > 0 && 
          <button className="clear-btn" onClick={clearCompleted}>清空已完成</button>
        }
      </div>

      {/* <div className="progress-header">
        <span className="progress-label">完成进度</span>
        <span className="progress-percentage">{percentage}%</span>
      </div> */}
      <div className="progress-container">
        {/* 计算百分比，注意防止除以0；直接使用上面算好的 percentage 变量*/}
        <div className="progress-bar" style={{width:`${percentage}%`}}>
        {/* 气泡标签 */}
          <span className="progress-bubble">
            {percentage}%
          </span>
        </div>
      </div>

      <form className="input-section" onSubmit={(e) => {
        e.preventDefault(); // 阻止页面刷新（这是 form 的默认行为）
        handleAddTodo();
      }}>
        <input
          type="text"
          className={`todo-input ${isError ? "shake" : ""}`} //如果报错，就多加个shake类名
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入新代办…"/>
        <button type="submit" className="add-btn">添加</button>
      </form>

      <div className="todo-list">
        
        {/* 如果长度为 0，显示提示 */}
        {todos.length === 0 && (
          <div className="empty-state">
            <p>📭 暂无待办事项，喝杯咖啡休息一下吧！</p>
          </div>
        )}

        {todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            
            {editingId === todo.id ? (
              //编辑模式：显示输入框和 保存/取消 按钮
              <div className="edit-group">
                <input 
                  className="edit-input"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  autoFocus //自动获取焦点
                />
                <button onClick={() => saveEdit(todo.id)}>保存</button>
                <button onClick={cancelEdit}>取消</button>
              </div>
            ) : (
              <>
                <input type="checkbox" checked={todo.completed} onChange={() => handleToggleTodo(todo.id) }/>
                <div className={todo.completed ? "todo-text-completed" : "todo-text"}> 
                  {todo.text}
                </div>
                <div className="todo-item-actions"> {/* 把按钮包起来，方便调间距 */}
                  <button onClick={() => startEdit(todo)}>编辑</button>
                  <button className="delete-btn" onClick={() => handleDeleteTodo(todo.id)}>删除</button>
                </div>
              </>
            )}
          
          </div>         
        ))}
      </div>
    </div>
  )
}

export default App;