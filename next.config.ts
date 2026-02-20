import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
	serverExternalPackages: ['sharp', 'pdf2json'],
	images: {
		remotePatterns: [],
		unoptimized: false,
	},
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
