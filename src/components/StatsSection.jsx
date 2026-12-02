import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS_DATA } from '../data/nexusData';

function AnimatedCounter({ stat, trigger }) {
  const [display, setDisplay] = useState(() => {
    if (stat.specialFormat) return '00/0';
    return stat.decimals > 0 ? (0).toFixed(stat.decimals) + stat.suffix : '0' + stat.suffix;
  });

  useEffect(() => {
    if (!trigger) return;

    const duration = 1800;
    const startTime = performance.now();

    let rafId;
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      if (stat.specialFormat === '24/7') {
        const hours = Math.round(eased * 24);
        const days = Math.round(eased * 7);
        setDisplay(`${hours}/${days}`);
      } else {
        const current = eased * stat.numericValue;
        const formatted =
          stat.decimals > 0 ? current.toFixed(stat.decimals) : Math.round(current).toString();
        setDisplay(`${formatted}${stat.suffix}`);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [trigger, stat]);

  return <span>{display}</span>;
}

export default function StatsSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <section
      ref={containerRef}
      aria-label="System Telemetry Statistics"
      className="relative py-20 sm:py-24 bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-12 lg:p-14 shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
        >
          {/* Top Metallic Accent Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent"
          />

          {/* Header Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_#00E5FF]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-slate-300">
                Global Telemetry Matrix
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Verified Production Benchmarks
            </span>
          </div>

          {/* Stats Columns */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {STATS_DATA.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className={`relative flex flex-col ${
                  idx !== 0 ? 'md:border-l md:border-white/[0.08] md:pl-8 lg:pl-12' : ''
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.24em] text-cyan/80">
                  {stat.code}
                </span>
                <div className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl cyan-glow-text">
                  <AnimatedCounter stat={stat} trigger={isInView} />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-100">
                  {stat.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {stat.sublabel}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
