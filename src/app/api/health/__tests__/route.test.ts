import { describe, expect, it, vi } from 'vitest';

const mockPrisma = {
	$executeRaw: vi.fn().mockResolvedValue(1),
};

vi.mock('@prisma/adapter-pg', () => ({
	PrismaPg: vi.fn(() => ({})),
}));

vi.mock('@/generated/prisma/client', () => ({
	PrismaClient: vi.fn(() => mockPrisma),
}));

vi.mock('@/shared/lib/db', () => ({
	prisma: mockPrisma,
}));

describe('GET /api/health', () => {
	it('should return status ok with db true when DB is reachable', async () => {
		mockPrisma.$executeRaw.mockResolvedValueOnce(1);
		const { GET } = await import('../route');
		const response = await GET();
		const data = await response.json();

		expect(response.status).toBe(200);
		expect(data.status).toBe('ok');
		expect(data.db).toBe(true);
	});

	it('should return status ok with db false when DB is unreachable', async () => {
		mockPrisma.$executeRaw.mockRejectedValueOnce(new Error('Connection refused'));

		const { GET } = await import('../route');
		const response = await GET();
		const data = await response.json();

		expect(response.status).toBe(200);
		expect(data.status).toBe('ok');
		expect(data.db).toBe(false);
	});
});
