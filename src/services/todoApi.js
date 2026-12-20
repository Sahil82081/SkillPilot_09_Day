import axios from 'axios';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:5000/api/todos';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export async function getTodos() {
  const response = await apiClient.get('');
  return Array.isArray(response.data)
    ? response.data
    : response.data?.todos ?? response.data?.data ?? [];
}

export async function createTodo(title) {
  const response = await apiClient.post('', {
    title,
    completed: false,
  });
  return response.data?.todo ?? response.data?.data ?? response.data;
}

export async function deleteTodo(id) {
  await apiClient.delete(`/${encodeURIComponent(id)}`);
  return id;
}

export { API_BASE_URL };
