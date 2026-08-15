import React, { useState } from 'react';
import { Send, MessageSquare, AlertCircle } from 'lucide-react';

export const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    requirement: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your phone number';
    if (!formData.requirement.trim()) newErrors.requirement = 'Please describe your requirement';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const messageLines = [
      `Hello HS Industries,`,
      ``,
      `Name: ${formData.name.trim()}`,
      formData.company.trim() ? `Company: ${formData.company.trim()}` : null,
      `Phone: ${formData.phone.trim()}`,
      ``,
      `Requirement:`,
      `${formData.requirement.trim()}`,
      ``,
      `I would like to discuss this manufacturing requirement.`
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/919653014005?text=${encodeURIComponent(messageLines)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
      {/* Top Header */}
      <div className="mb-6 space-y-1">
        <h3 className="text-xl font-extrabold text-slate-900 font-sans tracking-tight">
          Quick quote request
        </h3>
        <p className="text-xs text-slate-500 font-sans">
          Fill in details to generate a WhatsApp message directly to Davinder Singh.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="quote-name" className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
            Name <span className="text-brand-blue">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors font-sans"
          />
          {errors.name && (
            <p className="mt-1 text-[11px] text-red-500 font-sans flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name}
            </p>
          )}
        </div>

        {/* Company & Phone Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="quote-company" className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
              Company (Optional)
            </label>
            <input
              id="quote-company"
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. Precision Engineering"
              className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors font-sans"
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
              Phone <span className="text-brand-blue">*</span>
            </label>
            <input
              id="quote-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors font-sans"
            />
            {errors.phone && (
              <p className="mt-1 text-[11px] text-red-500 font-sans flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Requirement */}
        <div>
          <label htmlFor="quote-requirement" className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
            Requirement / Part Details <span className="text-brand-blue">*</span>
          </label>
          <textarea
            id="quote-requirement"
            rows={4}
            value={formData.requirement}
            onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
            placeholder="Describe the nut size, component specifications, material preference, or drawing details..."
            className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors font-sans"
          />
          {errors.requirement && (
            <p className="mt-1 text-[11px] text-red-500 font-sans flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.requirement}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold uppercase tracking-wider px-6 py-4 rounded shadow-md shadow-brand-blue/20 transition-all transform active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>Send Request</span>
        </button>

        {/* Informational WhatsApp Notice */}
        <p className="text-[11px] text-slate-500 font-sans text-center flex items-center justify-center gap-1.5 pt-1">
          <MessageSquare className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>Your request will open WhatsApp so you can send the details directly to HS Industries.</span>
        </p>
      </form>
    </div>
  );
};
