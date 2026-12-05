import React from 'react';

export default function ImageCard({ src, alt, caption, badge }) {
  return (
    <figure className="image-card">
      <div className="image-wrap">
        <img src={src} alt={alt} />
        {badge && <span className="badge">{badge}</span>}
      </div>
      <figcaption>
        <span>{caption}</span>
        {badge && <span className="text-[11px] text-forest-700 font-semibold">{badge}</span>}
      </figcaption>
    </figure>
  );
}
