export enum ArtCategory {
  CODE_ART = 'CODE_ART',
  GITHUB_STATS = 'GITHUB_STATS',
  ARCHITECTURE = 'ARCHITECTURE',
  PIXEL_ART = 'PIXEL_ART'
}

export enum ArtStyle {
  // Code & GitHub Styles
  CYBERPUNK = 'CYBERPUNK',
  DARK_MODE = 'DARK_MODE',
  SYNTHWAVE = 'SYNTHWAVE',
  
  // Architecture Styles
  MINIMAL_BLUEPRINT = 'MINIMAL_BLUEPRINT',
  TECHNICAL_SKETCH = 'TECHNICAL_SKETCH',
  ABSTRACT_FLOW = 'ABSTRACT_FLOW',

  // Pixel Styles
  RETRO_GAMING = 'RETRO_GAMING',
  ISOMETRIC_VOXEL = 'ISOMETRIC_VOXEL',
  GLITCH_ART = 'GLITCH_ART'
}

export interface ArtConfig {
  category: ArtCategory;
  style: ArtStyle;
  content: string; // Code, Username, or Prompt
  title: string;
  aiGeneratedImage?: string; // URL/Base64 of the AI generated variation
  aspectRatio: string; // "1:1", "3:4", "16:9"
  
  // Visual Emotional Parameters (Hyper-tuning from PDF)
  parameters: {
    composition: number; // 0 (Symmetric/Centered) to 100 (Asymmetric/Rule of Thirds)
    complexity: number; // 0 (Minimal) to 100 (Intricate)
    contrast: number; // 0 (Low/Soft) to 100 (High/Dramatic)
    colorPalette: string[];
    texture: number; // 0 (Smooth) to 100 (Rough/Grainy)
    lighting: number; // 0 (Flat) to 100 (Cinematic)
  };
}

export interface StepProps {
  currentConfig: ArtConfig;
  updateConfig: (updates: Partial<ArtConfig>) => void;
  onNext: () => void;
  onBack: () => void;
  onReset?: () => void;
}