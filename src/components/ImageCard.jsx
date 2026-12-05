import React, { useEffect, useState } from 'react';

export default function ImageCard({ src, alt, caption, badge, imageFit = 'cover' }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <figure className="image-card group">
        <button type="button" className="block w-full text-left" onClick={() => setOpen(true)} aria-label={`Enlarge image: ${caption}`}>
          <div className="image-wrap">
            <img src={src} alt={alt} style={{ objectFit: imageFit }} />
            <span className="absolute right-2.5 bottom-2.5 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7"/></svg>
            </span>
          </div>
          <figcaption>
            <span>{caption}</span>
          </figcaption>
        </button>
      </figure>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={caption} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <div className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-forest-950 border border-white/10 shadow-2xl">
            <button type="button" aria-label="Close enlarged image" className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/85" onClick={() => setOpen(false)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
            <img src={src} alt={alt} className="w-full max-h-[78vh] object-contain bg-black" />
            <div className="px-5 py-4 text-sm text-stone-100 border-t border-white/10">{caption}</div>
          </div>
        </div>
      )}
    </>
  );
}
