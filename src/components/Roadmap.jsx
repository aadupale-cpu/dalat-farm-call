import React, { useState } from 'react';
import { WEEKS, CHANNELS } from '../data/weeksData.js';

export default function Roadmap({ onOpenOutreach }) {
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const current = WEEKS[activeWeekIndex] || WEEKS[0];

  return (
    <section id="roadmap" className="py-16 sm:py-20 bg-forest-950 text-stone-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 mb-2">Execution Timeline</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-stone-50 tracking-tight">4-Week Open Sourcing &amp; Execution Plan</h2>
            <p className="mt-2 text-stone-200/80 text-sm sm:text-base">We run 80% direct outreach and 20% open posts across LinkedIn, Facebook, and Instagram, welcoming bold problem-solvers who are ready to pitch workable ideas and connect the logistics.</p>
          </div>
          <button id="open-outreach-modal-btn" type="button" onClick={onOpenOutreach} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-stone-50/10 hover:bg-stone-50/20 border border-stone-50/20 text-xs sm:text-sm font-medium text-stone-50 transition-colors self-start lg:self-auto">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            View Social Outreach Kit
          </button>
        </div>
        <div id="week-tabs" className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {WEEKS.map((w, idx) => {
            const active = idx === activeWeekIndex;
            return (
              <button key={w.week} type="button" data-week-idx={idx} onClick={() => setActiveWeekIndex(idx)}
                className={`p-4 rounded-xl border text-left transition-all ${active ? 'bg-forest-800 border-terracotta-600 text-stone-50' : 'bg-forest-900/50 border-forest-800 text-stone-200/80 hover:bg-forest-900'}`}>
                <div className={`text-xs font-semibold uppercase tracking-widest ${active ? 'text-terracotta-100' : 'text-stone-300/60'}`}>{w.week}</div>
                <div className="font-medium text-sm sm:text-base mt-1">{w.phase}</div>
              </button>
            );
          })}
        </div>
        <div id="week-panel" className="rounded-2xl bg-forest-900/90 border border-forest-800 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">{current.week} | {current.phase}</div>
              <ul className="roadmap-actions space-y-2.5 text-sm sm:text-base text-stone-100">{current.actions.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
            <div className="md:w-72 shrink-0 rounded-xl bg-forest-950/70 border border-forest-800 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-300/70 mb-1">Weekly Output / KPI</div>
              <p className="text-sm text-stone-100 leading-relaxed">{current.kpi}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {CHANNELS.map((ch) => (
            <div key={ch.name} className="rounded-xl bg-forest-900/60 border border-forest-800 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 mb-1">{ch.name}</div>
              <h3 className="font-semibold text-stone-50">{ch.title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-200/80 leading-relaxed">{ch.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
