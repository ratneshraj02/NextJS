"use client";

import { useEffect, useRef, useState } from 'react';

interface TodoFormProps {
	onAdd: (title: string) => Promise<void>;
	loading?: boolean;
}

export default function TodoForm({ onAdd, loading = false }: TodoFormProps) {
	const [title, setTitle] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		const t = title.trim();
		if (!t) return;

		setIsSubmitting(true);
		try {
			await onAdd(t);
			setTitle('');
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Failed to add todo');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="flex flex-col sm:flex-row gap-3 rounded-xl bg-zinc-900 border border-zinc-800 p-4 shadow-sm"
		>
			<div className="flex-1 min-w-0">
				<label
					htmlFor="todo-input"
					className="block text-xs font-medium text-zinc-400 mb-1.5"
				>
					New todo
				</label>
				<input
					id="todo-input"
					ref={inputRef}
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					placeholder="What needs to be done?"
					className="w-full bg-transparent border-none outline-none text-zinc-200 placeholder-zinc-500 text-sm leading-none"
				/>
			</div>

			{error && (
				<span
					className="self-center sm:self-start mt-1 sm:mt-0 text-xs font-medium text-orange-400"
				>
					{error}
				</span>
			)}

			<button
				type="submit"
				disabled={loading || isSubmitting || !title.trim()}
				className="px-5 py-2.5 rounded-lg bg-orange-600 text-white text-sm font-medium hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
			>
				{isSubmitting ? 'Adding…' : 'Add todo'}
			</button>
		</form>
	);
}
