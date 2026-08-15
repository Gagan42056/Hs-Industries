import React, { useState } from 'react';
import { Settings, CheckCircle2 } from 'lucide-react';

interface TechnicalImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  label?: string;
  sublabel?: string;
  onClick?: () => void;
}

export const TechnicalImage: React.FC<TechnicalImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  label = 'MACHINED COMPONENT',
  sublabel = 'HS INDUSTRIES PRECISION SPEC',
  onClick
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden bg-slate-100 group ${containerClassName}`}
      onClick={onClick}
    >
      {/* Background Subtle Grid pattern (Only shown when image is missing) */}
      {hasError && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:24px_24px] opacity-60 pointer-events-none" />
      )}

      {/* Render Image */}
      {!hasError && (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          onLoad={() => setIsLoaded(true)}
          className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          loading="lazy"
        />
      )}

      {/* Fallback Technical View (Renders when image is missing or loading) */}
      {(hasError || !isLoaded) && (
        <div className={`inset-0 flex flex-col justify-between p-6 text-slate-700 font-mono transition-opacity duration-300 ${
          hasError 
            ? 'relative min-h-[260px] bg-gradient-to-br from-slate-50 via-white to-slate-100 border border-slate-200' 
            : 'absolute inset-0 bg-slate-100 flex items-center justify-center'
        }`}>
          {hasError ? (
            <>
              {/* Top Tech Header */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs tracking-wider">
                <div className="flex items-center gap-2 text-brand-blue font-semibold">
                  <Settings className="w-3.5 h-3.5 animate-spin-slow text-brand-blue" />
                  <span>HS-IND // SPECIFICATION</span>
                </div>
                <span className="text-slate-400 uppercase text-[10px]">CNC-MACHINED</span>
              </div>

              {/* Center Graphic Details */}
              <div className="my-4 text-center space-y-2 relative z-10">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-brand-blue/10 border border-brand-blue/30 text-brand-blue mb-1">
                  <span className="font-bold text-base">HS</span>
                </div>
                <h4 className="text-sm font-semibold tracking-wider text-slate-800 uppercase font-sans">
                  {label}
                </h4>
                <p className="text-xs text-slate-500 font-sans max-w-xs mx-auto leading-relaxed">
                  {alt}
                </p>
                <div className="inline-block mt-2 px-3 py-1.5 text-[11px] bg-white text-slate-700 border border-slate-300 rounded shadow-sm">
                  Asset path: <span className="text-brand-blue font-mono font-bold">{src}</span>
                </div>
              </div>

              {/* Bottom Spec Footer */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-200 pt-3">
                <span>TOLERANCE: DRAWING-MATCHED</span>
                <div className="flex items-center gap-1 text-slate-600">
                  <CheckCircle2 className="w-3 h-3 text-brand-blue" />
                  <span>{sublabel}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <Settings className="w-4 h-4 animate-spin text-brand-blue" />
              <span>Loading image...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
