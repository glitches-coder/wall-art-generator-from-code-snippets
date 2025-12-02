import React from 'react';
import { CATEGORIES } from '../constants';
import { StepProps, ArtCategory } from '../types';

export const CategoryStep: React.FC<StepProps> = ({ currentConfig, updateConfig, onNext }) => {
  const handleSelect = (id: ArtCategory) => {
    // Reset the AI generated image when category changes so preview regenerates
    updateConfig({ 
      category: id,
      aiGeneratedImage: undefined
    });
    // Auto advance after short delay for better UX
    setTimeout(onNext, 200);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Select Your Medium</h2>
        <p className="text-slate-400">Choose the type of technical artifact you want to visualize.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleSelect(cat.id)}
            className={`
              group relative p-8 rounded-2xl border transition-all duration-300 text-left hover:scale-[1.02] overflow-hidden
              ${currentConfig.category === cat.id 
                ? 'bg-blue-900/20 border-blue-500/50 ring-1 ring-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.15)]' 
                : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10 backdrop-blur-sm'}
            `}
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 opacity-0 group-hover:opacity-10 transition-opacity"></div>

            <div className="flex items-start justify-between mb-6 relative z-10">
              <div className={`p-4 rounded-xl transition-colors ${currentConfig.category === cat.id ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'}`}>
                <cat.icon size={32} />
              </div>
              {currentConfig.category === cat.id && (
                <span className="text-[10px] font-bold tracking-widest text-blue-300 bg-blue-500/10 px-2 py-1 rounded-full border border-blue-500/20">SELECTED</span>
              )}
            </div>
            <h3 className="text-xl font-bold text-white mb-2 relative z-10">{cat.label}</h3>
            <p className="text-sm text-slate-400 leading-relaxed relative z-10">{cat.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};