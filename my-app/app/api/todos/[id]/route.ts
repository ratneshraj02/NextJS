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

		NextResponse.json({ success: true, data: todo }, { status: 200 });
	} catch (error) {
		return NextResponse.json(
			{ success: false, error: 'Failed to load do' },
			{ status: 500 },
		);
	}
}
