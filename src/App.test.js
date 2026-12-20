import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import * as todoApi from './services/todoApi';

jest.mock('./services/todoApi', () => ({
  API_BASE_URL: 'http://localhost:5000/api/todos',
  getTodos: jest.fn(),
  createTodo: jest.fn(),
  deleteTodo: jest.fn(),
}));

describe('Todo App', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('loads and displays todos from the API', async () => {
    todoApi.getTodos.mockResolvedValueOnce([
      { id: 1, title: 'Learn React hooks', completed: false },
      { id: 2, title: 'Connect Todo API', completed: true },
    ]);

    render(<App />);

    expect(await screen.findByText('Learn React hooks')).toBeInTheDocument();
    expect(screen.getByText('Connect Todo API')).toBeInTheDocument();
    expect(screen.getByText('2 tasks')).toBeInTheDocument();
  });

  test('adds a new todo via AddTodoForm', async () => {
    todoApi.getTodos.mockResolvedValueOnce([]);
    todoApi.createTodo.mockResolvedValueOnce({
      id: 3,
      title: 'Write unit tests',
      completed: false,
    });

    render(<App />);
    await screen.findByText('No todos yet');

    const input = screen.getByPlaceholderText('What needs to be done?');
    await userEvent.type(input, 'Write unit tests');
    await userEvent.click(screen.getByRole('button', { name: 'Add Todo' }));

    expect(todoApi.createTodo).toHaveBeenCalledWith('Write unit tests');
    expect(await screen.findByText('Write unit tests')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  test('deletes a todo when clicking Delete', async () => {
    todoApi.getTodos.mockResolvedValueOnce([
      { id: 10, title: 'Remove this task', completed: false },
    ]);
    todoApi.deleteTodo.mockResolvedValueOnce(10);

    render(<App />);
    expect(await screen.findByText('Remove this task')).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole('button', { name: 'Delete Remove this task' })
    );

    await waitFor(() => {
      expect(todoApi.deleteTodo).toHaveBeenCalledWith(10);
      expect(screen.queryByText('Remove this task')).not.toBeInTheDocument();
    });
  });
});
