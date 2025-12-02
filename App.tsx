import React, { useState } from 'react';
import { ArtConfig } from './types';
import { INITIAL_CONFIG } from './constants';
import { StepIndicator } from './components/StepIndicator';
import { CategoryStep } from './components/CategoryStep';
import { InputStep } from './components/InputStep';
import { StyleStep } from './components/StyleStep';
import { PreviewStep } from './components/PreviewStep';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<ArtConfig>(INITIAL_CONFIG);

  const updateConfig = (updates: Partial<ArtConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));
  
  const resetApp = () => {
    setConfig(INITIAL_CONFIG);
    setStep(1);
  };

  const renderStep = () => {
    const props = {
      currentConfig: config,
      updateConfig,
      onNext: nextStep,
      onBack: prevStep,
      onReset: resetApp
    };

    switch (step) {
      case 1: return <CategoryStep {...props} />;
      case 2: return <InputStep {...props} />;
      case 3: return <StyleStep {...props} />;
      case 4: return <PreviewStep {...props} />;
      default: return <CategoryStep {...props} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 selection:bg-blue-500/30 overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[128px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[128px]"></div>
      </div>

      {/* Header */}
      <header className="border-b border-white/5 bg-[#020617]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={resetApp}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
              <Sparkles size={20} />
            </div>
            <div>
                <h1 className="font-bold text-xl tracking-tight leading-none">Tech<span className="text-blue-500">Art</span> Generator</h1>
                <span className="text-[10px] text-slate-500 tracking-widest uppercase">AI Wall Art Engine</span>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-500 hidden sm:block border border-white/5 px-3 py-1 rounded-full bg-white/5">
            v1.2.0 // GLASS_UI
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-6 mb-12 relative z-10">
        <StepIndicator currentStep={step} />
        
        <div className="flex-1 mt-6">
          {renderStep()}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-8 mt-auto relative z-10 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">Designed for Developers & Engineers. Generates 300 DPI Print-Ready Assets.</p>
          <div className="mt-2 text-xs text-slate-700 font-mono">
              POWERED BY GEMINI 2.5 FLASH
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;