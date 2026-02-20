import { Button } from '@shared/components/ui/button';
import { Card, CardContent } from '@shared/components/ui/card';
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
	const t = await getTranslations('books');

	return (
		<div className="mx-auto max-w-4xl">
			<div className="mb-6 flex items-center justify-between">
				<h2 className="text-2xl font-bold">{t('title')}</h2>
				<Button>{t('create')}</Button>
			</div>
			<Card>
				<CardContent className="flex flex-col items-center justify-center py-12">
					<p className="text-muted-foreground">{t('empty')}</p>
				</CardContent>
			</Card>
		</div>
	);
}
