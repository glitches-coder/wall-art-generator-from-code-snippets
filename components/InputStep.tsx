import React from 'react';
import { StepProps, ArtCategory } from '../types';
import { Code, GitCommit, FileCode, Upload, User } from 'lucide-react';

export const InputStep: React.FC<StepProps> = ({ currentConfig, updateConfig, onNext, onBack }) => {
  
  const renderInput = () => {
    switch (currentConfig.category) {
      case ArtCategory.CODE_ART:
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-slate-300">Paste Source Code</label>
              <span className="text-xs text-slate-500 bg-slate-900/50 px-2 py-1 rounded">JS • TS • Py • Rust • Go</span>
            </div>
            <textarea
              className="w-full h-64 bg-slate-950/50 border border-white/10 rounded-xl p-4 font-mono text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none resize-none transition-all"
              placeholder="// Paste your code here..."
              value={currentConfig.content}
              onChange={(e) => updateConfig({ content: e.target.value })}
            />
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <button className="flex items-center gap-2 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5">
                <Upload size={16} /> Upload File
              </button>
            </div>
          </div>
        );
      case ArtCategory.GITHUB_STATS:
        return (
          <div className="space-y-6">
             <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">GitHub Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={18} className="text-slate-500" />
                </div>
                <input
                  type="text"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-11 pr-4 py-3 font-mono text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all"
                  placeholder="octocat"
                  value={currentConfig.content}
                  onChange={(e) => updateConfig({ content: e.target.value })}
                />
              </div>
              <p className="text-xs text-slate-500 pl-1">We'll fetch your contribution graph and top languages.</p>
            </div>
          </div>
        );
      default:
        return (
           <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300">Prompt / Description</label>
            <textarea
              className="w-full h-40 bg-slate-950/50 border border-white/10 rounded-xl p-4 font-sans text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none resize-none transition-all"
              placeholder={currentConfig.category === ArtCategory.PIXEL_ART ? "A cyberpunk city in rain..." : "Microservice architecture for an e-commerce platform..."}
              value={currentConfig.content}
              onChange={(e) => updateConfig({ content: e.target.value })}
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">
        <div className="mb-8 flex items-center gap-4 border-b border-white/5 pb-6">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl text-white shadow-lg">
            {currentConfig.category === ArtCategory.CODE_ART ? <Code size={24} /> : 
             currentConfig.category === ArtCategory.GITHUB_STATS ? <GitCommit size={24} /> : <FileCode size={24} />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Input Source Material</h2>
            <p className="text-sm text-slate-400">Provide the data to drive the visualization.</p>
          </div>
        </div>

        {renderInput()}

        <div className="mt-8 flex justify-between pt-6 border-t border-white/5">
          <button onClick={onBack} className="px-6 py-2 text-slate-400 hover:text-white font-medium transition-colors">
            Back
          </button>
          <button 
            onClick={onNext}
            className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl shadow-lg shadow-blue-900/20 transition-all transform hover:translate-y-[-1px] border border-white/10"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};