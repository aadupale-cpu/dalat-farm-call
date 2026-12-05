import React from 'react';
import ImageCard from './ImageCard.jsx';

export default function Track({
  id,
  kicker,
  heading,
  text,
  conceptText,
  conceptSubHeading,
  conceptImages = [],
  actualImages = [],
}) {
  const base = import.meta.env.BASE_URL;

  return (
    <article className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="p-6 sm:p-8 border-b border-stone-100 space-y-5">
        <div>
          {kicker && (
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-forest-950 text-stone-50 text-xs font-medium mb-3">
              {kicker}
            </div>
          )}
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-forest-900">
            {heading}
          </h3>
        </div>

        {text && (
          <div className="space-y-2 text-sm sm:text-base text-charcoal/85 leading-relaxed">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
              Project overview:
            </h4>
            <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
          </div>
        )}

        {conceptText && (
          <>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 mb-3">
              {conceptSubHeading}
            </h4>
            <p style={{ whiteSpace: 'pre-line' }}>{conceptText}</p>
          </>
        )}
      </div>

      <div className="p-6 sm:p-8 bg-stone-50/60">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {conceptImages.map((img) => (
            <ImageCard
              key={img.file}
              src={base + 'images/' + img.file}
              alt={img.caption}
              caption={img.caption}
              badge="Concept"
            />
          ))}
          {actualImages.map((img) => (
            <ImageCard
              key={img.file}
              src={base + 'images/actual/' + img.file}
              alt={img.caption}
              caption={img.caption}
              badge="Actual picture"
            />
          ))}
        </div>
      </div>
    </article>
  );
}
