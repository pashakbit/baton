import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./src/test-setup.ts'],
		include: ['src/**/*.test.{ts,tsx}'],
		exclude: ['node_modules', '.next'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json', 'html'],
			include: ['src/modules/**', 'src/shared/**'],
			exclude: ['**/*.test.*', '**/*.spec.*', '**/types.ts'],
			thresholds: {
				statements: 70,
				branches: 70,
				functions: 70,
				lines: 70,
			},
		},
	},
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
			'@modules': path.resolve(__dirname, './src/modules'),
			'@shared': path.resolve(__dirname, './src/shared'),
		},
	},
});
