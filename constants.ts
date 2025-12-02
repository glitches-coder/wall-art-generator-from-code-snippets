import { ArtCategory, ArtStyle } from './types';
import { Terminal, Github, Cpu, Gamepad2, Zap, LayoutTemplate, Grid3X3, Box, Activity, Layers, Monitor, PenTool } from 'lucide-react';

export const CATEGORIES = [
  {
    id: ArtCategory.CODE_ART,
    label: 'Code-to-Art',
    description: 'Transform source code into aesthetic visual compositions.',
    icon: Terminal,
  },
  {
    id: ArtCategory.GITHUB_STATS,
    label: 'GitHub Stats Art',
    description: 'Visualize contribution graphs and commit history.',
    icon: Github,
  },
  {
    id: ArtCategory.ARCHITECTURE,
    label: 'System Blueprint',
    description: 'Cloud architectures and data flow diagrams.',
    icon: Cpu,
  },
  {
    id: ArtCategory.PIXEL_ART,
    label: 'Generative Pixel',
    description: '8-bit/16-bit style artwork based on prompts.',
    icon: Gamepad2,
  },
];

interface StyleDefinition {
  id: ArtStyle;
  label: string;
  description: string;
  colors: string[];
  mood: string;
  icon: any;
  allowedCategories: ArtCategory[];
}

export const STYLES: StyleDefinition[] = [
  // --- CODE & GITHUB STYLES ---
  {
    id: ArtStyle.CYBERPUNK,
    label: 'Cyberpunk Neon',
    description: 'High-contrast neon, glitch effects, dark backgrounds.',
    colors: ['#050505', '#ff00ff', '#00ffff', '#ffff00'],
    mood: 'Intense, energetic, futuristic',
    icon: Zap,
    allowedCategories: [ArtCategory.CODE_ART, ArtCategory.GITHUB_STATS],
  },
  {
    id: ArtStyle.DARK_MODE,
    label: 'Dark Mode IDE',
    description: 'Muted cool tones, subtle grain, syntax highlights.',
    colors: ['#1e1e1e', '#569cd6', '#c586c0', '#dcdcaa'],
    mood: 'Sophisticated, focused, professional',
    icon: Monitor,
    allowedCategories: [ArtCategory.CODE_ART, ArtCategory.GITHUB_STATS],
  },
  {
    id: ArtStyle.SYNTHWAVE,
    label: 'Synthwave',
    description: 'Retro-futuristic purple and orange gradients.',
    colors: ['#241734', '#ff2a6d', '#05d9e8', '#f9c80e'],
    mood: 'Nostalgic, vibrant, rhythmic',
    icon: Activity,
    allowedCategories: [ArtCategory.CODE_ART, ArtCategory.GITHUB_STATS],
  },

  // --- ARCHITECTURE STYLES ---
  {
    id: ArtStyle.MINIMAL_BLUEPRINT,
    label: 'Engineering Blueprint',
    description: 'Monochromatic blue/white, grid-based, precise.',
    colors: ['#003366', '#ffffff', '#94a3b8'],
    mood: 'Calm, professional, analytical',
    icon: LayoutTemplate,
    allowedCategories: [ArtCategory.ARCHITECTURE],
  },
  {
    id: ArtStyle.TECHNICAL_SKETCH,
    label: 'Technical Sketch',
    description: 'Hand-drawn style lines on paper texture.',
    colors: ['#f5f5dc', '#2f4f4f', '#8b4513'],
    mood: 'Organic, creative, conceptual',
    icon: PenTool,
    allowedCategories: [ArtCategory.ARCHITECTURE],
  },
  {
    id: ArtStyle.ABSTRACT_FLOW,
    label: 'Abstract Data Flow',
    description: 'Clean geometric shapes and connecting lines.',
    colors: ['#ffffff', '#3b82f6', '#10b981', '#6366f1'],
    mood: 'Modern, clean, efficient',
    icon: Layers,
    allowedCategories: [ArtCategory.ARCHITECTURE],
  },

  // --- PIXEL ART STYLES ---
  {
    id: ArtStyle.RETRO_GAMING,
    label: '8-Bit Retro',
    description: 'Vibrant limited palette, blocky shapes.',
    colors: ['#1a1c2c', '#f4f4f4', '#ff004d', '#ffa300', '#29adff'],
    mood: 'Playful, nostalgic, bold',
    icon: Grid3X3,
    allowedCategories: [ArtCategory.PIXEL_ART],
  },
  {
    id: ArtStyle.ISOMETRIC_VOXEL,
    label: 'Isometric Voxel',
    description: '3D pixelated view with depth.',
    colors: ['#2d3436', '#dfe6e9', '#0984e3', '#00b894'],
    mood: 'Structured, dimensional, cute',
    icon: Box,
    allowedCategories: [ArtCategory.PIXEL_ART],
  },
  {
    id: ArtStyle.GLITCH_ART,
    label: 'Digital Glitch',
    description: 'Distorted pixels, chromatic aberration.',
    colors: ['#000000', '#ff0000', '#00ff00', '#0000ff'],
    mood: 'Chaotic, edgy, surreal',
    icon: Activity,
    allowedCategories: [ArtCategory.PIXEL_ART],
  },
];

export const DIMENSIONS = [
  { id: '1:1', label: 'Square Print', size: '24" x 24"', description: 'Ideal for gallery walls and Instagram' },
  { id: '3:4', label: 'Portrait Poster', size: '18" x 24"', description: 'Classic poster size, great for vertical spaces' },
  { id: '16:9', label: 'Landscape Wide', size: '32" x 18"', description: 'Perfect above monitors or sofas' },
];

export const COLOR_PALETTES = [
  { id: 'default', name: 'Style Default', colors: [] },
  { id: 'neon_nights', name: 'Neon Nights', colors: ['#09090b', '#d946ef', '#8b5cf6', '#0ea5e9'] },
  { id: 'dracula', name: 'Vampire Code', colors: ['#282a36', '#ff79c6', '#bd93f9', '#50fa7b'] },
  { id: 'monochrome', name: 'Mono Ink', colors: ['#000000', '#333333', '#888888', '#ffffff'] },
  { id: 'solarized', name: 'Solarized', colors: ['#002b36', '#839496', '#b58900', '#2aa198'] },
  { id: 'matrix', name: 'The Matrix', colors: ['#000000', '#003300', '#00ff00', '#ccffcc'] },
  { id: 'nord', name: 'Arctic Ice', colors: ['#2e3440', '#88c0d0', '#81a1c1', '#eceff4'] },
];

export const INITIAL_CONFIG = {
  category: ArtCategory.CODE_ART,
  style: ArtStyle.CYBERPUNK,
  content: `function createMasterpiece() {
  const art = new TechArt();
  art.style = 'Cyberpunk';
  art.emotion = 'Intense';
  return art.render();
}`,
  title: 'Untitled Project',
  aspectRatio: '1:1',
  parameters: {
    composition: 50,
    complexity: 50,
    contrast: 80,
    colorPalette: STYLES[0].colors,
    texture: 20,
    lighting: 60
  },
};