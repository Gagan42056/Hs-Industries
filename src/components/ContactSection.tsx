import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Clock, Shield } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white text-slate-900 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
                <span className="w-1.5 h-1.5 bg-brand-blue" />
                <span>LET'S TALK</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-sans">
                Need a part made?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
                "Call us or send a WhatsApp message. Share your drawing, sample or simple requirement."
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="space-y-4">
              <a
                href="tel:+919653014005"
                className="flex items-center justify-between p-5 rounded-lg bg-slate-50 border border-slate-200 hover:border-brand-blue transition-colors group shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                      DIRECT PHONE CALL
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 font-sans">
                      +91 96530 14005
                    </h4>
                  </div>
                </div>
                <span className="text-xs font-mono text-brand-blue font-bold uppercase tracking-wider hidden sm:block">
                  CALL NOW →
                </span>
              </a>

              <a
                href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded-lg bg-slate-50 border border-slate-200 hover:border-emerald-500 transition-colors group shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                      WHATSAPP MESSAGING
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 font-sans">
                      +91 96530 14005
                    </h4>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-wider hidden sm:block">
                  WHATSAPP US →
                </span>
              </a>
            </div>

            {/* Technical Manufacturing Commitments */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-slate-600">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-bold block">Direct Founder Dialogue</strong>
                  Speak directly with Davinder Singh about specifications.
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-bold block">Drawing Precision</strong>
                  Manufactured accurately according to your supplied sample or drawing.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Quick Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <QuoteForm />
          </motion.div>

        </div>

      </div>
    </section>
  );
};
