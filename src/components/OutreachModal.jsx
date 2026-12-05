import React, { useState, useEffect } from 'react';
import { CAPTIONS, PLATFORMS } from '../data/captionsData.js';

export default function OutreachModal({ open, onClose }) {
  const [activePlatform, setActivePlatform] = useState('linkedin');
  const data = CAPTIONS[activePlatform];

  useEffect(() => {
    if (open) setActivePlatform('linkedin');
  }, [open]);

  const copyCaption = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(data.text);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="outreach-modal-title">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h3 id="outreach-modal-title" className="font-editorial text-xl font-semibold text-forest-900">Ready-to-Publish Social Outreach Kit</h3>
            <p className="text-xs text-charcoal/70 mt-0.5">Clean editorial copy with zero em dashes, ready for LinkedIn, Facebook, and Instagram.</p>
          </div>
          <button type="button" aria-label="Close modal" className="p-2 rounded-lg text-charcoal/60 hover:text-charcoal hover:bg-stone-200/60" onClick={onClose}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="px-6 pt-4 flex gap-2 border-b border-stone-200 bg-white">
          {PLATFORMS.map((p) => {
            const cur = activePlatform === p;
            return (
              <button key={p} type="button" data-platform={p} onClick={() => setActivePlatform(p)}
                className={`platform-tab px-4 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${cur ? 'border-forest-900 text-forest-900' : 'border-transparent text-charcoal/65 hover:text-forest-900'}`}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            );
          })}
        </div>
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="p-3 rounded-lg bg-forest-50 border border-forest-100 text-xs text-forest-900">{data.note}</div>
          <textarea id="platform-caption-box" rows="12" readOnly className="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-charcoal leading-relaxed focus:outline-none">{data.text}</textarea>
        </div>
        <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex justify-end gap-3">
          <button type="button" id="copy-caption-btn" onClick={copyCaption} className="px-5 py-2.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-stone-50 text-sm font-medium transition-colors">Copy Caption</button>
        </div>
      </div>
    </div>
  );
}
