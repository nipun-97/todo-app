import { useEffect, useState } from 'react';
import type { Todo } from './todos';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import {
  createTodo as createTodoRequest,
  deleteTodo as deleteTodoRequest,
  fetchTodos,
  toggleTodoDone as toggleTodoDoneRequest,
  updateTodo as updateTodoRequest,
} from './services/todoApiService';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchTodos();
        setTodos(data);
        setError(null);
      } catch (err) {
        console.error('Failed to load todos', err);
        setError('Unable to load todos. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTodos();
  }, []);

  const handleAddTodo = async (todo: { title: string; description?: string }) => {
    try {
      const created = await createTodoRequest(todo);
      setTodos((prev) => [created, ...prev]);
    } catch (err) {
      console.error('Failed to create todo', err);
      window.alert('Failed to create todo. Please try again.');
      throw err;
    }
  };

  const handleToggleTodo = async (id: string) => {
    try {
      const updated = await toggleTodoDoneRequest(id);
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
    } catch (err) {
      console.error('Failed to toggle todo', err);
      window.alert('Failed to update todo status. Please try again.');
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await deleteTodoRequest(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error('Failed to delete todo', err);
      window.alert('Failed to delete todo. Please try again.');
    }
  };

  const handleEditTodo = async (
    id: string,
    updates: {
      title: string;
      description?: string;
    },
  ) => {
    try {
      const updated = await updateTodoRequest(id, updates);
      setTodos((prev) => prev.map((current) => (current.id === updated.id ? updated : current)));
    } catch (err) {
      console.error('Failed to update todo', err);
      window.alert('Failed to update todo. Please try again.');
      throw err;
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4">
        <header className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">Task manager</p>
          <h1 className="text-3xl font-bold text-slate-900">Todo Dashboard</h1>
          <p className="text-sm text-slate-500">Track progress, stay organized, and ship on time.</p>
        </header>

        <TodoForm onSubmit={handleAddTodo} />

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-800">Your tasks</h2>
            <span className="text-sm text-slate-500">
              {isLoading ? 'Loading...' : `${completedCount}/${todos.length} completed`}
            </span>
          </div>
          {error && (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
              {error}
            </p>
          )}
          {isLoading ? (
            <div className="rounded-xl border border-slate-200 bg-white/80 p-8 text-center text-slate-500">
              Loading your todos...
            </div>
          ) : (
            <TodoList todos={todos} onToggle={handleToggleTodo} onEdit={handleEditTodo} onDelete={handleDeleteTodo} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
