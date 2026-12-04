import { headers } from 'next/headers';
import TodoList, { type Todo } from '@/components/TodoList';

async function getTodos(): Promise<Todo[]> {
	try {
		const headersList = await headers();
		const host = headersList.get('host') ?? 'localhost:3000';
		const proto = headersList.get('x-forwarded-proto') ?? 'http';
		const res = await fetch(`${proto}://${host}/api/todos`, {
			cache: 'no-store',
			headers: { Accept: 'application/json' },
		});
		if (!res.ok) return [];
		const json = await res.json();
		return Array.isArray(json.data) ? json.data : [];
	} catch {
		return [];
	}
}

export default async function TodosPage() {
	const initialTodos = await getTodos();

	return (
		<div
			className="dark min-h-screen bg-zinc-950 text-zinc-100"
			style={{ colorScheme: 'dark' }}
		>
			<div className="max-w-2xl mx-auto px-4 py-12">
				<div className="flex items-center gap-2 mb-8">
					<span className="w-2 h-2 rounded-full bg-orange-500" aria-hidden="true" />
					<h1 className="text-2xl font-bold text-zinc-100">Todos</h1>
				</div>
				<p className="text-zinc-400 mb-6">
					A simple UI for the{' '}
					<code className="text-orange-400">/api/todos</code> route
				</p>
				<TodoList initialTodos={initialTodos} />
			</div>
		</div>
	);
}
