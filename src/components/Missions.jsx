import React from 'react';
import Track from './Track.jsx';
import ImageCard from './ImageCard.jsx';
import {
  TRACK1_HEADING,
  TRACK1_TEXT,
  TRACK2_HEADING,
  TRACK2_OLD_TEXT,
  TRACK2_CONCEPT_TEXT,
  TRACK3_HEADING,
  TRACK3_TEXT,
  TRACK4_HEADING,
  TRACK4_OLD_TEXT,
  TRACK4_CONCEPT_TEXT,
} from '../data/trackText.js';

const TRACK1_CONCEPT = [
  { file: 'track1-indoor-overview.webp', caption: 'Indoor strawberry production area, overview' },
  { file: 'track1-container.webp', caption: 'Container strawberry production' },
  { file: 'track1-plastic-mulch.webp', caption: 'On-ground production with plastic mulch' },
  { file: 'track1-tunnel.webp', caption: 'Production under low tunnel or rain shelter' },
  { file: 'track1-vertical.webp', caption: 'Vertical or gutter system' },
];

const TRACK2_CONCEPT = [
  { file: 'track2-overview.webp', caption: 'Site overview' },
  { file: 'track2-glasshouse.webp', caption: 'Heated glasshouse' },
  { file: 'track2-propagation.webp', caption: 'Propagation area' },
  { file: 'track2-tea-party.webp', caption: 'Tea party area' },
];

const TRACK4_CONCEPT = [
  { file: 'flowers-overview.webp', caption: 'Garden overview' },
  { file: 'flowers-europe.webp', caption: 'Europe zone' },
  { file: 'flowers-japan.webp', caption: 'Japan zone' },
  { file: 'flowers-mediterranean.webp', caption: 'Mediterranean zone' },
  { file: 'flowers-southeast-asia.webp', caption: 'Southeast Asia zone' },
  { file: 'flowers-americas.webp', caption: 'The Americas zone' },
];

const base = import.meta.env.BASE_URL;

export default function Missions() {
  return (
    <section id="missions" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600 mb-2">
            Transformation Mandate
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-forest-900 tracking-tight">
            Four Technical Tracks on One Highland Property
          </h2>
          <p className="mt-3 text-charcoal/75 text-base leading-relaxed">
            Most agritourism parks settle for photo-op gardens with weak farming systems. Our mandate is to lock in repeatable commercial SOPs alongside an ecological visitor experience never before built in Vietnam.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <ImageCard
            src={base + 'images/FarmMap.webp'}
            alt="Farm map and site layout for 40 Vạn Thành in Đà Lạt"
            caption="40 Vạn Thành · Farm map"
            imageFit="contain"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Track 1 */}
          <article id="track-1-card" className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <Track
              id="track-1"
              kicker="Track 01 | Zone 6 & Zone 7"
              heading={TRACK1_HEADING}
              text={TRACK1_TEXT}
              conceptImages={TRACK1_CONCEPT}
              actualImages={[]}
            />
          </article>

          {/* Track 2 */}
          <article id="track-2-card" className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <Track
              id="track-2"
              kicker="Track 02 | Butterfly Conservatory"
              heading={TRACK2_HEADING}
              text={TRACK2_OLD_TEXT}
              conceptSubHeading="Concept: Butterfly Conservatory and Tea Garden, Cam Ly, Đà Lạt"
              conceptImages={TRACK2_CONCEPT}
              actualImages={[]}
            />
          </article>

          {/* Track 3 */}
          <article className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <Track
              id="track-3"
              kicker="Track 03 | Zone 6 to F&B Loop"
              heading={TRACK3_HEADING}
              text={TRACK3_TEXT}
              conceptImages={[]}
              actualImages={[]}
            />
          </article>

          {/* Track 4 */}
          <article className="md:col-span-2 bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <Track
              id="track-4"
              kicker="Track 04 | Zones 5, 10 & 12"
              heading={TRACK4_HEADING}
              text={TRACK4_CONCEPT_TEXT}
              conceptImages={TRACK4_CONCEPT}
              actualImages={[]}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
