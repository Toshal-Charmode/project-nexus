import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, Zap, ArrowUpRight } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/nexusData';

const ICONS = {
  robotics: Bot,
  neural: BrainCircuit,
  augmentation: Zap,
};

function PillarCard({ pillar, index, onExplore }) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const Icon = ICONS[pillar.id] || Bot;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass-panel p-7 sm:p-8 transition-all duration-500 hover:border-cyan/35 hover:shadow-[0_20px_60px_rgba(0,229,255,0.08)]"
    >
      {/* Dynamic Cursor Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 229, 255, 0.11), transparent 70%)`,
        }}
      />

      {/* Top Row: Index + Icon */}
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.24em] text-slate-500">
            {pillar.index} // {pillar.tag}
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan transition-all duration-300 group-hover:border-cyan/50 group-hover:bg-cyan/10 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.25)]">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <h3 className="mt-7 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-cyan">
          {pillar.title}
        </h3>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
          {pillar.description}
        </p>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 mt-8 flex items-end justify-between border-t border-white/[0.07] pt-5">
        <div>
          <div className="font-mono text-2xl font-bold tracking-tight text-white">
            {pillar.metric}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            {pillar.metricLabel}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onExplore(pillar.title)}
          aria-label={`Learn more about ${pillar.title}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 group-hover:border-cyan/40 group-hover:bg-cyan group-hover:text-black"
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

export default function AboutSection({ onOpenContact }) {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      {/* Subtle Top Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-cyan">
              <span className="h-px w-6 bg-cyan" />
              <span>About Nexus Cybernetics</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="metallic-text">BEYOND HUMAN</span>{' '}
              <span className="text-white">LIMITS</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-slate-400">
              Founded by frontier neuro-engineers and quantum roboticists,{' '}
              <span className="font-medium text-slate-200">Nexus Cybernetics</span> builds the
              hardware and cognitive infrastructure that bridges biological resilience with
              machine precision. Every joint, sensor, and synaptic circuit is calibrated for
              zero-compromise longevity.
            </p>
          </motion.div>
        </div>

        {/* Three Feature Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <PillarCard
              key={pillar.id}
              pillar={pillar}
              index={idx}
              onExplore={(topic) => onOpenContact(topic)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
