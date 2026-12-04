"use client";

import type { Todo } from './TodoList';

interface TodoItemProps {
	todo: Todo;
	onToggle: (id: string, completed: boolean) => void;
	onDelete: (id: string) => void;
}

export default function TodoItem({
	todo,
	onToggle,
	onDelete,
}: TodoItemProps) {
	return (
		<div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo.id, todo.completed)}
				className="w-5 h-5 rounded border-zinc-700 bg-zinc-950 text-orange-500 accent-orange-500 focus:ring-orange-500 cursor-pointer"
				aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
			/>
			<span
				className={`flex-1 text-sm ${
					todo.completed ? 'line-through text-zinc-500' : 'text-zinc-200'
				}`}
			>
				{todo.title}
			</span>
			<button
				onClick={() => onDelete(todo.id)}
				className="p-1.5 rounded text-zinc-500 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
				aria-label="Delete todo"
			>
				×
			</button>
		</div>
	);
}
