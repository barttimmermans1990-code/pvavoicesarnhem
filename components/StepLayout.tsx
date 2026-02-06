
import React from 'react';

interface StepLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  onNext: () => void;
  onPrev?: () => void;
  nextLabel?: string;
  isNextDisabled?: boolean;
}

export const StepLayout: React.FC<StepLayoutProps> = ({
  title,
  description,
  children,
  onNext,
  onPrev,
  nextLabel = "Volgende",
  isNextDisabled = false
}) => {
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-guido-blue mb-2">{title}</h2>
          <p className="text-slate-500 mb-8">{description}</p>
          
          <div className="space-y-6">
            {children}
          </div>
        </div>
        
        <div className="bg-slate-50 p-6 flex justify-between items-center border-t border-slate-100">
          {onPrev ? (
            <button
              onClick={onPrev}
              className="px-6 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-200 transition-colors"
            >
              Vorige
            </button>
          ) : (
            <div />
          )}
          
          <button
            onClick={onNext}
            disabled={isNextDisabled}
            className={`px-8 py-3 rounded-xl font-bold transition-all transform active:scale-95 ${
              isNextDisabled 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                : 'bg-guido-pink text-white hover:bg-guido-pink/90 shadow-lg shadow-guido-pink/20'
            }`}
          >
            {nextLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
