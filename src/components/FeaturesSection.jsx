import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Compass, ShieldAlert, Check } from 'lucide-react';
import { FEATURES_DATA } from '../data/nexusData';

const FEATURE_ICONS = {
  'intelligent-systems': Cpu,
  'cybernetic-integration': Network,
  'autonomous-technology': Compass,
  'advanced-protection': ShieldAlert,
};

export default function FeaturesSection() {
  const [activeId, setActiveId] = useState(FEATURES_DATA[0].id);

  return (
    <section id="features" className="relative py-24 sm:py-32 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-cyan">
              <span className="h-px w-6 bg-cyan" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="metallic-text">ENGINEERED FOR</span>{' '}
              <span className="text-white">SUPREMACY</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-slate-400"
          >
            Every Nexus deployment integrates four foundational defense and intelligence layers
            designed to perform without interruption in extreme operational environments.
          </motion.p>
        </div>

        {/* Interactive 4-Pillar Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURES_DATA.map((feature, idx) => {
            const Icon = FEATURE_ICONS[feature.id] || Cpu;
            const isActive = activeId === feature.id;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                onMouseEnter={() => setActiveId(feature.id)}
                onClick={() => setActiveId(feature.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(feature.id);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl p-7 sm:p-8 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                  isActive
                    ? 'glass-panel border-cyan/45 shadow-[0_16px_56px_rgba(0,229,255,0.1)]'
                    : 'glass-panel hover:border-white/20'
                }`}
              >
                {/* Active Accent Bar */}
                <div
                  className={`absolute top-0 left-0 h-full w-1 transition-all duration-300 ${
                    isActive ? 'bg-cyan shadow-[0_0_16px_#00E5FF]' : 'bg-transparent'
                  }`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isActive
                          ? 'border-cyan/60 bg-cyan/15 text-cyan shadow-[0_0_24px_rgba(0,229,255,0.25)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 group-hover:text-cyan'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.24em] text-slate-500">
                        {feature.code}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm font-medium text-slate-200">{feature.summary}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.detail}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {feature.metrics.map((metric) => (
                    <span
                      key={metric}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[11px] transition-colors ${
                        isActive
                          ? 'border-cyan/30 bg-cyan/[0.07] text-cyan'
                          : 'border-white/[0.08] bg-white/[0.02] text-slate-400'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      {metric}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
