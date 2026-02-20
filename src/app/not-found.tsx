import { Button } from '@shared/components/ui/button';
import { Card, CardContent } from '@shared/components/ui/card';

export default function NotFound() {
	return (
		<div className="flex h-dvh items-center justify-center">
			<Card className="w-80">
				<CardContent className="flex flex-col items-center gap-4 pt-6">
					<h1 className="text-4xl font-bold">404</h1>
					<p className="text-muted-foreground">Page not found</p>
					<Button variant="outline" asChild>
						<a href="/">Go home</a>
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
