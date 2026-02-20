import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function seedSettings() {
	const globalSettings = [
		{ scope: 'GLOBAL' as const, key: 'theme', value: '"light"' },
		{ scope: 'GLOBAL' as const, key: 'language', value: '"ru"' },
		{ scope: 'GLOBAL' as const, key: 'autosave_interval_ms', value: '5000' },
		{ scope: 'GLOBAL' as const, key: 'ai_auto_approve', value: 'false' },
	];

	for (const setting of globalSettings) {
		const existing = await prisma.settings.findFirst({
			where: { scope: setting.scope, bookId: null, key: setting.key },
		});
		if (!existing) {
			await prisma.settings.create({ data: setting });
		}
	}
}

async function seedImageTemplates() {
	const templates = [
		{
			id: '00000000-0000-0000-0000-000000000001',
			entityType: 'CHARACTER' as const,
			name: 'Character Portrait',
			promptTemplate:
				'portrait of {{name}}, {{description}}, detailed face, high quality, fantasy art style',
			negativePromptTemplate: 'blurry, low quality, deformed',
			variables: [
				{ name: 'name', source: 'entity.name' },
				{ name: 'description', source: 'entity.description' },
			],
			defaultParameters: { steps: 30, cfg_scale: 7.5, width: 512, height: 768 },
		},
		{
			id: '00000000-0000-0000-0000-000000000002',
			entityType: 'LOCATION' as const,
			name: 'Location Landscape',
			promptTemplate:
				'{{name}}, {{description}}, landscape, detailed environment, high quality, fantasy art',
			negativePromptTemplate: 'blurry, low quality, people',
			variables: [
				{ name: 'name', source: 'entity.name' },
				{ name: 'description', source: 'entity.description' },
			],
			defaultParameters: { steps: 30, cfg_scale: 7.5, width: 768, height: 512 },
		},
		{
			id: '00000000-0000-0000-0000-000000000003',
			entityType: 'ITEM' as const,
			name: 'Item Illustration',
			promptTemplate:
				'{{name}}, {{description}}, detailed object, high quality, fantasy art style, centered',
			negativePromptTemplate: 'blurry, low quality',
			variables: [
				{ name: 'name', source: 'entity.name' },
				{ name: 'description', source: 'entity.description' },
			],
			defaultParameters: { steps: 30, cfg_scale: 7.5, width: 512, height: 512 },
		},
		{
			id: '00000000-0000-0000-0000-000000000004',
			entityType: 'SCENE' as const,
			name: 'Scene Illustration',
			promptTemplate:
				'{{title}}, {{description}}, scene illustration, cinematic lighting, high quality',
			negativePromptTemplate: 'blurry, low quality',
			variables: [
				{ name: 'title', source: 'entity.name' },
				{ name: 'description', source: 'entity.description' },
			],
			defaultParameters: { steps: 30, cfg_scale: 7.5, width: 768, height: 512 },
		},
	];

	for (const t of templates) {
		await prisma.imageTemplate.upsert({
			where: { id: t.id },
			update: {},
			create: t,
		});
	}
}

async function seedTestBook() {
	const book = await prisma.book.upsert({
		where: { id: '00000000-0000-0000-0000-000000000010' },
		update: {},
		create: {
			id: '00000000-0000-0000-0000-000000000010',
			title: 'Тестовая книга',
			description: 'Книга для smoke-тестов и разработки',
			language: 'ru',
			settings: {},
		},
	});

	const emptyLexicalState = {
		root: {
			children: [
				{
					children: [
						{
							detail: 0,
							format: 0,
							mode: 'normal',
							style: '',
							text: '',
							type: 'text',
							version: 1,
						},
					],
					direction: 'ltr',
					format: '',
					indent: 0,
					type: 'paragraph',
					version: 1,
				},
			],
			direction: 'ltr',
			format: '',
			indent: 0,
			type: 'root',
			version: 1,
		},
	};

	for (let i = 1; i <= 3; i++) {
		const chapterId = `00000000-0000-0000-0000-00000000002${i}`;
		await prisma.chapter.upsert({
			where: { id: chapterId },
			update: {},
			create: {
				id: chapterId,
				bookId: book.id,
				title: `Глава ${i}`,
				order: i,
			},
		});

		await prisma.chapterContent.upsert({
			where: { chapterId },
			update: {},
			create: {
				chapterId,
				lexicalState: emptyLexicalState,
				plainText: '',
				wordCount: 0,
			},
		});
	}
}

async function main() {
	await seedSettings();
	await seedImageTemplates();
	await seedTestBook();
	console.log('Seed completed successfully');
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
