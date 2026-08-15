import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageSquare, Check } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { TechnicalImage } from './TechnicalImage';

export const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white text-slate-900 relative">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
            <span className="w-1.5 h-1.5 bg-brand-blue" />
            <span>WHAT WE MAKE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-sans">
            Simple ideas. <br />
            <span className="text-brand-blue">Strong parts.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
            Tell us what you need. We prepare the program for our CNC machines to make the required nuts, tools and components.
          </p>
        </div>

        {/* Product Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PRODUCTS_DATA.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group bg-white rounded-lg border border-slate-200 hover:border-brand-blue overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <TechnicalImage
                    src={product.image}
                    alt={product.title}
                    label={product.category}
                    sublabel={product.title}
                    className="group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-900 font-mono text-[10px] font-bold px-2.5 py-1 rounded tracking-wider border border-slate-200 shadow-sm">
                    PART // {product.number}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="text-[11px] font-mono font-bold tracking-widest text-brand-blue uppercase">
                    {product.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-blue transition-colors font-sans">
                    {product.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans font-medium">
                    {product.description}
                  </p>

                  {/* Bullet specs */}
                  <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-600 font-sans">
                    {product.specs.map((spec) => (
                      <span key={spec} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700">
                        <Check className="w-3 h-3 text-brand-blue flex-shrink-0" />
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="px-6 pb-6 pt-2">
                <a
                  href={`https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20${encodeURIComponent(product.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-slate-50 border border-slate-200 group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:text-white text-slate-800 text-xs font-bold uppercase tracking-wider transition-all duration-300"
                >
                  <span>Discuss Requirement</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Requirement Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-xl bg-brand-blue text-white p-8 sm:p-12 relative overflow-hidden shadow-xl"
        >
          {/* Background Grid Accent */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] opacity-10 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono text-blue-100 font-bold tracking-widest uppercase">
                CUSTOM REQUIREMENT
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans">
                Have a drawing or sample?
              </h3>
              <p className="text-blue-50 text-base leading-relaxed font-sans font-normal">
                Share your requirement and talk directly with HS Industries about the part you need.
              </p>
            </div>

            <div>
              <a
                href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20have%20a%20drawing%20or%20sample%20and%20would%20like%20to%20discuss%20a%20part."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white hover:bg-slate-100 text-brand-blue text-xs font-bold uppercase tracking-wider px-7 py-4 rounded shadow-lg transition-all transform active:scale-95 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 fill-brand-blue" />
                <span>Send Your Requirement</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
