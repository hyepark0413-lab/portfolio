import React, { useState, useEffect } from 'react';
import TodoForm from './component/TodoForm';
import TodoList from './component/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos
      ? JSON.parse(savedTodos)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      'todos',
      JSON.stringify(todos)
    );
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  const updateTodo = (id, newText) => {
    if (!newText.trim()) return;

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? {
              ...todo,
              text: newText
            }
          : todo
      )
    );
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed
            }
          : todo
      )
    );
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-kicker">Daily Task</span>
        <h1>To-Do List</h1>
        <p>오늘 해야 할 일을 간단하게 기록하고 관리해보세요.</p>
      </header>

      <TodoForm addTodo={addTodo} />

      <div className="todo-summary">
        <span>전체 {todos.length}</span>
        <span>진행 {activeCount}</span>
        <span>완료 {completedCount}</span>
      </div>

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        updateTodo={updateTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;
