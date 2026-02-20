export interface ChapterStateSnapshot {
	chapterId: string;
	entityId: string;
	stateSnapshot: Record<string, unknown>;
}
