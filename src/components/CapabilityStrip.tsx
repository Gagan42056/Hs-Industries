import React from 'react';
import { Disc, Cpu, Wrench } from 'lucide-react';

export const CapabilityStrip: React.FC = () => {
  const capabilities = [
    { icon: Disc, label: 'INDUSTRIAL NUTS' },
    { icon: Cpu, label: 'MADE ON CNC' },
    { icon: Wrench, label: 'CUSTOM PARTS' },
  ];

  return (
    <div className="w-full border-y border-slate-200 bg-slate-100/90 backdrop-blur-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 md:gap-8 text-xs font-mono tracking-widest text-slate-700">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.label}>
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-brand-blue" />
                  <span className="font-bold text-slate-800 uppercase">{item.label}</span>
                </div>
                {index < capabilities.length - 1 && (
                  <div className="hidden sm:block h-4 w-px bg-slate-300" />
                )}
              </React.Fragment>
            );
          })}
          <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-600 font-sans ml-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>PROGRAMMED CNC MANUFACTURING</span>
          </div>
        </div>
      </div>
    </div>
  );
};
