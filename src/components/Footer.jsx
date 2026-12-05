import React from 'react';

export default function Footer({ onOpenOutreach }) {
  return (
    <footer className="bg-forest-950 text-stone-200 py-10 border-t border-forest-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm">
        <div>
          <div className="font-editorial text-base font-semibold text-stone-50">40 Vạn Thành, KDL Vạn Hoa Đà Lạt</div>
          <div className="text-stone-300/75 mt-1">Technical Procurement &amp; Agritourism Modernization Recruitment Hub</div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#roles" className="hover:text-stone-50 transition-colors">Specialist Briefs</a>
          <a href="#apply" className="hover:text-stone-50 transition-colors">Submit Profile</a>
          <button type="button" id="footer-outreach-btn" onClick={onOpenOutreach} className="text-terracotta-100 hover:text-white underline underline-offset-4 transition-colors">
            Social Outreach Captions
          </button>
        </div>
      </div>
    </footer>
  );
}
