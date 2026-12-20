import TodoItem from './TodoItem';

function TodoList({ todos, onDelete, deletingId }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No todos yet</p>
        <p className="empty-subtitle">
          Add your first task using the form above.
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list" aria-label="Todo list">
      {todos.map((todo) => {
        const id = todo.id ?? todo._id;
        return (
          <TodoItem
            key={id}
            todo={todo}
            onDelete={onDelete}
            isDeleting={deletingId === id}
          />
        );
      })}
    </ul>
  );
}

export default TodoList;
