import React, { useState, useEffect } from 'react';
import { StepProps } from '../types';
import { generateArtImage } from '../ai';
import { Download, RefreshCw, ZoomIn, ShoppingCart, Wand2, RotateCcw, Check, PenLine, Armchair, Monitor } from 'lucide-react';
import { DIMENSIONS } from '../constants';

export const PreviewStep: React.FC<StepProps> = ({ currentConfig, updateConfig, onBack, onReset }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [mockupMode, setMockupMode] = useState<'NONE' | 'WALL' | 'DESK'>('NONE');
  const [modificationPrompt, setModificationPrompt] = useState('');

  // Trigger AI generation on mount if not already present
  useEffect(() => {
    if (!currentConfig.aiGeneratedImage && !isGenerating) {
      handleGenerateAI();
    }
  }, []);

  const handleGenerateAI = async (customPrompt?: string) => {
    setIsGenerating(true);
    setDownloaded(false);
    
    try {
      const image = await generateArtImage(currentConfig, customPrompt);
      if (image) {
        updateConfig({ aiGeneratedImage: image });
        if(customPrompt) setModificationPrompt('');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = () => {
    handleGenerateAI();
  };

  const handleUpdateArt = () => {
    if (modificationPrompt.trim().length > 0) {
        handleGenerateAI(modificationPrompt);
    }
  };

  const handleDownload = () => {
      if (currentConfig.aiGeneratedImage) {
          const link = document.createElement('a');
          link.href = currentConfig.aiGeneratedImage;
          link.download = `tech-art-${currentConfig.title.replace(/\s+/g, '-').toLowerCase()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setDownloaded(true);
          setTimeout(() => setDownloaded(false), 3000);
      }
  };

  const getDimensionLabel = () => {
      return DIMENSIONS.find(d => d.id === currentConfig.aspectRatio)?.label || 'Square Print';
  };

  const getAspectRatioClass = () => {
      switch(currentConfig.aspectRatio) {
          case '3:4': return 'aspect-[3/4] max-w-sm';
          case '16:9': return 'aspect-video max-w-3xl';
          default: return 'aspect-square max-w-md';
      }
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-8 animate-in fade-in duration-700 pb-10">
        
      {/* Sidebar Controls */}
      <div className="w-full lg:w-1/4 space-y-6 order-2 lg:order-1">
        
        {/* Mockup Toggles */}
        <div className="bg-white/5 p-1.5 rounded-xl border border-white/10 flex backdrop-blur-md shadow-lg">
            <button 
                onClick={() => setMockupMode('NONE')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${mockupMode === 'NONE' ? 'bg-white/10 text-white shadow border border-white/5' : 'text-slate-400 hover:text-slate-200'}`}
                title="Standard View"
            >
                <ZoomIn size={14} /> Art Only
            </button>
            <button 
                onClick={() => setMockupMode('WALL')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${mockupMode === 'WALL' ? 'bg-white/10 text-white shadow border border-white/5' : 'text-slate-400 hover:text-slate-200'}`}
                title="Room View"
            >
                <Armchair size={14} /> Room
            </button>
            <button 
                onClick={() => setMockupMode('DESK')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${mockupMode === 'DESK' ? 'bg-white/10 text-white shadow border border-white/5' : 'text-slate-400 hover:text-slate-200'}`}
                title="Desk Setup"
            >
                <Monitor size={14} /> Desk
            </button>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">Output Options</h3>
            <div className="space-y-3">
                <button 
                    onClick={handleDownload}
                    disabled={isGenerating || !currentConfig.aiGeneratedImage}
                    className="w-full flex items-center justify-between px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10"
                >
                    <span className="flex items-center gap-2">
                        {downloaded ? <Check size={18} /> : <Download size={18} />} 
                        {downloaded ? 'Saved!' : 'Download PNG'}
                    </span>
                    <span className="text-[10px] bg-blue-800/50 px-2 py-0.5 rounded border border-blue-400/20">HQ</span>
                </button>
            </div>
            <div className="mt-3 text-center">
                 <span className="text-xs text-slate-500">{getDimensionLabel()} • 300 DPI</span>
            </div>
        </div>

        <div className="space-y-3 pt-4">
             <button onClick={onBack} className="w-full py-2.5 text-slate-500 hover:text-slate-300 transition-colors flex items-center justify-center gap-2 text-sm border border-transparent hover:border-white/5 rounded-lg">
                Back to Editing
            </button>
            <button onClick={onReset} className="w-full py-2.5 text-red-400 hover:text-red-300 transition-colors flex items-center justify-center gap-2 text-sm border border-transparent hover:border-red-500/10 hover:bg-red-500/5 rounded-lg">
                <RotateCcw size={14} /> Start Over
            </button>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 order-1 lg:order-2 flex flex-col min-h-[600px]">
        <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold text-white font-mono tracking-tight">
                  {currentConfig.title || 'Artifact_v1.0'}
              </h2>
              <div className="text-xs text-slate-400 mt-1 max-w-md">
                 Generated {currentConfig.style.replace(/_/g, ' ')} style art based on {currentConfig.category.replace(/_/g, ' ').toLowerCase()}.
              </div>
            </div>
            
            <div className="flex gap-2">
                <button 
                    onClick={handleRegenerate}
                    disabled={isGenerating}
                    className="p-2.5 bg-white/5 border border-white/10 text-slate-300 rounded-lg hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Regenerate Variation"
                >
                    <RefreshCw size={20} className={isGenerating ? "animate-spin" : ""} />
                </button>
                <button 
                    onClick={() => setZoom(!zoom)}
                    className={`p-2.5 rounded-lg border transition-colors ${zoom ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
                    title="Toggle Zoom"
                >
                    <ZoomIn size={20} />
                </button>
            </div>
        </div>

        {/* Canvas/Mockup Container */}
        <div className={`
            relative flex-1 bg-slate-950 border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden transition-all duration-500 shadow-2xl
            ${zoom ? 'scale-100' : ''}
            ${mockupMode === 'NONE' ? 'p-8' : 'p-0'}
        `}>
            {/* --- MOCKUP: WALL SCENE (IMAGE) --- */}
            {mockupMode === 'WALL' && (
                 <div className="absolute inset-0">
                     <img 
                        src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2070&auto=format&fit=crop" 
                        alt="Room Interior" 
                        className="w-full h-full object-cover opacity-80"
                     />
                     <div className="absolute inset-0 bg-black/20"></div>
                 </div>
            )}

            {/* --- MOCKUP: DESK SCENE --- */}
            {mockupMode === 'DESK' && (
                 <div className="absolute inset-0 bg-[#1e293b] pointer-events-none">
                     {/* Back Wall */}
                     <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800"></div>
                     
                     {/* Desk Surface */}
                     <div className="absolute bottom-0 w-full h-48 bg-[#0f172a] border-t-4 border-slate-700"></div>
                     
                     {/* Monitor (CSS Art) */}
                     <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px]">
                         <div className="w-full h-full bg-black rounded-lg border-8 border-slate-800 relative shadow-2xl">
                             <div className="w-full h-full bg-slate-900/50 backdrop-blur overflow-hidden flex items-center justify-center">
                                 <span className="text-xs font-mono text-slate-600">TERMINAL_ACTIVE</span>
                             </div>
                         </div>
                         {/* Stand */}
                         <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-4 h-16 bg-slate-600"></div>
                         <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-600 rounded-full"></div>
                     </div>
                 </div>
            )}

            {/* --- STANDARD GRID BG --- */}
            {mockupMode === 'NONE' && (
                <div className="absolute inset-0 opacity-20 pointer-events-none" 
                 style={{backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
            )}
            
            {/* The Image Container */}
            <div className={`
                transition-all duration-700 relative flex items-center justify-center z-10
                ${zoom ? 'w-[150%] cursor-move z-50' : `w-full ${getAspectRatioClass()}`}
                ${mockupMode === 'WALL' && !zoom ? 'w-[320px] shadow-[10px_20px_40px_rgba(0,0,0,0.5)] transform -translate-y-16 scale-100' : ''}
                ${mockupMode === 'DESK' && !zoom ? 'shadow-[0_0_50px_rgba(59,130,246,0.3)] transform -translate-y-8 scale-50 opacity-90' : ''}
                ${mockupMode === 'NONE' && !zoom ? 'shadow-2xl' : ''}
            `}>
                {/* Image */}
                {!isGenerating && currentConfig.aiGeneratedImage && (
                    <img 
                      src={currentConfig.aiGeneratedImage} 
                      alt="AI Generated Art" 
                      className={`w-full h-full object-cover shadow-2xl ${mockupMode === 'WALL' ? 'border-[12px] border-white' : ''}`}
                    />
                )}

                {/* Loading State Overlay */}
                {isGenerating && (
                    <div className="absolute inset-0 z-20 bg-slate-950 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300 w-full h-full">
                        <div className="w-20 h-20 mb-6 relative">
                            <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                            <Wand2 className="absolute inset-0 m-auto text-blue-500 animate-pulse" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Generating Artwork...</h3>
                        <p className="text-slate-400 font-mono text-xs max-w-xs uppercase tracking-wide">
                            Resolving {getDimensionLabel()} in {currentConfig.style.replace(/_/g, ' ')}
                        </p>
                    </div>
                )}

                {/* Empty State */}
                {!isGenerating && !currentConfig.aiGeneratedImage && (
                     <div className="flex flex-col items-center gap-4 text-slate-500 p-10 text-center border-2 border-dashed border-slate-800 bg-slate-900/50 w-full h-full justify-center">
                        <Wand2 className="opacity-50" size={48} />
                        <p className="font-mono text-sm">INITIALIZING ART ENGINE...</p>
                    </div>
                )}
            </div>
        </div>
        
        {/* Modify Art Section */}
        <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md shadow-lg">
             <div className="flex flex-col md:flex-row gap-4">
                 <div className="flex-1">
                     <label className="text-[10px] font-bold text-blue-400 uppercase mb-2 block flex items-center gap-2 tracking-widest">
                         <PenLine size={12} /> Refine & Modify Prompt
                     </label>
                     <div className="relative">
                         <textarea 
                             className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-sm text-slate-200 focus:ring-1 focus:ring-blue-500 focus:border-blue-500/50 outline-none resize-none pr-24 transition-all"
                             rows={2}
                             placeholder="E.g., Make it darker, add more neon blue, simplify the shapes..."
                             maxLength={300}
                             value={modificationPrompt}
                             onChange={(e) => setModificationPrompt(e.target.value)}
                             disabled={isGenerating}
                         />
                         <div className="absolute bottom-2 right-2 text-[10px] text-slate-600 font-mono">
                             {modificationPrompt.length}/300
                         </div>
                     </div>
                 </div>
                 <button 
                     onClick={handleUpdateArt}
                     disabled={isGenerating || modificationPrompt.length === 0}
                     className="self-end md:self-stretch px-6 bg-slate-800 hover:bg-blue-600 text-white rounded-xl font-medium text-sm transition-all border border-white/10 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                     Update Art
                 </button>
             </div>
        </div>
      </div>
    </div>
  );
};