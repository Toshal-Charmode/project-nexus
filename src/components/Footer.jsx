import React, { useState } from 'react';
import { Github, Linkedin, Twitter, Globe, Check } from 'lucide-react';
import { NexusLogo } from './Navbar';
import { NAV_LINKS } from '../data/nexusData';

export default function Footer({ onOpenContact }) {
  const [statusNotice, setStatusNotice] = useState(null);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const triggerNotice = (label) => {
    setStatusNotice(`${label} — All Nexus global nodes operational (v4.8.2)`);
    setTimeout(() => setStatusNotice(null), 3500);
  };

  const socials = [
    { name: 'GitHub', icon: Github, action: () => triggerNotice('Nexus Open Hardware Repo') },
    { name: 'X / Twitter', icon: Twitter, action: () => triggerNotice('Nexus Telemetry Feed') },
    { name: 'LinkedIn', icon: Linkedin, action: () => triggerNotice('Nexus Research Network') },
    { name: 'Global Portal', icon: Globe, action: () => onOpenContact('Global Partnership') },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050505] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, '#home')}
              className="inline-flex items-center gap-3"
            >
              <NexusLogo className="h-9 w-9" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-[0.2em] text-white">
                  NEXUS
                </span>
                <span className="font-mono text-[9px] tracking-[0.32em] text-cyan/80">
                  CYBERNETICS
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Pioneering humanoid robotics, quantum photonic cognition, and clinical-grade
              cybernetic augmentation from Zurich, Tokyo, and Palo Alto.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Systems Nominal // 99.9% Uptime
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-slate-300">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-sm text-slate-400 transition hover:text-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('General Inquiry')}
                  className="text-sm text-slate-400 transition hover:text-cyan"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-slate-300">
              Connect
            </h4>
            <p className="mt-4 text-sm text-slate-400">
              Follow Nexus Cybernetics research dispatches or establish a direct neural-comms channel.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ name, icon: Icon, action }) => (
                <button
                  key={name}
                  type="button"
                  onClick={action}
                  aria-label={name}
                  title={name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>

            {statusNotice && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-1.5 font-mono text-[11px] text-cyan">
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>{statusNotice}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row">
          <p className="font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} NEXUS CYBERNETICS INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6 font-mono text-[11px] text-slate-500">
            <button
              type="button"
              onClick={() => triggerNotice('ISO-27001 & Neural Safety Certified')}
              className="transition hover:text-slate-300"
            >
              SAFETY PROTOCOL
            </button>
            <button
              type="button"
              onClick={() => triggerNotice('Zero-Telemetry Privacy Guarantee')}
              className="transition hover:text-slate-300"
            >
              NEURAL PRIVACY
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
