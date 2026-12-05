import React, { useState } from 'react';
import { ROLES, FILTER_CATS } from '../data/rolesData.js';

export default function Roles() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [openRoleId, setOpenRoleId] = useState('strawberry-agronomist');
  const filtered = activeFilter === 'All' ? ROLES : ROLES.filter((r) => r.category === activeFilter);

  const toggleRole = (id) => setOpenRoleId(openRoleId === id ? null : id);
  const applyRole = (title) => {
    const sel = document.getElementById('input-role');
    if (sel) sel.value = title;
    const sec = document.getElementById('apply');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="roles" className="py-16 sm:py-20 bg-stone-100 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 mb-2">Open Specialist Briefs</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-forest-900 tracking-tight">Five Priority Roles for Phase 2 Execution</h2>
            <p className="mt-2 text-charcoal/75 text-sm sm:text-base">No prior years of experience required. If you dare to try, believe your ideas will work, and have the drive to make connections and solve the logistics, we welcome you. Expand any brief below to see the mission.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter specialist roles">
            {FILTER_CATS.map((cat) => {
              const count = cat === 'All' ? ROLES.length : ROLES.filter((r) => r.category === cat).length;
              const sel = activeFilter === cat;
              return (
                <button key={cat} type="button" data-filter={cat} onClick={() => setActiveFilter(cat)}
                  className={`role-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${sel ? 'bg-forest-900 text-stone-50' : 'bg-white text-charcoal border border-stone-200 hover:border-forest-700'}`}>
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
        <div id="roles-container" className="space-y-4">
          {filtered.map((role) => {
            const isOpen = openRoleId === role.id;
            return (
              <div key={role.id} className={`bg-white rounded-2xl border transition-all overflow-hidden ${isOpen ? 'border-forest-700 shadow-md' : 'border-stone-200'}`}>
                <button type="button" data-role-toggle={role.id} onClick={() => toggleRole(role.id)} className="w-full px-6 py-5 text-left flex items-start sm:items-center justify-between gap-4 hover:bg-stone-50/70 transition-colors">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-forest-50 text-forest-800">{role.category}</span>
                      <span className="text-xs text-charcoal/65">{role.engagement}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-forest-900">{role.title}</h3>
                    <p className="text-sm text-charcoal/75 mt-1">{role.summary}</p>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-forest-900 transition-transform">
                    {isOpen ? 'rotate-180 bg-forest-50' : ''}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-stone-100 space-y-4">
                    <div className="text-xs font-medium text-forest-700">Primary Footprint: {role.zone}</div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-2">Core Mission Deliverables</h4>
                      <ul className="space-y-1.5 text-sm text-charcoal/85 list-disc pl-5">{role.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                    </div>
                    <div className="p-3.5 rounded-xl bg-terracotta-100/60 border border-terracotta-600/20">
                      <div className="text-xs font-semibold uppercase tracking-wider text-terracotta-700 mb-1">Who We Welcome: Dare to Try &amp; Make Logistics Work</div>
                      <p className="text-xs sm:text-sm text-charcoal/85">{role.driveFocus}</p>
                    </div>
                    <div className="pt-1 flex flex-wrap gap-3">
                      <button type="button" data-apply-role={role.title} onClick={() => applyRole(role.title)} className="px-4 py-2.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-stone-50 text-xs sm:text-sm font-medium transition-colors">Apply or Refer for This Role</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
