'use client';

import { ScrollArea } from '@shared/components/ui/scroll-area';
import { Separator } from '@shared/components/ui/separator';
import type { ReactNode } from 'react';

export default function MainLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex h-dvh flex-col">
			<header className="flex h-12 shrink-0 items-center px-4">
				<h1 className="text-lg font-semibold">BATON</h1>
			</header>
			<Separator />
			<div className="flex min-h-0 flex-1">
				<aside className="w-60 shrink-0">
					<ScrollArea className="h-full p-4">
						<nav aria-label="Sidebar" />
					</ScrollArea>
				</aside>
				<Separator orientation="vertical" />
				<main className="min-w-0 flex-1">
					<ScrollArea className="h-full p-4">{children}</ScrollArea>
				</main>
				<Separator orientation="vertical" className="hidden lg:block" />
				<aside className="hidden w-80 shrink-0 lg:block">
					<ScrollArea className="h-full p-4" />
				</aside>
			</div>
		</div>
	);
}
