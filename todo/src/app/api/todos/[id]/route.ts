import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../prisma/db';

export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;

	
		const todo = await db.orm.public.Todo.where({ id }).first();

		if (!todo) {
			
			return NextResponse.json(
				{ success: false, message: 'Todo not found' },
				{ status: 404 },
			);
		}

		return NextResponse.json({ success: true, data: todo }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, message: 'Internal server error' },
			{ status: 500 },
		);
	}
}

//update the title
export async function PUT(

	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const body = await request.json();
		const { title } = body;

		if (!title || typeof title !== 'string') {
			return NextResponse.json(
				{ success: false, message: 'Title is required' },
				{ status: 400 },
			);
		}

		const todo = await db.orm.public.Todo.where({ id }).updateFirst({
			title,
		});

		if (!todo) {
			return NextResponse.json(
				{ success: false, message: 'Todo not found' },
				{ status: 404 },
			);
		}

	
		return NextResponse.json({ success: true, data: todo }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, message: 'Internal server error' },
			{ status: 500 },
		);
	}
}

//update to task completed : is_completed:true
export async function PATCH(
	// Fixed: route handler must accept the Request/NextRequest as the first parameter before the context.
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const body = await request.json().catch(() => ({}));
		const is_completed =
			typeof body?.is_completed === 'boolean' ? body.is_completed : true;

		const todo = await db.orm.public.Todo.where({ id }).updateFirst({
			is_completed,
		});

		if (!todo) {
			return NextResponse.json(
				{ success: false, message: 'Todo not found' },
				{ status: 404 },
			);
		}

		
		return NextResponse.json({ success: true, data: todo }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, message: 'Internal server error' },
			{ status: 500 },
		);
	}
}

//delete
export async function DELETE(
	// Fixed: route handler must accept the Request/NextRequest as the first parameter before the context.
	_request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;

		const todo = await db.orm.public.Todo.where({ id }).deleteFirst();

		if (!todo) {
			return NextResponse.json(
				{ success: false, message: 'Todo not found' },
				{ status: 404 },
			);
		}

	
		return NextResponse.json(
			{ success: true, message: 'Todo deleted successfully' },
			{ status: 200 },
		);
	} catch (error) {
		return NextResponse.json(
			{ success: false, message: 'Internal server error' },
			{ status: 500 },
		);
	}
}
