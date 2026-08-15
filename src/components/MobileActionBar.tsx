import React from 'react';
import { Phone, MessageSquare, Send } from 'lucide-react';

export const MobileActionBar: React.FC = () => {
  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector('#contact');
    if (targetElement) {
      const navOffset = 70;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 py-2 pb-safe shadow-xl">
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
        {/* Call Button */}
        <a
          href="tel:+919653014005"
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold active:bg-slate-200 transition-colors shadow-xs"
        >
          <Phone className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
          <span>Call</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-emerald-600 text-white text-xs font-bold active:bg-emerald-700 transition-colors shadow-xs"
        >
          <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
          <span>WhatsApp</span>
        </a>

        {/* Quote Button */}
        <a
          href="#contact"
          onClick={handleQuoteClick}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-brand-blue text-white text-xs font-bold active:bg-brand-blue-hover transition-colors shadow-xs"
        >
          <Send className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Quote</span>
        </a>
      </div>
    </div>
  );
};
