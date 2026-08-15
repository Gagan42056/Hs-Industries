import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TechnicalImage } from './TechnicalImage';
import { CapabilityStrip } from './CapabilityStrip';

export const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-12 lg:mb-16">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              <span>CNC-PROGRAMMED MANUFACTURING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] font-sans">
              Industrial nuts. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-blue-600 to-indigo-700">
                Made to your need.
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed font-sans max-w-2xl">
              HS Industries makes industrial nuts, tools and custom metal parts on CNC machines from your drawing, sample or requirement.
            </p>

            {/* Direct Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => handleScroll(e, '#contact')}
                className="inline-flex items-center justify-center gap-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 transition-all transform active:scale-98"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#products"
                onClick={(e) => handleScroll(e, '#products')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 hover:border-brand-blue text-xs font-bold uppercase tracking-wider px-7 py-4 rounded transition-colors shadow-sm"
              >
                <span>See What We Make</span>
                <ChevronRight className="w-4 h-4 text-brand-blue" />
              </a>

              <a
                href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-mono font-bold text-emerald-700 hover:text-emerald-800 py-3 sm:py-0 px-3 border sm:border-0 border-emerald-500/30 rounded bg-emerald-50/80 sm:bg-transparent transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Directly</span>
              </a>
            </div>

            {/* Micro Specs */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-700 font-mono border-t border-slate-200">
              <div className="flex items-center gap-2 font-bold">
                <ShieldCheck className="w-4 h-4 text-brand-blue" />
                <span>Drawing & Sample Based</span>
              </div>
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                <span>Programmed CNC Production</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High Quality Crisp Dual Machine & Product Photos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Primary CNC Machine Photo Card */}
            <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-xl group">
              <TechnicalImage
                src="/images/manufacturing/cnc-lathe-machine.jpg"
                alt="CNC Lathe Turning Machine with Control Screen"
                label="CNC LATHE MACHINE"
                sublabel="PROGRAMMED PRODUCTION"
                containerClassName="aspect-[16/10] rounded"
              />
              <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-mono font-bold tracking-wider px-3 py-1.5 rounded border border-slate-700 shadow-md">
                CNC LATHE SETUP
              </div>
            </div>

            {/* Secondary Manual Lathe & Industrial Nuts Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-lg overflow-hidden border border-slate-200 shadow-md">
                <TechnicalImage
                  src="/images/manufacturing/manual-lathe-machine.jpg"
                  alt="Industrial Workshop Manual Lathe Machine"
                  label="MANUAL LATHE"
                  sublabel="WORKSHOP SETUP"
                  containerClassName="aspect-[4/3] rounded"
                />
                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-mono font-bold px-2 py-1 rounded border border-slate-200 shadow-xs">
                  WORKSHOP LATHE
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-slate-200 shadow-md">
                <TechnicalImage
                  src="/images/products/industrial-nuts.jpg"
                  alt="Industrial Hex Nuts Manufactured by HS Industries"
                  label="INDUSTRIAL NUTS"
                  sublabel="PRECISION TURNED"
                  containerClassName="aspect-[4/3] rounded"
                />
                <div className="absolute bottom-2 left-2 bg-brand-blue text-white text-[10px] font-mono font-bold px-2 py-1 rounded shadow-xs">
                  INDUSTRIAL NUTS
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Capability Strip directly below */}
      <CapabilityStrip />
    </section>
  );
};
