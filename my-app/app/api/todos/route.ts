import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../src/prisma/db';

export async function GET() {
	try {
		const todos = await db.orm.public.Todo.all();
		return NextResponse.json(
			{
				success: true,
				data: todos,
			},
			{ status: 200 },
		);
	} catch (error) {
		return NextResponse.json(
			{ error: 'Failed to fetch Todos' },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const { title } = await request.json();

		if (!title) {
			return NextResponse.json(
				{ success: false, error: 'Title is required' },
				{ status: 400 },
			);
		}

		const todo = await db.orm.public.Todo.create({ title, updatedAt: new Date() });

		return NextResponse.json({ success: true, data: todo }, { status: 201 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to Add Todo' },
			{ status: 500 },
		);
	}
}


