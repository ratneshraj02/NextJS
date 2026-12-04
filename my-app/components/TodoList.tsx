"use client";

import { useCallback, useEffect, useState } from 'react';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

import {createTodo} from '../actions/todo';

export interface Todo {
	id: string;
	title: string;
	completed: boolean;
	createdAt: string;
	updatedAt: string;
}

interface TodoListProps {
	initialTodos: Todo[];
}

export default function TodoList({ initialTodos }: TodoListProps) {
	const [todos, setTodos] = useState<Todo[]>(initialTodos);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const fetchTodos = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch('/api/todos', { cache: 'no-store' });
			if (!res.ok) throw new Error('Failed to fetch todos');
			const json = await res.json();
			setTodos(Array.isArray(json.data) ? json.data : []);
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Failed to fetch todos');
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchTodos();
	}, [fetchTodos]);

	const handleAdd = async (title: string) => {
		setLoading(true);
		setError(null);
		try {

			//server action calling
			const result = await createTodo(title.trim());
			console.log(result);

			const res = await fetch('/api/todos', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title }),
			});
			if (!res.ok ) throw new Error('Failed to create todo');
			await fetchTodos();
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Failed to create todo');
		} finally {
			setLoading(false);
		}
	};

	const handleToggle = async (id: string, completed: boolean) => {
		const next = !completed;
		setTodos((prev) =>
			prev.map((t) => (t.id === id ? { ...t, completed: next } : t)),
		);
		try {
			const res = await fetch(`/api/todos/${id}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ isCompleted: next }),
			});
			if (!res.ok) throw new Error('Failed to update todo');
			await fetchTodos();
		} catch (e) {
			setTodos((prev) =>
				prev.map((t) => (t.id === id ? { ...t, completed } : t)),
			);
			setError(e instanceof Error ? e.message : 'Failed to update todo');
		}
	};

	const handleDelete = async (id: string) => {
		setTodos((prev) => prev.filter((t) => t.id !== id));
		try {
			const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
			if (!res.ok) throw new Error('Failed to delete todo');
		} catch (e) {
			await fetchTodos();
			setError(e instanceof Error ? e.message : 'Failed to delete todo');
		}
	};

	const completedCount = todos.filter((t) => t.completed).length;

	if (loading) {
		return (
			<div className="flex flex-col items-center justify-center py-20 text-zinc-400">
				Loading todos…
			</div>
		);
	}

	return (
		<div className="space-y-5">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h2 className="text-xl font-bold text-zinc-100">Todos</h2>
					<p className="text-zinc-400 text-sm">
						{completedCount} of {todos.length} completed
					</p>
				</div>
				{error && (
					<div className="rounded-lg bg-orange-900/20 border border-orange-700/50 px-3 py-2 text-sm text-orange-300">
						{error}
					</div>
				)}
			</div>

			<TodoForm onAdd={handleAdd} loading={loading} />

			{todos.length === 0 ? (
				<p className="text-center py-6 text-zinc-500">
					No todos yet. Add one above!
				</p>
			) : (
				<ul className="divide-y divide-zinc-800/50">
					{todos.map((todo) => (
						<TodoItem
							key={todo.id}
							todo={todo}
							onToggle={handleToggle}
							onDelete={handleDelete}
						/>
					))}
				</ul>
			)}
		</div>
	);
}
