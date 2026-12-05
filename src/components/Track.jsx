import React from 'react';
import ImageCard from './ImageCard.jsx';

function FormattedText({ text }) {
  if (!text) return null;

  const lines = text.split('\n');
  const items = [];
  let group = null;

  const flushGroup = () => {
    if (group?.items.length) {
      items.push(
        <div key={`group-${items.length}`} className="track-bullet-grid">
          {group.items.map((item, index) => (
            <div className="track-bullet" key={`${item}-${index}`}>
              <span className="track-bullet-mark" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>,
      );
    }
    group = null;
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) return;

    const bullet = line.match(/^[-•]\s*(.+)$/);
    const numbered = line.match(/^(\d+)\.\s*(.+)$/);

    if (bullet || numbered) {
      if (!group) group = { items: [] };
      group.items.push(numbered ? numbered[2] : bullet[1]);
      return;
    }

    flushGroup();

    if (line.endsWith(':') || /^(Note):/i.test(line)) {
      items.push(
        <h4 key={`heading-${index}`} className="track-section-heading">
          {line.replace(/:$/, '')}
        </h4>,
      );
    } else if (/^Project overview$/i.test(line)) {
      items.push(
        <h4 key={`heading-${index}`} className="track-section-heading">
          {line}
        </h4>,
      );
    } else {
      items.push(
        <p key={`paragraph-${index}`} className="track-paragraph">
          {line}
        </p>,
      );
    }
  });
  flushGroup();

  return <div className="track-copy">{items}</div>;
}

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
    <article className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-[0_12px_40px_rgba(31,36,33,.06)] hover:shadow-[0_18px_45px_rgba(31,36,33,.10)] transition-all">
      <div className={`p-6 sm:p-8 lg:p-10 ${conceptImages.length ? 'lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)] lg:gap-8' : ''}`}>
        <div className="space-y-5">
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
          <FormattedText text={text} />
        )}

        {conceptText && (
          <>
            {conceptSubHeading && (
              <h4 className="track-section-heading">{conceptSubHeading.replace(/^Concept:\s*/, '')}</h4>
            )}
            <FormattedText text={conceptText} />
          </>
        )}
        </div>

        {conceptImages.length > 0 && (
          <div className="mt-6 lg:mt-0">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-2">
              {conceptImages.map((img) => (
                <ImageCard
                  key={img.file}
                  src={base + 'images/' + img.file}
                  alt={img.caption}
                  caption={img.caption}
                  badge=""
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
