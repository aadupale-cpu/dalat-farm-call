# 40 Vạn Thành, Đà Lạt

Recruitment and project-brief website for the transformation of 40 Vạn Thành (KDL Vạn Hoa) in Đà Lạt, Vietnam. The site presents the operating vision, technical tracks, site zones, specialist roles, 4-week sourcing plan, and application intake in a single responsive web experience.

## Project Overview

The project combines commercial highland agriculture with agritourism and botanical education. Its immediate priorities are:

- Standardized strawberry production using repeatable cultivation, grading, fertigation, and cold-chain processes.
- A climate-controlled butterfly conservatory and tea garden.
- A closed-loop aquaponics and microgreens greenhouse connected to on-site food and beverage operations.
- Global botanical biomes with compliant plant sourcing and visitor flow planning.
- A 16-zone masterplan for 40 Vạn Thành that separates commercial operations, guest experiences, and accommodation.

The recruitment approach is open to practical builders across Vietnam, the Philippines, and ASEAN. Applicants do not need to rely on conventional resume gatekeeping; the project prioritizes demonstrated ideas, problem-solving ability, supplier or community connections, and a willingness to execute logistics.

## Technical Tracks

### Track 1: Highland strawberry production

Zone 6 and Zone 7 are intended to convert strawberry production into a repeatable commercial system through cultivar grading, clean substrates, calibrated EC and pH fertigation, truss thinning, harvest cycles, quality sorting, and 4 to 8°C dispatch.

### Track 2: Butterfly conservatory and tea garden

Zone 5 proposes a 2,000-pax butterfly experience with a heated flight house, propagation and emergence areas, tea service, pesticide-drift protection, legal local or licensed butterfly sources, and plant-based host and nectar systems.

### Track 3: Aquaponics and microgreens

Zone 6 greenhouse operations feed the Zones 14 to 16 food and beverage loop. The work includes closed-loop aquaponics, food-safe microgreens, backup aeration, power safeguards, equipment sourcing, sanitation, and local training.

### Track 4: Flowers Around the World

Zones 5, 10, and 12 present connected global floral biomes such as Europe, Japan, the Mediterranean, Southeast Asia, and the Americas. The concept emphasizes suitable species, seasonal programming, quarantine and permit compliance, visitor flow, and durable wayfinding.

## Hiring and Specialist Roles

The site highlights five priority briefs:

1. **Highland Strawberry Agronomist** - cultivar-specific SOPs, fertigation, grading, cold chain, and production logistics.
2. **Butterfly Conservatory Specialist** - climate enclosure design, propagation, host plants, supplier access, and compliance.
3. **Aquaponics and Microgreens Specialist** - closed-loop system commissioning, food safety, and greenhouse operations.
4. **Global Floriculture / Import Curator** - plant selection, MARD import processes, phytosanitary requirements, and nursery connections.
5. **Experiential Agritourism Designer** - high-volume guest flow, living ecosystems, landscape design, and bilingual visitor wayfinding.

Candidates may apply directly or refer a specialist through the intake form. The form generates a copy-ready technical summary containing the target role, contact channel, idea or reference, and logistics plan.

## Methodology

The sourcing and execution plan uses a 4-week open-sourcing workflow:

1. **Week 1 - Positioning:** finalize role scopes, prepare outreach material, and establish a collaborator tracker.
2. **Week 2 - Active sourcing:** combine direct LinkedIn, Facebook, and Instagram outreach with focused community and specialist engagement.
3. **Week 3 - Discovery:** evaluate practical ideas and conduct 20-minute calls to test feasibility and supplier or logistics connections.
4. **Week 4 - Selection:** collect proposals, shortlist committed collaborators, and schedule contracts and on-site or remote kickoff work.

The website supports this workflow with filterable role briefs, an expandable specialist directory, a 4-week execution timeline, platform outreach templates, and direct or referral submission modes.

## Build

### Technology

- React 18
- Vite 5
- Tailwind CSS 3
- Vanilla CSS for shared visual and interaction styles
- Responsive React components
- GitHub Pages deployment configuration

### Source Layout

```text
src/
  App.jsx                 Page composition
  components/             Header, hero, tracks, roles, site plan, roadmap, and intake UI
  data/                   Site, role, timeline, gallery, and outreach content
  index.css               Global styles and reusable UI effects
public/images/            Concept illustrations and on-site photographs
dist/                     Production build output
```

### Local Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev -- --host 0.0.0.0
```

The local preview is served by Vite. The configured GitHub Pages base path is `/dalat-farm-call/`.

### Production Build

```bash
npm run build
npm run preview
```

The build command generates the deployable site in `dist/`.

### Deployment

```bash
npm run deploy
```

`deploy` builds the project and publishes `dist/` to GitHub Pages with `gh-pages`.

## UI and Interaction Design

The interface uses a restrained botanical palette of forest green, warm stone, and terracotta. It includes:

- A full-width photographic hero and project summary
- Sticky, mobile-ready navigation
- Horizontal technical-track cards
- Structured, styled track bullet groups
- Filterable specialist role panels
- Clickable photographs with accessible enlarged previews
- Zone-by-zone site information
- Interactive 4-week roadmap
- Copy-ready social outreach and application summaries

## Content Maintenance

Most project content is separated from presentation components:

- `src/data/rolesData.js`: specialist briefs and filters
- `src/data/trackText.js`: technical track descriptions
- `src/data/zonesData.js`: site-zone specifications
- `src/data/weeksData.js`: execution timeline
- `src/data/captionsData.js`: social outreach templates
- `src/data/formData.js`: application form options
- `src/data/galleryData.js`: on-site gallery metadata

Update these data files before replacing or editing UI components when the project scope, hiring priorities, or timeline change.
