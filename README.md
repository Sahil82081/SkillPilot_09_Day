# SkillPilot Day 09 — Todo React Frontend

A Create React App frontend for a Todo REST API with list, add, and delete functionality.

## Features

- **Component architecture**:
  - `AddTodoForm` (`src/components/AddTodoForm.js`): controlled input form with validation to add new todos.
  - `TodoList` (`src/components/TodoList.js`): renders the list of todos or an empty state.
  - `TodoItem` (`src/components/TodoItem.js`): displays a single todo item with a delete button.
- **API integration (`axios`)** in `src/services/todoApi.js`:
  - `GET /` — fetches all todos
  - `POST /` — creates a new todo (`{ title, completed: false }`)
  - `DELETE /:id` — deletes a todo by ID
- **State management (`useState`)** in `src/App.js`:
  - Manages the `todos` array, loading indicator, error handling, and submitting/deleting states.

## Configuration

Copy `.env.example` to `.env` and update the API URL if your backend runs on a different port or path:

```env
REACT_APP_API_URL=http://localhost:5000/api/todos
```

The API client supports both array responses (`[...]`) and wrapped responses (`{ todos: [...] }` or `{ data: [...] }`), and handles either `id` or `_id` item identifiers.

## Scripts

```bash
npm install
npm start       # Run development server at http://localhost:3000
npm test        # Run component tests
npm run build   # Build production bundle
```
