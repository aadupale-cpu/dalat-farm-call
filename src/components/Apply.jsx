import React, { useState } from 'react';
import { ROLE_OPTIONS, CHANNEL_OPTIONS } from '../data/formData.js';

export default function Apply() {
  const [mode, setMode] = useState('apply');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [brief, setBrief] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const copyText = async (text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (!copied) throw new Error('Unable to copy email to clipboard');
    }
    setCopyStatus('Email generated and copied to clipboard! Send to ajadupale@gmail.com to apply or refer!');
  };

  const g = (id) => document.getElementById(id)?.value.trim() || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = g('input-name');
    const referrer = g('input-referrer');
    const role = g('input-role');
    const contact = g('input-contact');
    const channel = g('input-channel');
    const proof = g('input-proof') || 'Not provided yet';
    const notes = g('input-notes');
    const lines = [
      'To: ajadupale@gmail.com',
      `Subject: ${mode === 'apply' ? 'Application' : 'Referral'} — ${role} | 40 Vạn Thành, Đà Lạt`,
      '',
      'Dear 40 Vạn Thành Hiring Team,',
      '',
      mode === 'apply'
        ? `I am writing to apply for the ${role} opportunity.`
        : `I would like to refer ${name} for the ${role} opportunity.`,
      '',
      `Name: ${name}`,
    ];
    if (mode === 'refer' && referrer) lines.push(`Referred by: ${referrer}`);
    lines.push(
      `Target role: ${role}`,
      `Contact (WhatsApp/Zalo/email): ${contact}`,
      `How I heard about the opportunity: ${channel}`,
      `Idea deck, profile, or reference link: ${proof}`,
      '',
      'My idea, connections, and logistics plan:',
      notes,
      '',
      'Thank you for your consideration.',
      '',
      'Best,',
      mode === 'refer' && referrer ? referrer : name,
    );
    const email = lines.join('\n');
    setBrief(email);
    setPreviewOpen(true);
    setCopyStatus('');
    try {
      await copyText(email);
    } catch {
      setCopyStatus('Email generated, but it could not be copied automatically. Select and copy the email below.');
    }
  };

  const Field = ({ id, label, type = 'text', required, placeholder, select, options, rows }) => (
    <div key={id}>
      <label htmlFor={id} className="block text-sm font-medium text-forest-900 mb-1.5">{label}</label>
      {select ? (
        <select id={id} className="form-input">{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
      ) : rows ? (
        <textarea id={id} rows={rows} required={required} placeholder={placeholder} className="form-input"></textarea>
      ) : (
        <input id={id} type={type} required={required} placeholder={placeholder} className="form-input" />
      )}
    </div>
  );

  return (
    <section id="apply" className="py-16 sm:py-24 bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 mb-2">Direct Intake</p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-forest-900 tracking-tight">Submit Your Profile or Refer a Specialist</h2>
          <p className="mt-2 text-charcoal/75 text-sm sm:text-base">Complete the form to generate a ready-to-send email. It will be copied to your clipboard so you can send it to ajadupale@gmail.com.</p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sm:p-10">
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 mb-8 w-full sm:w-auto">
            <button type="button" id="mode-apply-btn" onClick={() => setMode('apply')} className={`flex-1 sm:flex-none px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${mode === 'apply' ? 'bg-forest-900 text-stone-50' : 'text-charcoal/80 hover:text-forest-900'}`}>I am Applying</button>
            <button type="button" id="mode-refer-btn" onClick={() => setMode('refer')} className={`flex-1 sm:flex-none px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${mode === 'refer' ? 'bg-forest-900 text-stone-50' : 'text-charcoal/80 hover:text-forest-900'}`}>I am Referring Someone</button>
          </div>

          <form id="intake-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field id="input-name" label={mode === 'apply' ? 'Your Full Name' : 'Candidate Full Name'} placeholder="e.g., Nguyen Van Minh" required />
              {mode === 'refer' && <Field id="input-referrer" label="Your Name (Referrer)" placeholder="Your name or connection" />}
              <Field id="input-role" label="Target Specialist Role" select options={ROLE_OPTIONS} />
              <Field id="input-contact" label="WhatsApp, Zalo, or Email" placeholder="+84 / +63 or email@domain.com" required />
              <Field id="input-channel" label="Source Channel" select options={CHANNEL_OPTIONS} />
            </div>
            <Field id="input-proof" label="Idea Deck, Social Profile, or Reference Link (Optional)" placeholder="Optional: LinkedIn, Instagram, Facebook, or rough idea link" />
            <Field id="input-notes" label="Your Idea, Connections & Logistics Plan" rows={3} required placeholder="Tell us why your idea will work, what connections/logistics you can mobilize, and when you are free for a 20-minute call." />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button type="submit" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-forest-900 hover:bg-forest-800 text-stone-50 font-medium text-sm transition-colors shrink-0">Generate &amp; Copy Email</button>
            </div>
          </form>
        </div>
      {previewOpen && (
        <div id="submission-preview" className="mt-8 pt-6 border-t border-stone-200">
          <div className="flex items-center justify-between gap-4 mb-3">
            <h3 className="text-sm font-semibold text-forest-900">Ready-to-Send Email</h3>
            <button type="button" id="copy-again-btn" onClick={async () => {
              setCopyStatus('');
              try {
                await copyText(brief);
              } catch {
                setCopyStatus('The email could not be copied. Please select and copy it manually.');
              }
            }} className="px-3 py-1.5 rounded-md bg-stone-100 hover:bg-stone-200 text-xs font-medium text-forest-900 transition-colors">Copy Email</button>
          </div>
          <pre id="submission-output" className="p-4 rounded-xl bg-stone-100 border border-stone-200 text-xs text-charcoal whitespace-pre-wrap font-mono leading-relaxed">{brief}</pre>
        </div>
      )}
      {copyStatus && (
        <div className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${copyStatus.startsWith('Email generated and copied') ? 'border-forest-100 bg-forest-50 text-forest-900' : 'border-terracotta-600/30 bg-terracotta-100 text-terracotta-700'}`} role="status" aria-live="polite">
          {copyStatus}
        </div>
      )}
      </div>
    </section>
  );
}