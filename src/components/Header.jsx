import React, { useState } from 'react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-full bg-forest-900 text-stone-50 flex items-center justify-center font-editorial font-semibold text-sm">
            40
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-forest-900">
              40 Vạn Thành
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-forest-700">
              KDL Vạn Hoa, Đà Lạt
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-charcoal/80">
          <a href="#missions" className="hover:text-forest-900 transition-colors whitespace-nowrap">
            Project Scope
          </a>
          <a href="#roles" className="hover:text-forest-900 transition-colors whitespace-nowrap">
            Open Briefs
          </a>
          <a href="#site-plan" className="hover:text-forest-900 transition-colors whitespace-nowrap">
            Site Footprint
          </a>
          <a href="#roadmap" className="hover:text-forest-900 transition-colors whitespace-nowrap">
            4-Week Plan
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#apply"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-forest-900 text-stone-50 text-sm font-semibold hover:bg-forest-800 shadow-sm whitespace-nowrap"
          >
            Submit Profile
          </a>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            className={`md:hidden p-2 rounded-lg border border-stone-200 text-forest-900 hover:bg-stone-100 ${mobileOpen ? 'bg-stone-100' : ''}`}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`hidden md:hidden border-t border-stone-200 bg-stone-50 px-4 py-3 space-y-2 text-sm font-medium ${mobileOpen ? 'block' : 'hidden'}`}
      >
        <a href="#missions" className="block py-1.5 text-charcoal hover:text-forest-900">
          Project Scope
        </a>
        <a href="#roles" className="block py-1.5 text-charcoal hover:text-forest-900">
          Open Briefs
        </a>
        <a href="#site-plan" className="block py-1.5 text-charcoal hover:text-forest-900">
          Site Footprint
        </a>
        <a href="#roadmap" className="block py-1.5 text-charcoal hover:text-forest-900">
          4-Week Plan
        </a>
      </div>
    </header>
  );
}
