'use server';

import { db } from '../src/prisma/db';

export async function createTodo(title: string) {
	try {
		const todo = await db.orm.public.Todo.create({
			title: title,
			updatedAt: new Date(),
		});

		return todo;
	} catch (error) {
		
	}
	
}

export async function getTodo() {
	try {
		
	} catch (error) {
		
	}
}

export async function updateTodo() {
	try {
		
	} catch (error) {
		
	}
}


