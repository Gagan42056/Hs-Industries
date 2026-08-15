import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { GALLERY_DATA, GalleryItem } from '../data/gallery';
import { TechnicalImage } from './TechnicalImage';
import { Lightbox } from './Lightbox';

export const GallerySection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="work" className="py-20 lg:py-28 bg-slate-50 text-slate-900 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
            <span className="w-1.5 h-1.5 bg-brand-blue" />
            <span>OUR WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-sans">
            Nuts, tools and parts.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
            "A few examples of the kind of work we can discuss and make."
          </p>
        </div>

        {/* Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GALLERY_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedItem(item)}
              className={`group relative bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-brand-blue cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 ${item.spanClass || ''}`}
            >
              <div className="w-full h-full min-h-[240px] relative overflow-hidden">
                <TechnicalImage
                  src={item.image}
                  alt={item.alt}
                  label={item.category}
                  sublabel={item.title}
                  containerClassName="w-full h-full aspect-[4/3]"
                  className="group-hover:scale-105 transition-transform duration-500"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Hover Content Badge */}
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between transition-transform duration-300">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-300 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-white font-sans">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded bg-brand-blue text-white flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};
