import TodoItem from './TodoItem';

function TodoList({
  todos,
  deleteTodo,
  updateTodo,
  toggleTodo
}) {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        아직 등록된 할 일이 없습니다.
      </div>
    );
  }

  return (
    <div className="todo-list">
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
  );
}

export default TodoList;
