import { describe, expect, it, vi } from 'vitest';

vi.mock('@prisma/adapter-pg', () => ({
	PrismaPg: class MockPrismaPg {},
}));

vi.mock('@/generated/prisma/client', () => {
	const mockPrisma = {
		$queryRaw: vi.fn().mockResolvedValue([{ result: 1 }]),
		$executeRaw: vi.fn().mockResolvedValue(1),
		$disconnect: vi.fn(),
	};
	return {
		PrismaClient: class MockPrismaClient {
			$queryRaw = mockPrisma.$queryRaw;
			$executeRaw = mockPrisma.$executeRaw;
			$disconnect = mockPrisma.$disconnect;
		},
	};
});

describe('Prisma client singleton', () => {
	it('should export a prisma instance', async () => {
		const { prisma } = await import('../db');
		expect(prisma).toBeDefined();
	});

	it('should have query methods available', async () => {
		const { prisma } = await import('../db');
		expect(prisma.$executeRaw).toBeDefined();
	});
});
