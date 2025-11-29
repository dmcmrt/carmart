export interface GeneratedImage {
  id: string;
  originalImage: string; // Base64
  generatedImage: string; // Base64
  prompt: string;
  negativePrompt?: string;
  type: 'preset' | 'custom';
  timestamp: number;
}

export interface ScenarioPreset {
  id: string;
  name: string;
  icon: string;
  description: string;
  promptTemplate: string;
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}