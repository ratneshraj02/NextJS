"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  title: string;
  is_completed: boolean;
  createdAt: string;
  updatedAt: string;
};

type TodoApiResponse = {
  success: boolean;
  data?: Todo;
  message?: string;
};

type TodosApiResponse = {
  success: boolean;
  data?: Todo[];
  message?: string;
};

type TodoItemProps = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: string) => void;
};

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="group flex items-center gap-4 px-5 py-4 transition hover:bg-zinc-800/40">
      <button
        onClick={() => onToggle(todo)}
        aria-label={todo.is_completed ? "Mark as incomplete" : "Mark as complete"}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
          todo.is_completed
            ? "border-emerald-500 bg-emerald-500 text-zinc-950"
            : "border-zinc-600 bg-transparent hover:border-zinc-400"
        }`}
      >
        {todo.is_completed && (
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.8 6.79-6.8a1 1 0 011.42 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      <span
        className={`flex-1 text-[15px] ${
          todo.is_completed ? "text-zinc-500 line-through" : "text-zinc-100"
        }`}
      >
        {todo.title}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
        className="rounded-lg px-3 py-1.5 text-sm text-zinc-500 opacity-100 transition hover:bg-zinc-800 hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
      >
        Delete
      </button>
    </li>
  );
}

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadTodos() {
    try {
      setError(null);
      const res = await fetch("/api/todos", { cache: "no-store" });
      const data = (await res.json()) as TodosApiResponse;
      if (!res.ok) throw new Error(data.message || "Failed to load todos");
      setTodos(data.data ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    setAdding(true);
    setError(null);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: value }),
      });
      const data = (await res.json()) as TodoApiResponse;
      if (!res.ok || !data.data) {
        throw new Error(data.message || "Failed to add todo");
      }
      setTodos((prev) => [data.data as Todo, ...prev]);
      setTitle("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add todo");
    } finally {
      setAdding(false);
    }
  }

  async function toggleTodo(todo: Todo) {
    setError(null);
    try {
      const res = await fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_completed: !todo.is_completed }),
      });
      const data = (await res.json()) as TodoApiResponse;
      if (!res.ok || !data.data) {
        throw new Error(data.message || "Failed to update todo");
      }
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? (data.data as Todo) : t)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update todo");
    }
  }

  async function deleteTodo(id: string) {
    setError(null);
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      const data = (await res.json()) as TodoApiResponse;
      if (!res.ok) throw new Error(data.message || "Failed to delete todo");
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete todo");
    }
  }

  const completed = todos.filter((t) => t.is_completed).length;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex w-full max-w-2xl flex-col px-6 py-16 sm:py-24">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            MY TODO'S
          </h1>
          <p className="mt-3 text-base text-zinc-400">
            Stay focused. Capture tasks, finish what matters.
          </p>
        </div>

        <form
          onSubmit={addTodo}
          className="mb-8 flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-2 shadow-lg shadow-black/20 backdrop-blur"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="h-12 flex-1 rounded-xl bg-transparent px-4 text-zinc-100 placeholder:text-zinc-500 outline-none"
          />
          <button
            type="submit"
            disabled={adding || !title.trim()}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {adding ? "Adding..." : "Add task"}
          </button>
        </form>

        <div className="mb-4 flex items-center justify-between text-sm text-zinc-400">
          <span>{todos.length} {todos.length === 1 ? "task" : "tasks"}</span>
          <span>{completed} completed</span>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-900/60 bg-red-950/40 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 shadow-lg shadow-black/20">
          {loading ? (
            <div className="px-6 py-10 text-center text-zinc-500">Loading tasks...</div>
          ) : todos.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-lg font-medium text-zinc-300">No tasks yet</p>
              <p className="mt-2 text-sm text-zinc-500">Add your first todo above to get started.</p>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-800">
              {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
              ))}
            </ul>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-600">Built with Next.js & Prisma</p>
      </div>
    </main>
  );
}
