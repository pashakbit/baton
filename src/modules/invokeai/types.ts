export interface GenerationParams {
	prompt: string;
	negativePrompt?: string;
	steps: number;
	cfgScale: number;
	width: number;
	height: number;
	seed?: number;
}
