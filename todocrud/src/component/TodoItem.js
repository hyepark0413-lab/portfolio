import React, { useState } from 'react';

function TodoItem({
  todo,
  deleteTodo,
  updateTodo,
  toggleTodo
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'is-completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        aria-label="완료 상태 변경"
      />

      {
        isEditing ? (
          <input
            className="todo-edit-input"
            value={editText}
            onChange={(e) =>
              setEditText(e.target.value)
            }
          />
        ) : (
          <span className="todo-text">
            {todo.text}
          </span>
        )
      }

      <div className="todo-buttons">
        {
          isEditing ? (
            <button onClick={handleUpdate}>
              저장
            </button>
          ) : (
            <button className="secondary" onClick={() => setIsEditing(true)}>
              수정
            </button>
          )
        }

        <button className="secondary danger" onClick={() => deleteTodo(todo.id)}>
          삭제
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
