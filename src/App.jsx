import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ScaleBar from './components/ScaleBar.jsx';
import Missions from './components/Missions.jsx';
import Roles from './components/Roles.jsx';
import SitePlan from './components/SitePlan.jsx';
import Roadmap from './components/Roadmap.jsx';
import Apply from './components/Apply.jsx';
import Footer from './components/Footer.jsx';
import OutreachModal from './components/OutreachModal.jsx';

export default function App() {
  const [outreachOpen, setOutreachOpen] = useState(false);

  return (
    <>
      <Header />
      <Hero />
      <ScaleBar />
      <Missions />
      <Roles />
      <SitePlan />
      <Roadmap onOpenOutreach={() => setOutreachOpen(true)} />
      <Apply />
      <Footer onOpenOutreach={() => setOutreachOpen(true)} />
      <OutreachModal open={outreachOpen} onClose={() => setOutreachOpen(false)} />
    </>
  );
}
