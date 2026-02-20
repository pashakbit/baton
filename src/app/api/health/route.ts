import { NextResponse } from 'next/server';
import { prisma } from '@/shared/lib/db';

export async function GET() {
	let dbOk = false;
	try {
		await prisma.$executeRaw`SELECT 1`;
		dbOk = true;
	} catch {
		dbOk = false;
	}

	return NextResponse.json({ status: 'ok', db: dbOk });
}
