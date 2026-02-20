export interface NerExtractionResult {
	entities: Array<{
		name: string;
		type: string;
		aliases: string[];
	}>;
	relationships: Array<{
		source: string;
		target: string;
		type: string;
	}>;
}
