import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../prisma/db';

export async function GET() {
	try {
		const todos = await db.orm.public.Todo.all();

		return NextResponse.json({ success: true, data: todos }, { status: 200 });
	} catch (error) {
		
		return NextResponse.json(
			{ message: 'Internal server error', success: false },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const requestBody = await request.json();
		const { title } = requestBody;

		if (!title || typeof title !== 'string') {
			return NextResponse.json(
				{ message: 'Title is required', success: false },
				{ status: 400 },
			);
		}

		const todo = await db.orm.public.Todo.create({ title, updatedAt: new Date() });

		if (!todo) {
		
			return NextResponse.json(
				{ message: 'Error while creating todo', success: false },
				{ status: 500 },
			);
		}

	
		return NextResponse.json({ success: true, data: todo }, { status: 201 });
	} catch (error) {
		
		return NextResponse.json(
			{ message: 'Internal server error', success: false },
			{ status: 500 },
		);
	}
}
