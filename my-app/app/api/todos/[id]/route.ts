import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../src/prisma/db';

type Params = { params: { id: string } };

export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		if (!id) {
			return NextResponse.json(
				{
					success: false,
					error: 'Params not found',
				},
				{ status: 401 },
			);
		}
		const todo = await db.orm.public.Todo.whereUnique({ id }).first();

		if (!todo) {
			return NextResponse.json(
				{ success: false, error: 'Todo not found' },
				{ status: 404 },
			);
		}

		return NextResponse.json({ success: true, data: todo }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to load do' },
			{ status: 500 },
		);
	}
}

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const { title } = await request.json();

	try {
		const { id } = await params;
		if (!id) {
			return NextResponse.json(
				{
					success: false,
					error: 'Params not found',
				},
				{ status: 401 },
			);
		}
		const todo = await db.orm.public.Todo.whereUnique({ id }).update({
			title: title,
		});

		if (!todo) {
			return NextResponse.json(
				{ success: false, error: 'Todo not found' },
				{ status: 404 },
			);
		}

		return NextResponse.json({ success: true, data: 'Todo updated' }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to load todo' },
			{ status: 500 },
		);
	}
}

export async function PATCH(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const { isCompleted } = await request.json();

	try {
		if (!id) {
			return NextResponse.json(
				{
					success: false,
					error: 'Params not found',
				},
				{ status: 401 },
			);
		}
        const todo = await db.orm.public.Todo.whereUnique({ id }).update({
            completed: isCompleted
		});

		if (!todo) {
			return NextResponse.json(
				{ success: false, error: 'Todo not found' },
				{ status: 404 },
			);
		}

		return NextResponse.json({ success: true, data: 'Todo completed' }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to load do' },
			{ status: 500 },
		);
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	try {
		if (!id) {
			return NextResponse.json(
				{
					success: false,
					error: 'Params not found',
				},
				{ status: 400 },
			);
		}
		const deletedTodo = await db.orm.public.Todo.whereUnique({ id }).delete();

		return NextResponse.json(
			{ success: true, data: deletedTodo },
			{ status: 200 },
		);
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to delete Todo' },
			{ status: 500 },
		);
	}
}

export async function deleteTodo(id: string) {
	try {
		const deletedTodo = await db.orm.public.Todo.whereUnique({ id }).delete();

		return {
			success: true,
			data: deletedTodo,
		};
	} catch (error) {
		console.error('Failed to delete Todo:', error);

		return {
			success: false,
			message: 'Todo not found or deletion failed',
		};
	}
}
