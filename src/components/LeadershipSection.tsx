import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, ShieldCheck, Cpu, Sliders } from 'lucide-react';
import { TechnicalImage } from './TechnicalImage';

export const LeadershipSection: React.FC = () => {
  const qualityPillars = [
    {
      icon: ShieldCheck,
      title: 'Drawing & Sample Accuracy',
      description: 'Manufactured strictly to your supplied drawing, physical metal sample, or custom dimensions.'
    },
    {
      icon: Cpu,
      title: 'Programmed CNC Precision',
      description: 'High-precision lathe turning with accurate thread pitch and dimensional tolerances.'
    },
    {
      icon: Sliders,
      title: 'Direct Manufacturing Dialogue',
      description: 'Speak directly with Davinder Singh to discuss part specifications, job planning, and delivery.'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 text-slate-900 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Davinder Singh Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:order-2"
          >
            <div className="relative group max-w-md mx-auto lg:max-w-none">
              <div className="absolute -inset-2 rounded-xl bg-gradient-to-tr from-brand-blue/30 via-slate-200 to-transparent opacity-80" />
              
              <div className="relative bg-white rounded-xl p-2.5 border border-slate-200 shadow-xl overflow-hidden">
                <TechnicalImage
                  src="/images/founder/davinder-singh.jpg"
                  alt="Davinder Singh - Manufacturing Lead at HS Industries"
                  label="DAVINDER SINGH"
                  sublabel="MANUFACTURING LEAD"
                  containerClassName="aspect-[4/5] rounded-lg border border-slate-200"
                  className="object-cover object-center"
                />

                {/* Overlapping Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md text-slate-900 p-4 rounded-lg border border-slate-200 shadow-lg flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold font-sans text-sm tracking-wide text-slate-900 uppercase">
                      DAVINDER SINGH
                    </h4>
                    <p className="text-[11px] font-mono text-brand-blue font-bold tracking-wider uppercase">
                      MANUFACTURING & QUALITY LEAD
                    </p>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* Minimal Line Decoration */}
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-brand-blue" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-brand-blue" />
            </div>
          </motion.div>

          {/* Davinder Singh Details Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 lg:order-1 space-y-6"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
              <span className="w-1.5 h-1.5 bg-brand-blue" />
              <span>QUALITY & MANUFACTURING LEADERSHIP</span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-sans">
              Quality & precision accuracy. <br />
              <span className="text-brand-blue">Supervised by Davinder Singh.</span>
            </h2>

            {/* Main Paragraph */}
            <p className="text-lg text-slate-600 leading-relaxed font-sans">
              "Under the direct manufacturing supervision of Davinder Singh, every industrial nut, tool, and custom part is produced with strict attention to dimensional accuracy, thread pitch tolerances, and finish quality."
            </p>

            {/* Quality Feature Pillars */}
            <div className="pt-2 space-y-4">
              {qualityPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-4 p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
                    <div className="w-10 h-10 rounded bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 font-sans">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-sans mt-0.5">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Contact CTAs */}
            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 border-t border-slate-200">
              <a
                href="tel:+919653014005"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>Call Davinder (+91 96530 14005)</span>
              </a>

              <a
                href="https://wa.me/919653014005?text=Hello%20Davinder%20Singh%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Davinder Singh</span>
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
