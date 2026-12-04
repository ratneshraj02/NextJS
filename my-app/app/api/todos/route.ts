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
			{ error: 'Failed to fetch todos' },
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

		const todo = db.orm.public.Todo.create({ title, updatedAt: new Date() });

		NextResponse.json({ success: true, data: todo }, { status: 201 });
	} catch (error) {
		NextResponse.json(
			{ success: false, error: 'Failed to create Todo' },
			{ status: 401 },
		);
	}
}


