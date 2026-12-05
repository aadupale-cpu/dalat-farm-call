import React, { useEffect, useState } from 'react';

const HERO_BG = import.meta.env.BASE_URL + 'images/actual/943779799_960531246990394_6448401095093806885_n.jpg';

export default function Hero() {
  const [heroImageOpen, setHeroImageOpen] = useState(false);

  useEffect(() => {
    if (!heroImageOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setHeroImageOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [heroImageOpen]);

  return (
    <section id="top" className="relative min-h-[640px] overflow-hidden bg-forest-950 text-stone-50">
      <div className="absolute inset-0">
        <button type="button" onClick={() => setHeroImageOpen(true)} aria-label="Enlarge hero image" className="absolute inset-0 w-full h-full">
          <img
          src={HERO_BG}
          alt="40 Vạn Thành highland greenhouses and terraced flower gardens in Đà Lạt, Vietnam"
          className="w-full h-full object-cover"
          />
        </button>
        <div className="hero-noise absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-10 items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-50/10 border border-stone-50/20 text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-stone-100 mb-7 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d98a68] shadow-[0_0_12px_rgba(217,138,104,.8)]" />
              Đà Lạt, Lâm Đồng · ~1,500m
            </div>
            <h1 className="font-editorial text-[40px] leading-[1.02] sm:text-6xl lg:text-[72px] font-semibold tracking-tight text-stone-50">
              A living farm,<br className="hidden sm:block" /> built for <em className="font-medium text-[#dca188]">what comes next.</em>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-stone-200/90 leading-relaxed max-w-2xl">
              Re-engineering 40 Vạn Thành as a commercial highland farm and botanical conservatory. Four technical tracks. One shared vision for Đà Lạt.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#b85d3b] hover:bg-[#ca6c49] text-stone-50 font-semibold text-sm sm:text-base shadow-lg shadow-black/25"
              >
                Submit your profile
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>
              </a>
              <a
                href="#missions"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-stone-50/10 hover:bg-stone-50/20 border border-stone-50/25 text-stone-50 font-medium text-sm sm:text-base backdrop-blur-md"
              >
                Explore the project
              </a>
            </div>
          </div>

          <div className="project-card hidden lg:block rounded-2xl border border-white/20 bg-forest-950/55 p-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-stone-300/70">Project brief</p>
            <div className="mt-4 space-y-4">
              <div className="pb-4 border-b border-white/10">
                <div className="font-editorial text-3xl">16</div>
                <div className="text-xs text-stone-300/80 mt-1">managed site zones</div>
              </div>
              <div className="pb-4 border-b border-white/10">
                <div className="font-editorial text-3xl">2,000</div>
                <div className="text-xs text-stone-300/80 mt-1">visitor capacity target</div>
              </div>
              <div>
                <div className="font-editorial text-3xl">4</div>
                <div className="text-xs text-stone-300/80 mt-1">connected technical tracks</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {heroImageOpen && (
        <div className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Enlarged site image" onMouseDown={(event) => { if (event.target === event.currentTarget) setHeroImageOpen(false); }}>
          <div className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-forest-950 border border-white/10 shadow-2xl">
            <button type="button" aria-label="Close enlarged image" className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/85" onClick={() => setHeroImageOpen(false)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
            <img src={HERO_BG} alt="40 Vạn Thành highland greenhouses and terraced flower gardens in Đà Lạt, Vietnam" className="w-full max-h-[78vh] object-contain bg-black" />
          </div>
        </div>
      )}
    </section>
  );
}
