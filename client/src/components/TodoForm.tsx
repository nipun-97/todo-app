import { useState } from 'react';
import type { FormEvent } from 'react';

interface TodoFormProps {
  onSubmit: (todo: { title: string; description?: string }) => Promise<void> | void;
}

const inputClasses =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';

export function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      return;
    }

    try {
      await onSubmit({
        title: trimmedTitle,
        description: trimmedDescription || undefined,
      });
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl bg-white/90 p-6 shadow-md shadow-slate-200"
    >
      <div className="space-y-1">
        <label htmlFor="todo-title" className="text-sm font-medium text-slate-700">
          Title<span className="text-rose-500">*</span>
        </label>
        <input
          id="todo-title"
          name="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Pick up groceries"
          className={inputClasses}
          required
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="todo-description" className="text-sm font-medium text-slate-700">
          Description <span className="text-xs text-slate-400">(optional)</span>
        </label>
        <textarea
          id="todo-description"
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Milk, bread, and coffee beans"
          className={`${inputClasses} min-h-[90px] resize-y`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;


