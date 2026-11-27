import TodoItem from "./TodoItem";

function TodoList({
    todo,  // 할일 객체 (id, text, completed)
    deleteTodo,  // 삭제 함수
    updateTodo,  // 수정 함수
    toggleTodo   // 완료 토글 함수
}) {
    return(
      <div>
        {
            todos.map(todo => (
                <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                updateTodo={updateTodo}
                toggleTodo={toggleTodo}
                />
            ))
        }
      </div>
    )

}

export default TodoList;