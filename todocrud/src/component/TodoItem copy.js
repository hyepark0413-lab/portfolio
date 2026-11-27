import React, { useState } from "react";

function TodoItem({
    todo,  // 할일 객체 (id, text, completed)
    deleteTodo,  // 삭제 함수
    updateTodo,  // 수정 함수
    toggleTodo   // 완료 토글 함수
}) {
    const [isEditing, setIsEditing] = useState(false);  // 수정 모드 여부
    const [editText, setEditText] = useState(todo.text);  // 수정 중인 텍스트

     // 저장 버튼 클릭 시 실행 - 수정 완료 처리
    const handleUpdate = () => {
        updateTodo(todo.id, editText);  // 부모에게 수정된 텍스트 전달
        setIsEditing(false);   // 수정 모드 종료
    };

    return (
        <div className="todo-item">
             {/* 완료 체크박스 - 클릭하면 완료/미완료 토글 */}
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
            />
            {
                isEditing ? (
                     // 수정 모드일 때 - 입력창 표시
                    <input
                        className="todo-edit-input"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)} // 입력값 실시간 반영
                    />
                ) : (

                    // 일반 모드일 때 - 텍스트 표시 (완료면 취소선)
                    <span
                        className="todo-text"
                        style={{
                            textDecoration: todo.completed
                                ? 'line-through'  // 완료 시 취소선
                                : 'none'  // 미완료 시 없음
                        }}
                    >
                        {todo.text}
                    </span>
                )
            }
            <div className="todo-buttons">
                {
                    isEditing ? (
                         // 수정 모드일 때 - 저장 버튼
                        <button onClick={handleUpdate}>저장</button>
                    ) : (
                        // 일반 모드일 때 - 수정 버튼
                        <button className="cr" onClick={() => setIsEditing(true)}>수정</button>
                    )
                }
                 {/* 삭제 버튼 - 항상 표시 */}
                <button className="cr" onClick={() => deleteTodo(todo.id)}>삭제</button>
            </div>
        </div>
    );
}

export default TodoItem;