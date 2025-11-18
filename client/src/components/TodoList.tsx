import type { Todo } from '../todos';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: { title: string; description?: string }) => Promise<void> | void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onEdit, onDelete }: TodoListProps) {
  if (!todos.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-slate-500">
        No todos yet. Add your first task to get started!
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default TodoList;


