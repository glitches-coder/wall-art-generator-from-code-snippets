import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
}

const STEPS = ['Category', 'Input', 'Style', 'Preview'];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="w-full py-8">
      <div className="max-w-3xl mx-auto px-4 relative">
        {/* Connecting Line - Positioned to align with the center of the circles (h-10 = 40px, center = 20px/top-5) */}
        <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-800 -z-10" />
        <div 
            className="absolute top-5 left-0 h-0.5 bg-blue-600 transition-all duration-500 -z-10" 
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        
        <div className="flex justify-between items-start w-full">
            {STEPS.map((label, index) => {
            const stepNum = index + 1;
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;

            return (
                <div key={label} className="flex flex-col items-center gap-3">
                <div 
                    className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 bg-[#020617]
                    ${isActive 
                        ? 'border-blue-500 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-110' 
                        : isCompleted 
                        ? 'border-blue-600 text-blue-600 bg-blue-900/10' 
                        : 'border-slate-800 text-slate-700'}
                    `}
                >
                    {isCompleted ? '✓' : stepNum}
                </div>
                <span className={`text-xs font-mono uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-blue-400 font-bold' : 'text-slate-600'}`}>
                    {label}
                </span>
                </div>
            );
            })}
        </div>
      </div>
    </div>
  );
};