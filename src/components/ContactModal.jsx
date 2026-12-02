import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Shield } from 'lucide-react';

const TRACKS = [
  'Enterprise Robotics',
  'Neural Intelligence',
  'Human Augmentation',
  'Research Partnership',
];

export default function ContactModal({ isOpen, initialTopic, onClose }) {
  const [track, setTrack] = useState(TRACKS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedCode, setSubmittedCode] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedCode(null);
      if (initialTopic) {
        const match = TRACKS.find((t) =>
          initialTopic.toLowerCase().includes(t.split(' ')[0].toLowerCase())
        );
        if (match) setTrack(match);
        setMessage(`Inquiry regarding: ${initialTopic}`);
      }
    }
  }, [isOpen, initialTopic]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomId = `NX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedCode(randomId);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl glass-panel border border-cyan/30 p-6 sm:p-8 shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Encrypted Transmission</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  Connect With Nexus
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-cyan/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedCode ? (
              <div className="mt-6 rounded-2xl border border-cyan/30 bg-cyan/[0.06] p-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-cyan" />
                <h4 className="mt-4 font-display text-xl font-bold text-white">
                  Transmission Confirmed
                </h4>
                <p className="mt-2 text-sm text-slate-300">
                  Our cybernetic architecture team has logged your request under reference:
                </p>
                <div className="mt-4 inline-block rounded-lg border border-cyan/40 bg-black/60 px-4 py-2 font-mono text-sm font-bold tracking-widest text-cyan">
                  {submittedCode}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 block w-full rounded-xl bg-cyan py-3 text-xs font-bold uppercase tracking-[0.18em] text-black transition hover:shadow-[0_0_24px_rgba(0,229,255,0.45)]"
                >
                  Return To Nexus
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Division
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {TRACKS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTrack(item)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          track === item
                            ? 'border-cyan/60 bg-cyan/15 text-cyan'
                            : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="nexus-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400"
                  >
                    Full Name / Designation
                  </label>
                  <input
                    id="nexus-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Elena Vance"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nexus-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400"
                  >
                    Secure Email
                  </label>
                  <input
                    id="nexus-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vance@orbital-labs.io"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nexus-msg"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400"
                  >
                    Mission Brief
                  </label>
                  <textarea
                    id="nexus-msg"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your integration parameters..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan/60"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-black shadow-[0_0_28px_rgba(0,229,255,0.35)] transition hover:shadow-[0_0_40px_rgba(0,229,255,0.55)]"
                >
                  <span>Transmit Request</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
