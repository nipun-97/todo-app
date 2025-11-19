import { useEffect, useState } from 'react';
import type { Todo } from '../todos';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: { title: string; description?: string }) => Promise<void> | void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const textStyles = todo.completed ? 'text-slate-500 line-through' : 'text-slate-900';
  const containerStyles = todo.completed ? 'opacity-60' : 'opacity-100';
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? '');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isEditing) {
      setTitle(todo.title);
      setDescription(todo.description ?? '');
    }
  }, [todo, isEditing]);

  const handleSave = async () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      window.alert('Title cannot be empty.');
      return;
    }

    setIsSaving(true);
    try {
      await onEdit(todo.id, {
        title: trimmedTitle,
        description: trimmedDescription || undefined,
      });
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to save todo', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setTitle(todo.title);
    setDescription(todo.description ?? '');
    setIsEditing(false);
  };

  return (
    <li className={`rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm ${containerStyles}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-1 h-5 w-5 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          aria-label={`Mark ${todo.title} as ${todo.completed ? 'not done' : 'done'}`}
        />

        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex w-full flex-col gap-2">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Todo title"
                    disabled={isSaving}
                  />
                  <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Description (optional)"
                    rows={2}
                    disabled={isSaving}
                  />
                </>
              ) : (
                <>
                  <p className={`text-base font-semibold ${textStyles}`}>{todo.title}</p>
                  {todo.description && (
                    <p className={`text-sm text-slate-600 ${todo.completed ? 'line-through' : ''}`}>
                      {todo.description}
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="flex shrink-0 gap-2">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSaving ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600"
                >
                  Edit
                </button>
              )}
              <button
                type="button"
                onClick={() => onDelete(todo.id)}
                className="rounded-md border border-rose-100 px-3 py-1 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
              >
                Delete
              </button>
            </div>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
              todo.completed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${todo.completed ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            {todo.completed ? 'Done' : 'Pending'}
          </span>
        </div>
      </div>
    </li>
  );
}

export default TodoItem;


