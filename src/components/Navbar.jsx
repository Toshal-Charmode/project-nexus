import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Radio } from 'lucide-react';
import { NAV_LINKS } from '../data/nexusData';

export function NexusLogo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2L35.5885 11V29L20 38L4.41154 29V11L20 2Z"
        stroke="url(#nexusHexGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M20 7.5L30.8253 13.75V26.25L20 32.5L9.17468 26.25V13.75L20 7.5Z"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
      />
      <path
        d="M14 25.5V14.5L26 25.5V14.5"
        stroke="#00E5FF"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="20" cy="20" r="1.75" fill="#FFFFFF" />
      <defs>
        <linearGradient id="nexusHexGrad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="0.5" stopColor="#94A3B8" />
          <stop offset="1" stopColor="#00E5FF" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`relative flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 transition-all duration-500 ${
            scrolled
              ? 'glass-nav border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'bg-black/25 backdrop-blur-md border border-white/[0.06]'
          }`}
        >
          {/* Left: Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-cyan/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <NexusLogo className="relative h-9 w-9 transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-[0.2em] text-white">
                NEXUS
              </span>
              <span className="font-mono text-[9px] tracking-[0.32em] text-cyan/80">
                CYBERNETICS
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-lg ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.06] border border-white/10"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00E5FF]" />}
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Status + Contact Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-3 py-1.5">
              <Radio className="h-3 w-3 text-cyan animate-pulse" />
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                Core Online
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact('General Inquiry')}
              className="hidden sm:inline-flex group relative items-center gap-2 overflow-hidden rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan transition-all duration-300 hover:bg-cyan hover:text-black hover:shadow-[0_0_24px_rgba(0,229,255,0.45)]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-200 transition hover:border-cyan/40 hover:text-cyan"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="mt-2 rounded-2xl glass-panel p-4 md:hidden shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-cyan/10 text-cyan border border-cyan/25'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] tracking-widest opacity-60">
                        /{link.id.toUpperCase()}
                      </span>
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact('General Inquiry');
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black shadow-[0_0_24px_rgba(0,229,255,0.35)]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
