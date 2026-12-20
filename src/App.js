import { useCallback, useEffect, useState } from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import {
  API_BASE_URL,
  createTodo,
  deleteTodo,
  getTodos,
} from './services/todoApi';
import './App.css';

function getErrorMessage(err, fallback) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.response?.data?.error) return err.response.data.error;
  if (err.code === 'ECONNABORTED') {
    return 'Request timed out. Please verify the Todo API is running.';
  }
  if (err.request && !err.response) {
    return `Unable to reach the Todo API at ${API_BASE_URL}.`;
  }
  return fallback;
}

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load todos.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleAddTodo = async (title) => {
    setIsSubmitting(true);
    setError('');
    try {
      const newTodo = await createTodo(title);
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      return true;
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add todo.'));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTodo = async (id) => {
    setDeletingId(id);
    setError('');
    try {
      await deleteTodo(id);
      setTodos((prevTodos) =>
        prevTodos.filter((todo) => (todo.id ?? todo._id) !== id)
      );
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete todo.'));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-shell">
      <main className="todo-card">
        <header className="app-header">
          <div>
            <p className="eyebrow">SkillPilot Day 09</p>
            <h1>Todo Manager</h1>
          </div>
          <span className="todo-count" aria-live="polite">
            {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
          </span>
        </header>

        <AddTodoForm onAdd={handleAddTodo} isSubmitting={isSubmitting} />

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="btn-link"
              onClick={loadTodos}
              disabled={loading}
            >
              Retry
            </button>
          </div>
        )}

        <section className="list-section" aria-label="Tasks">
          {loading ? (
            <div className="loading-state" role="status">
              <span className="spinner" aria-hidden="true" />
              <span>Loading todos...</span>
            </div>
          ) : (
            <TodoList
              todos={todos}
              onDelete={handleDeleteTodo}
              deletingId={deletingId}
            />
          )}
        </section>

        <footer className="app-footer">
          <span>API Endpoint:</span>
          <code>{API_BASE_URL}</code>
        </footer>
      </main>
    </div>
  );
}

export default App;
