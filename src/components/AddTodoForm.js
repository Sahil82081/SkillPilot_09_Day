import { useState } from 'react';

function AddTodoForm({ onAdd, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setValidationError('Please enter a todo item before adding.');
      return;
    }

    setValidationError('');
    const success = await onAdd(trimmedTitle);
    if (success) {
      setTitle('');
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit} noValidate>
      <div className="input-row">
        <label htmlFor="todo-title" className="sr-only">
          New todo title
        </label>
        <input
          id="todo-title"
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (validationError) setValidationError('');
          }}
          disabled={isSubmitting}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding...' : 'Add Todo'}
        </button>
      </div>
      {validationError && (
        <p className="validation-error" role="alert">
          {validationError}
        </p>
      )}
    </form>
  );
}

export default AddTodoForm;
