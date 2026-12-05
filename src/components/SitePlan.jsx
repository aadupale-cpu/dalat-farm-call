import React, { useState } from 'react';
import { ZONES } from '../data/zonesData.js';
import { ACTUAL_IMAGE_FILES, actualImageCaptions } from '../data/galleryData.js';

const base = import.meta.env.BASE_URL;
const IMAGES = actualImageCaptions();

export default function SitePlan() {
  const [activeZoneId, setActiveZoneId] = useState('zone-6');
  const [lightbox, setLightbox] = useState({ open: false, src: '', cap: '' });
  const zone = ZONES.find((z) => z.id === activeZoneId) || ZONES[0];

  return (
    <section id="site-plan" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 mb-2">16-Zone Site Architecture</p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-forest-900 tracking-tight">Operational Separation Across Commercial &amp; Guest Zones</h2>
          <p className="mt-2 text-charcoal/75 text-base">Select a site zone to see how commercial strawberry production, the 2,000-pax butterfly conservatory, and global floral biomes fit together without bottlenecks.</p>
        </div>

        <figure className="mb-8 bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
          <figcaption className="px-5 py-3.5 bg-stone-50 border-t border-stone-200 text-xs sm:text-sm text-charcoal/75 flex flex-wrap items-center justify-between gap-2">
            <span>Revised Editorial Botanical Masterplan: 40 Vạn Thành (KDL Vạn Hoa Đà Lạt)</span>
            <span className="text-forest-800 font-medium">Commercial Agro | Butterfly Conservatory | Global Biomes</span>
          </figcaption>
        </figure>

        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
          <div id="zone-tabs" className="flex flex-wrap border-b border-stone-200 bg-stone-50/70">
            {ZONES.map((z) => {
              const active = z.id === activeZoneId;
              return (
                <button key={z.id} type="button" data-zone-id={z.id} onClick={() => setActiveZoneId(z.id)}
                  className={`px-4 sm:px-5 py-3.5 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${active ? 'border-forest-900 text-forest-900 bg-white' : 'border-transparent text-charcoal/65 hover:text-forest-900'}`}>
                  {z.label}
                </button>
              );
            })}
          </div>
          <div id="zone-panel" className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2">
                <h3 className="font-editorial text-2xl font-semibold text-forest-900">{zone.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">{zone.description}</p>
              </div>
              <div className="rounded-xl bg-stone-50 border border-stone-200 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-forest-800 mb-2.5">Target Specifications</div>
                <ul className="space-y-2 text-xs sm:text-sm text-charcoal/85">{zone.specs.map((s) => <li key={s} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-terracotta-600 mt-1.5 shrink-0" /><span>{s}</span></li>)}</ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-forest-900">On-Site Field Photos: 40 Vạn Thành</h3>
            <span className="text-xs text-charcoal/65">Click any photo to enlarge</span>
          </div>
          <div id="site-gallery" className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {IMAGES.map((img) => (
              <button key={img.file} type="button" onClick={() => setLightbox({ open: true, src: base + 'images/actual/' + img.file, cap: img.caption })} className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 bg-stone-200 text-left">
                <img src={base + 'images/actual/' + img.file} alt={img.caption} className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-charcoal/70">Photo credit: Jeffrey Joseph Manahan</p>
        </div>

        <div id="lightbox-modal" className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 ${!lightbox.open ? 'hidden' : ''}`} role="dialog" aria-modal="true" aria-label="Site photo preview">
          <div className="relative max-w-4xl w-full bg-forest-950 rounded-2xl overflow-hidden border border-forest-800 shadow-2xl">
            <button type="button" aria-label="Close photo preview" className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80" onClick={() => setLightbox({ open: false, src: '', cap: '' })}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <img id="lightbox-img" src={lightbox.src} alt={lightbox.cap} className="w-full max-h-[75vh] object-contain bg-black" />
            <div id="lightbox-caption" className="px-5 py-3.5 text-xs sm:text-sm text-stone-100 bg-forest-950 border-t border-forest-800">{lightbox.cap}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
