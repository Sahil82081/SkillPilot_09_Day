function TodoItem({ todo, onDelete, isDeleting }) {
  const id = todo.id ?? todo._id;
  const label = todo.title ?? todo.text ?? todo.task ?? 'Untitled todo';

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <span className="status-dot" aria-hidden="true" />
        <span className="todo-title">{label}</span>
        {todo.completed && <span className="badge-done">Done</span>}
      </div>
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => onDelete(id)}
        disabled={isDeleting}
        aria-label={`Delete ${label}`}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>
    </li>
  );
}

export default TodoItem;
