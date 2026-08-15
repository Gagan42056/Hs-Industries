import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { PROCESS_DATA } from '../data/process';
import { TechnicalImage } from './TechnicalImage';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 lg:py-28 bg-slate-50 text-slate-900 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
            <span className="w-1.5 h-1.5 bg-brand-blue" />
            <span>HOW WE WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-sans">
            From your idea to a <br />
            <span className="text-brand-blue">finished part.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
            "Our process is easy to understand. Share the requirement, drawing or sample. We review it, write the CNC program, produce the parts on our CNC machines and check the finished work."
          </p>
        </div>

        {/* Timeline Component */}
        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative mb-16">
          {/* Horizontal Connecting Line */}
          <div className="absolute top-12 left-0 right-0 h-0.5 bg-slate-200 z-0" />
          
          <div className="grid grid-cols-4 gap-6 relative z-10">
            {PROCESS_DATA.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="space-y-4"
              >
                <div className="w-24 h-24 rounded-lg bg-white border-2 border-brand-blue flex flex-col items-center justify-center p-2 shadow-md group hover:bg-brand-blue hover:text-white transition-all">
                  <span className="text-2xl font-black font-mono text-brand-blue group-hover:text-white transition-colors">
                    {item.step}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-blue-100 font-bold uppercase transition-colors">
                    {item.subtitle}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 font-sans tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    "{item.description}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden relative mb-16 space-y-8 pl-4 border-l-2 border-slate-300">
          {PROCESS_DATA.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-6 space-y-2"
            >
              {/* Step indicator dot */}
              <div className="absolute -left-[31px] top-1.5 w-5 h-5 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center text-[10px] font-mono text-brand-blue font-bold">
                {item.step}
              </div>
              
              <div className="text-xs font-mono font-bold text-brand-blue uppercase">
                {item.step} — {item.subtitle}
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-sans">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                "{item.description}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Process Manufacturing Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-lg">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono text-brand-blue font-bold uppercase">
              CNC & WORKSHOP LATHE MANUFACTURING
            </span>
            <h3 className="text-2xl font-bold text-slate-900 font-sans">
              Programmed CNC lathe manufacturing
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Whether you have a fully detailed CAD drawing, an engineering rough sketch, or a physical metal sample, we convert your exact specifications into a reliable CNC production run.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send your drawing on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <TechnicalImage
                src="/images/manufacturing/cnc-lathe-machine.jpg"
                alt="CNC Lathe Machine with Control Screen"
                label="CNC LATHE MACHINE"
                sublabel="PROGRAMMED CNC"
                containerClassName="aspect-[4/3] rounded"
              />
              <div className="absolute bottom-2 left-2 bg-slate-900/90 text-white text-[10px] font-mono font-bold px-2 py-1 rounded shadow-xs">
                CNC PROGRAMMED
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <TechnicalImage
                src="/images/manufacturing/manual-lathe-machine.jpg"
                alt="Industrial Workshop Lathe Machine"
                label="MANUAL LATHE"
                sublabel="WORKSHOP LATHE"
                containerClassName="aspect-[4/3] rounded"
              />
              <div className="absolute bottom-2 left-2 bg-slate-900/90 text-white text-[10px] font-mono font-bold px-2 py-1 rounded shadow-xs">
                WORKSHOP LATHE
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
