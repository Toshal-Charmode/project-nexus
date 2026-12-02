import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CtaSection({ onOpenContact }) {
  return (
    <section className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0D1118] via-[#07090D] to-[#050505] px-6 py-16 text-center sm:px-14 sm:py-24 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
        >
          {/* Atmospheric Volumetric Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full bg-cyan/15 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_20%,transparent_100%)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-cyan" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-cyan">
                Phase IV Enrollment Open
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="metallic-text">THE FUTURE IS</span>{' '}
              <span className="block sm:inline text-white">
                NOT WAITING<span className="text-cyan cyan-glow-text">.</span>
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Become part of the next technological revolution. Schedule a private technical
              briefing with our cybernetic systems architects.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenContact('Phase IV Integration')}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-cyan px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#050505] shadow-[0_0_40px_rgba(0,229,255,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_60px_rgba(0,229,255,0.7)]"
              >
                <span className="relative z-10">Initiate Integration</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
