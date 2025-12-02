import React from 'react';
import { STYLES, DIMENSIONS, COLOR_PALETTES } from '../constants';
import { StepProps, ArtStyle } from '../types';
import { Ratio, Palette } from 'lucide-react';

export const StyleStep: React.FC<StepProps> = ({ currentConfig, updateConfig, onNext, onBack }) => {
  // Filter styles based on selected category
  const availableStyles = STYLES.filter(s => s.allowedCategories.includes(currentConfig.category));

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Define the Aesthetic</h2>
        <p className="text-slate-400">Select a visual style and fine-tune the emotional parameters.</p>
      </div>

      {/* Style Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {availableStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => updateConfig({ style: style.id, parameters: { ...currentConfig.parameters, colorPalette: style.colors } })}
            className={`
              relative overflow-hidden rounded-xl border text-left transition-all duration-300 group
              ${currentConfig.style === style.id 
                ? 'border-blue-500/80 shadow-[0_0_20px_rgba(59,130,246,0.3)] ring-1 ring-blue-500/50 scale-105 z-10' 
                : 'border-white/10 hover:border-white/30 opacity-80 hover:opacity-100'}
            `}
          >
            {/* Visual Preview Background */}
            <div className="h-36 w-full bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-50 transition-opacity group-hover:opacity-70" 
                     style={{
                        backgroundColor: style.colors[0],
                        backgroundImage: `linear-gradient(45deg, ${style.colors[1]}30 25%, transparent 25%, transparent 50%, ${style.colors[1]}30 50%, ${style.colors[1]}30 75%, transparent 75%, transparent)`
                     }}
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                    <style.icon className={`w-12 h-12 ${currentConfig.style === style.id ? 'text-white drop-shadow-lg' : 'text-slate-300'}`} />
                </div>
            </div>

            <div className="p-4 bg-white/5 backdrop-blur-md h-full border-t border-white/5">
              <h3 className="font-bold text-white text-lg">{style.label}</h3>
              <p className="text-xs text-slate-400 mt-1 mb-3 min-h-[2.5rem] leading-relaxed">{style.description}</p>
              
              <div className="flex gap-1 mb-2">
                {style.colors.map(c => (
                  <div key={c} className="w-4 h-4 rounded-full border border-white/10 shadow-sm" style={{ backgroundColor: c }} />
                ))}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 pt-2 border-t border-white/5">
                {style.mood}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Dimensions & Palette */}
        <div className="space-y-6">
            
             {/* Dimension Selector */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-xl">
                <h4 className="text-sm font-semibold text-slate-200 mb-6 flex items-center gap-2">
                    <Ratio size={16} className="text-blue-400" />
                    <span>Format & Dimensions</span>
                </h4>
                
                <div className="space-y-3">
                    {DIMENSIONS.map((dim) => (
                        <button
                            key={dim.id}
                            onClick={() => updateConfig({ aspectRatio: dim.id })}
                            className={`
                                w-full flex items-center justify-between p-3 rounded-lg border transition-all
                                ${currentConfig.aspectRatio === dim.id 
                                    ? 'bg-blue-500/20 border-blue-500/50 text-white shadow-inner' 
                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'}
                            `}
                        >
                            <div className="text-left">
                                <div className="font-bold text-sm">{dim.label}</div>
                                <div className="text-xs opacity-60">{dim.size}</div>
                            </div>
                            <div className="text-[10px] opacity-50 border border-white/20 px-2 py-0.5 rounded">
                                {dim.id}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Color Palette Selector */}
             <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-xl">
                <h4 className="text-sm font-semibold text-slate-200 mb-6 flex items-center gap-2">
                    <Palette size={16} className="text-purple-400" />
                    <span>Color Palette Override</span>
                </h4>
                
                <div className="grid grid-cols-2 gap-3">
                    {COLOR_PALETTES.map((palette) => (
                        <button
                            key={palette.id}
                            onClick={() => {
                                // If default, reset to style colors, else use palette colors
                                const colors = palette.id === 'default' 
                                    ? STYLES.find(s => s.id === currentConfig.style)?.colors || []
                                    : palette.colors;
                                updateConfig({ parameters: { ...currentConfig.parameters, colorPalette: colors } });
                            }}
                             className={`
                                flex items-center gap-2 p-2 rounded-lg border transition-all
                                ${JSON.stringify(currentConfig.parameters.colorPalette) === JSON.stringify(palette.colors) && palette.id !== 'default'
                                    ? 'bg-purple-500/20 border-purple-500/50' 
                                    : 'bg-white/5 border-white/5 hover:bg-white/10'}
                            `}
                        >
                            <div className="flex -space-x-1">
                                {palette.colors.length > 0 ? palette.colors.map(c => (
                                    <div key={c} className="w-3 h-3 rounded-full ring-1 ring-slate-900" style={{backgroundColor: c}} />
                                )) : <div className="w-3 h-3 rounded-full bg-slate-500" />}
                            </div>
                            <span className="text-xs text-slate-300 font-medium truncate">{palette.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Right Column: Hyper-tuning Parameters */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-xl h-fit">
            <h4 className="text-sm font-semibold text-slate-200 mb-6 flex items-center justify-between">
                <span>Hyper-Tuning Parameters</span>
                <span className="text-[10px] bg-white/10 border border-white/10 text-slate-300 px-2 py-0.5 rounded-full tracking-wider">ART THEORY</span>
            </h4>
            
            <div className="grid grid-cols-1 gap-y-8">
                <ParameterSlider 
                    label="Composition" 
                    left="Symmetric" 
                    right="Asymmetric" 
                    value={currentConfig.parameters.composition}
                    onChange={(v) => updateConfig({ parameters: { ...currentConfig.parameters, composition: v } })}
                />
                <ParameterSlider 
                    label="Complexity" 
                    left="Minimal" 
                    right="Intricate" 
                    value={currentConfig.parameters.complexity}
                    onChange={(v) => updateConfig({ parameters: { ...currentConfig.parameters, complexity: v } })}
                />
                <ParameterSlider 
                    label="Contrast" 
                    left="Low/Soft" 
                    right="High/Hard" 
                    value={currentConfig.parameters.contrast} 
                    onChange={(v) => updateConfig({ parameters: { ...currentConfig.parameters, contrast: v, lighting: v } })}
                />
                <ParameterSlider 
                    label="Texture" 
                    left="Smooth" 
                    right="Rough" 
                    value={currentConfig.parameters.texture}
                    onChange={(v) => updateConfig({ parameters: { ...currentConfig.parameters, texture: v } })}
                />
            </div>
        </div>
      </div>

      <div className="mt-12 flex justify-between max-w-2xl mx-auto">
        <button onClick={onBack} className="px-6 py-2 text-slate-400 hover:text-white font-medium transition-colors">
          Back
        </button>
        <button 
          onClick={onNext}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium rounded-xl shadow-lg shadow-blue-900/20 transition-all transform hover:translate-y-[-2px] border border-white/10"
        >
          Generate Artwork
        </button>
      </div>
    </div>
  );
};

const ParameterSlider = ({ label, left, right, value, onChange }: { label: string, left: string, right: string, value: number, onChange: (v: number) => void }) => (
    <div>
        <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-slate-200">{label}</span>
            <span className="text-xs font-mono text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">{value}%</span>
        </div>
        <div className="relative h-2 bg-slate-900/50 rounded-full">
            <div 
                className="absolute top-0 left-0 h-full bg-blue-500 rounded-full opacity-50"
                style={{ width: `${value}%` }}
            />
            <input 
                type="range" 
                min="0" max="100" 
                value={value}
                onChange={(e) => onChange(parseInt(e.target.value))}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all"
                style={{ left: `calc(${value}% - 8px)` }}
            />
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono uppercase tracking-wide">
            <span>{left}</span>
            <span>{right}</span>
        </div>
    </div>
);