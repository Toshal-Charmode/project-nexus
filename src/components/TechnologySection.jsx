import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { TECHNOLOGY_SHOWCASE } from '../data/nexusData';
import TechVisualizer from './TechVisualizer';

function TechCard({ item, index, featured, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col overflow-hidden rounded-3xl glass-panel transition-all duration-500 hover:border-cyan/40 hover:shadow-[0_24px_80px_rgba(0,229,255,0.1)] ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Subtle Glowing Border Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent transition-colors duration-500 group-hover:border-cyan/30"
      />

      {/* Visual Hardware Stage */}
      <div
        className={`relative overflow-hidden bg-[#06080C] ${
          featured ? 'h-72 sm:h-80 lg:h-full lg:col-span-7' : 'h-64 sm:h-72'
        }`}
      >
        <TechVisualizer type={item.visualType} isHovered={isHovered} />

        {/* Subtle Scanline Effect */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan/10 to-transparent opacity-0 group-hover:opacity-100 animate-scanline"
        />

        {/* Top-Left Hardware Tag */}
        <div className="pointer-events-none absolute top-4 left-4 rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] tracking-[0.22em] text-cyan">
            {item.code}
          </span>
        </div>
      </div>

      {/* Content & Specs */}
      <div
        className={`flex flex-col justify-between p-7 sm:p-9 ${
          featured ? 'lg:col-span-5' : ''
        }`}
      >
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
            {item.subtitle}
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl group-hover:text-cyan transition-colors">
            {item.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {item.description}
          </p>

          {/* Compact Key Spec Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {item.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5"
              >
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                  {spec.label}
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-slate-200">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan transition hover:text-white"
          >
            <Layers className="h-4 w-4" />
            <span>Inspect Architecture</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function TechnologySection({ onOpenContact }) {
  const [selectedTech, setSelectedTech] = useState(null);

  return (
    <section id="technology" className="relative py-24 sm:py-32 bg-[#050505]">
      {/* Ambient Cyan Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.035] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-cyan">
              <span className="h-px w-6 bg-cyan" />
              <span>Proprietary Hardware Stack</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="metallic-text">CYBERNETIC</span>{' '}
              <span className="text-white">TECHNOLOGY</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-slate-400"
          >
            Interactive telemetry visualizers powered by Nexus diagnostic engines. Select any
            subsystem to examine its full architectural specification.
          </motion.p>
        </div>

        {/* Bento Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TECHNOLOGY_SHOWCASE.map((item, idx) => (
            <TechCard
              key={item.id}
              item={item}
              index={idx}
              featured={idx === 0}
              onSelect={setSelectedTech}
            />
          ))}
        </div>
      </div>

      {/* Architecture Inspection Modal */}
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedTech(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl glass-panel border border-cyan/30 p-6 sm:p-8 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
                    {selectedTech.code}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {selectedTech.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  aria-label="Close specification modal"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-cyan/40 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 h-52 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080C]">
                <TechVisualizer type={selectedTech.visualType} isHovered />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {selectedTech.description}
              </p>

              <div className="mt-5 space-y-2.5">
                {selectedTech.highlights.map((hl) => (
                  <div key={hl} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-slate-300 transition hover:bg-white/5"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedTech.title;
                    setSelectedTech(null);
                    onOpenContact(title);
                  }}
                  className="rounded-xl bg-cyan px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_24px_rgba(0,229,255,0.35)] transition hover:shadow-[0_0_32px_rgba(0,229,255,0.55)]"
                >
                  Request Deployment Brief
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
