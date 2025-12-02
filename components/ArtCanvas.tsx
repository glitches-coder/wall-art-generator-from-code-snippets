import React, { useMemo } from 'react';
import { ArtConfig, ArtCategory, ArtStyle } from '../types';

interface ArtCanvasProps {
  config: ArtConfig;
  className?: string;
}

// Helper to generate deterministic pseudo-random numbers based on string
const pseudoRandom = (seed: string) => {
  let value = 0;
  for (let i = 0; i < seed.length; i++) {
    value = (value * 31 + seed.charCodeAt(i)) % 10000;
  }
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
};

export const ArtCanvas: React.FC<ArtCanvasProps> = ({ config, className }) => {
  const { style, category, content, parameters } = config;
  const colors = parameters.colorPalette;
  const rand = useMemo(() => pseudoRandom(content + style), [content, style]);

  // Dimensions
  const W = 800;
  const H = 600;

  // Render logic switch
  const renderContent = () => {
    // Background
    const bg = <rect width={W} height={H} fill={colors[0]} />;

    // 1. GITHUB HEATMAP / PIXEL ART LOGIC
    if (category === ArtCategory.GITHUB_STATS || category === ArtCategory.PIXEL_ART) {
      const gridSize = category === ArtCategory.PIXEL_ART ? 20 : 15;
      const cols = Math.floor(W / gridSize);
      const rows = Math.floor(H / gridSize);
      const cells = [];

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            // Perlin-noise simulation using simple sin waves for organic vs rigid feel
            const organicFactor = parameters.composition / 100;
            const noise = Math.sin(i * 0.1) * Math.cos(j * 0.1) * (1-organicFactor) + rand() * organicFactor;
            
            if (noise > (1 - parameters.complexity/100 * 0.8)) {
                const colorIdx = Math.floor(rand() * (colors.length - 1)) + 1;
                const opacity = style === ArtStyle.MINIMAL_BLUEPRINT ? 0.4 : 1;
                
                cells.push(
                    <rect 
                        key={`${i}-${j}`}
                        x={i * gridSize} 
                        y={j * gridSize} 
                        width={gridSize - 2} 
                        height={gridSize - 2} 
                        fill={colors[colorIdx]}
                        opacity={opacity}
                        rx={style === ArtStyle.RETRO_GAMING ? 0 : 2}
                    />
                );
            }
        }
      }
      return (
        <g>
            {bg}
            {cells}
            {/* Cyberpunk Glitch Overlay */}
            {(style === ArtStyle.CYBERPUNK || style === ArtStyle.GLITCH_ART) && (
                <rect x="0" y="0" width={W} height="20" fill={colors[2]} opacity="0.2">
                    <animate attributeName="y" from="0" to={H} dur="5s" repeatCount="indefinite" />
                </rect>
            )}
        </g>
      );
    }

    // 2. BLUEPRINT / ARCHITECTURE LOGIC
    if (category === ArtCategory.ARCHITECTURE || style === ArtStyle.MINIMAL_BLUEPRINT) {
        const lines = [];
        const numLines = 20 + (parameters.complexity / 2);
        
        // Grid
        const grid = (
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke={colors[1]} strokeWidth="0.5" opacity="0.2"/>
            </pattern>
        );

        for(let i=0; i<numLines; i++) {
            const x1 = rand() * W;
            const y1 = rand() * H;
            const x2 = style === ArtStyle.MINIMAL_BLUEPRINT ? x1 : rand() * W; // Orthogonal lines for blueprint
            const y2 = style === ArtStyle.MINIMAL_BLUEPRINT ? rand() * H : rand() * H;

            lines.push(
                <g key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors[1]} strokeWidth="1" opacity="0.6" />
                    <circle cx={x2} cy={y2} r="3" fill={colors[0]} stroke={colors[1]} strokeWidth="2" />
                    {rand() > 0.8 && (
                        <text x={x2 + 10} y={y2} fontFamily="monospace" fontSize="10" fill={colors[1]} opacity="0.8">
                            COMP-{Math.floor(rand()*100)}
                        </text>
                    )}
                </g>
            );
        }

        return (
            <g>
                <defs>{grid}</defs>
                {bg}
                <rect width={W} height={H} fill="url(#grid)" />
                {lines}
                <rect x="20" y={H-60} width="200" height="40" stroke={colors[1]} fill="none" />
                <text x="30" y={H-35} fill={colors[1]} fontFamily="monospace" fontSize="12">SYSTEM: ARCH_V1</text>
            </g>
        )
    }

    // 3. CODE ART DEFAULT
    const linesOfCode = content.split('\n');
    const visualLines = [];
    let y = 40;
    
    // Abstract representation of code
    linesOfCode.forEach((line, idx) => {
        if (y > H - 40) return;
        const indent = line.search(/\S|$/) * 10;
        const width = Math.min((line.length * 8), W - indent - 40);
        
        if (width > 0) {
            // Highlighting simulation
            const isKeyword = line.includes('function') || line.includes('const') || line.includes('import');
            const color = isKeyword ? colors[2] : (line.includes('return') ? colors[3] : colors[1]);
            
            if (style === ArtStyle.CYBERPUNK || style === ArtStyle.SYNTHWAVE) {
                // Glowing text lines
                visualLines.push(
                   <rect key={idx} x={40 + indent} y={y} width={width} height="12" fill={color} opacity="0.8" rx="2">
                       <animate attributeName="opacity" values="0.8;0.4;0.8" dur={`${2 + rand()}s`} repeatCount="indefinite" />
                   </rect>
                );
            } else {
                 visualLines.push(
                   <rect key={idx} x={40 + indent} y={y} width={width} height="6" fill={color} rx="3" />
                );
            }
        }
        y += 20;
    });

    return (
        <g>
            {bg}
            {visualLines}
            {/* Overlay Gradient for Mood */}
            <rect width={W} height={H} fill="url(#overlayGradient)" style={{mixBlendMode: 'overlay'}} pointerEvents="none" />
            <defs>
                <linearGradient id="overlayGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={colors[0]} stopOpacity="0.5" />
                    <stop offset="100%" stopColor={colors[1]} stopOpacity="0.1" />
                </linearGradient>
            </defs>
        </g>
    );
  };

  return (
    <div className={`relative shadow-2xl overflow-hidden rounded-lg ${className}`}>
        {/* The SVGs are responsive via viewBox */}
      <svg 
        viewBox={`0 0 ${W} ${H}`} 
        className="w-full h-auto bg-black"
        preserveAspectRatio="xMidYMid meet"
      >
        {renderContent()}
      </svg>
      
      {/* Watermark / Signature */}
      <div className="absolute bottom-4 right-4 text-[10px] font-mono opacity-50 text-white tracking-widest">
        GENERATED // TECH_ART
      </div>
    </div>
  );
};