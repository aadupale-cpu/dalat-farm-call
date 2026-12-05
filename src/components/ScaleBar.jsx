import React from 'react';

export default function ScaleBar() {
  return (
    <section className="bg-forest-900 text-stone-50 border-b border-forest-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="border-l-2 border-terracotta-600 pl-4">
            <div className="font-editorial text-2xl sm:text-3xl font-semibold">4 Cultivars</div>
            <div className="text-xs sm:text-sm text-stone-200/80 mt-0.5">
              Systematic Strawberry Production
            </div>
          </div>
          <div className="border-l-2 border-terracotta-600 pl-4">
            <div className="font-editorial text-2xl sm:text-3xl font-semibold">2,000 Pax</div>
            <div className="text-xs sm:text-sm text-stone-200/80 mt-0.5">
              Butterfly Conservatory Capacity
            </div>
          </div>
          <div className="border-l-2 border-terracotta-600 pl-4">
            <div className="font-editorial text-2xl sm:text-3xl font-semibold">16 Zones</div>
            <div className="text-xs sm:text-sm text-stone-200/80 mt-0.5">
              Park, Farm &amp; 7-House Homestay
            </div>
          </div>
          <div className="border-l-2 border-terracotta-600 pl-4">
            <div className="font-editorial text-2xl sm:text-3xl font-semibold">
              4 to 8°C
            </div>
            <div className="text-xs sm:text-sm text-stone-200/80 mt-0.5">
              Midnight Saigon Cold-Chain Dispatch
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
