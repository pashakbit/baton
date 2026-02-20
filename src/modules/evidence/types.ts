export interface EvidenceItem {
	id: string;
	markId: string;
	quote: string;
	entityId: string | null;
	relationshipId: string | null;
	stale: boolean;
}
