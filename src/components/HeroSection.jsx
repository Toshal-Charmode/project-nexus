import React, { useRef, Suspense, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Cpu, ShieldCheck, Activity } from 'lucide-react';

const CyborgCanvas = lazy(() => import('./CyborgCanvas'));

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax transformations
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const cyborgY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#050505] pt-28 pb-16 lg:pt-24 lg:pb-12"
    >
      {/* Atmospheric Radial Gradients & Grid */}
      <motion.div
        style={{ scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-grid-subtle bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-[8%] h-[620px] w-[620px] rounded-full bg-cyan/[0.08] blur-[160px]" />
        <div className="absolute top-1/3 right-1/4 h-[380px] w-[380px] rounded-full bg-slate-400/[0.04] blur-[120px]" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Typography & CTAs */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Telemetry Tag */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300">
                Nexus Cybernetics // Gen-IV Synthesis
              </span>
            </motion.div>

            {/* Massive Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.65rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-6xl md:text-7xl xl:text-[5.25rem]"
            >
              <span className="block metallic-text">HUMANITY.</span>
              <span className="mt-1 block text-white">
                REDEFINED<span className="text-cyan cyan-glow-text">.</span>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg md:text-xl"
            >
              Engineering the next evolution of intelligence. We unite titanium-grade robotics,
              photonic neural architectures, and precision biomechanical augmentation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: 'easeOut' }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('technology')}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-cyan px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#050505] shadow-[0_0_32px_rgba(0,229,255,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(0,229,255,0.55)]"
              >
                <span className="relative z-10">Explore Technology</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan/50 hover:bg-cyan/[0.06] hover:text-white"
              >
                <span>Discover More</span>
                <ChevronDown className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </motion.div>

            {/* Micro-Telemetry Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-cyan">
                  <Cpu className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] tracking-widest text-slate-400">CORE</span>
                </div>
                <span className="font-mono text-sm font-semibold text-white">NX-9 Photonic</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-cyan">
                  <Activity className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] tracking-widest text-slate-400">LATENCY</span>
                </div>
                <span className="font-mono text-sm font-semibold text-white">0.18 ms</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-cyan">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] tracking-widest text-slate-400">SHIELD</span>
                </div>
                <span className="font-mono text-sm font-semibold text-white">AES-512 PQ</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: 3D Futuristic Humanoid Cyborg */}
          <motion.div
            style={{ y: cyborgY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[430px] sm:h-[520px] lg:h-[620px] w-full"
          >
            {/* Outer Precision HUD Frame */}
            <div className="relative h-full w-full rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.03] via-transparent to-cyan/[0.03] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
              {/* Atmospheric Glow Behind 3D Model */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-64 w-64 rounded-full bg-cyan/15 blur-[95px]" />
              </div>

              {/* Corner Reticles */}
              <span className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-cyan/60" />
              <span className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-cyan/60" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-cyan/60" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-cyan/60" />

              {/* Top HUD Readout */}
              <div className="pointer-events-none absolute top-5 left-6 right-6 z-20 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                  UNIT // VALKYRIE-09
                </span>
                <span className="hidden sm:inline text-cyan/80">DRAG TO INSPECT 3D MODEL</span>
              </div>

              {/* Interactive 3D Cyborg Canvas */}
              <div className="relative z-10 h-full w-full">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                      <div className="h-12 w-12 animate-spin rounded-full border-2 border-cyan/20 border-t-cyan" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/80">
                        Initializing 3D Core...
                      </span>
                    </div>
                  }
                >
                  <CyborgCanvas />
                </Suspense>
              </div>

              {/* Bottom HUD Telemetry Strip */}
              <div className="pointer-events-none absolute bottom-5 left-6 right-6 z-20 flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/55 px-4 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-slate-400">
                    NEURAL SYNC
                  </span>
                  <span className="font-mono text-xs font-semibold text-cyan">99.94%</span>
                </div>
                <div className="h-3 w-px bg-white/10" />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-slate-400">
                    CORE TEMP
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-200">28.4°K</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-slate-500 transition hover:text-cyan"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan/70 to-transparent" />
      </motion.button>
    </section>
  );
}
