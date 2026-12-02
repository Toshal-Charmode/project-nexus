import React, { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechnologySection from './components/TechnologySection';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const handleOpenContact = (topic = '') => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-slate-100">
        {/* Top Precision Scroll Progress Line */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan/40 via-cyan to-white shadow-[0_0_10px_#00E5FF]"
        />

        <Navbar onOpenContact={handleOpenContact} />

        <main>
          <HeroSection />
          <AboutSection onOpenContact={handleOpenContact} />
          <TechnologySection onOpenContact={handleOpenContact} />
          <StatsSection />
          <FeaturesSection />
          <CtaSection onOpenContact={handleOpenContact} />
        </main>

        <Footer onOpenContact={handleOpenContact} />

        <ContactModal
          isOpen={contactOpen}
          initialTopic={contactTopic}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
