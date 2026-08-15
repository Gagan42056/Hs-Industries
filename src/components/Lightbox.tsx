import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../data/gallery';
import { TechnicalImage } from './TechnicalImage';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          aria-modal="true"
          role="dialog"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 text-slate-300 hover:text-white rounded-full bg-industrial-900/80 border border-slate-700/80 hover:bg-industrial-800 transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-industrial-950 rounded-lg overflow-hidden border border-slate-800 shadow-2xl"
          >
            <div className="relative max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
              <TechnicalImage
                src={item.image}
                alt={item.alt}
                label={item.category}
                sublabel={item.title}
                containerClassName="w-full h-full min-h-[300px] max-h-[70vh]"
                className="max-h-[70vh] w-auto mx-auto object-contain"
              />
            </div>

            {/* Lightbox Footer Details */}
            <div className="p-6 bg-industrial-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-brand-blue font-bold tracking-widest uppercase">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white font-sans">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  {item.alt}
                </p>
              </div>

              <div>
                <a
                  href={`https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20am%20interested%20in%20a%20part%20similar%20to%20${encodeURIComponent(item.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded shadow transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Inquire About This Part</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
