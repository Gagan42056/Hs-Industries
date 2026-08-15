import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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

  const navLinks = [
    { name: 'What We Make', href: '#products' },
    { name: 'How We Work', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Our Work', href: '#work' },
    { name: 'Request a Quote', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-24 md:pb-16 font-sans border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-brand-blue flex items-center justify-center text-white font-black tracking-tighter text-base shadow-lg shadow-brand-blue/30">
                HS
              </div>
              <span className="text-xl font-extrabold tracking-tight font-sans text-white">
                HS INDUSTRIES
              </span>
            </div>
            <p className="text-sm text-slate-400 font-sans max-w-sm leading-relaxed">
              HS Industries (Harpreet & Sons) — Programmed CNC manufacturing of industrial nuts, turned components, tools and custom metal parts.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-slate-300">
              <a
                href="tel:+919653014005"
                className="flex items-center gap-2 hover:text-brand-blue transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                <span>+91 96530 14005</span>
              </a>
              <span className="text-slate-700">|</span>
              <a
                href="https://wa.me/919653014005?text=Hello%20HS%20Industries%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20requirement."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-4">
            <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-300">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="hover:text-brand-blue transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="text-xs font-mono text-slate-400">
              HARPREET & SONS // HARPREET SINGH & DAVINDER SINGH
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div>
            © 2026 HS Industries. All rights reserved.
          </div>
          <div className="text-[11px] text-slate-500">
            PROGRAMMED CNC LATHE MANUFACTURING
          </div>
        </div>
      </div>
    </footer>
  );
};
