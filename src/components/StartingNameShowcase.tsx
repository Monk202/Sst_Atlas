import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Bell, Compass, FileText, GraduationCap, Youtube } from 'lucide-react';

interface StartingNameShowcaseProps {
  onEnterSite: () => void;
  onOpenPapers: () => void;
  onOpenMaps: () => void;
}

export const StartingNameShowcase: React.FC<StartingNameShowcaseProps> = ({
  onEnterSite,
  onOpenPapers,
  onOpenMaps,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEnterSite();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onEnterSite]);

  return (
    <section
      aria-label="Welcome Creator Showcase"
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-white flex flex-col justify-between px-5 sm:px-10 py-6 sm:py-8"
    >
      {/* Continuous ambient background glow & orbital geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: ['-8%', '8%', '-8%'],
                  y: ['-6%', '6%', '-6%'],
                  scale: [1, 1.12, 1],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-[110px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: ['8%', '-10%', '8%'],
                  y: ['6%', '-8%', '6%'],
                  scale: [1.08, 0.96, 1.08],
                }
          }
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/15 blur-[120px]"
        />

        {/* Subtle rotating architectural ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] rounded-full border border-white/[0.06]"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full border border-dashed border-blue-400/15"
        />
      </div>

      {/* Top Header Strip */}
      <header className="relative z-10 max-w-[1200px] w-full mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 font-medium">
          <GraduationCap className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
          <span>Class 10th NCERT CBSE · Social Science (SST)</span>
        </div>

        <button
          type="button"
          onClick={onEnterSite}
          className="px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          Skip to Study Hub →
        </button>
      </header>

      {/* Center Hero: Huge Full-Time Animated Name Showcase */}
      <div className="relative z-10 max-w-[1100px] w-full mx-auto my-auto py-12 flex flex-col items-center text-center">
        <motion.p
          animate={prefersReducedMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-xs sm:text-sm uppercase tracking-[0.28em] text-blue-300 font-semibold mb-4"
        >
          Created &amp; Presented By
        </motion.p>

        {/* Full-Time Kinetic Floating + Shimmering Name */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -8, 0],
                  scale: [1, 1.018, 1],
                }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <motion.h1
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }
            }
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            style={{
              backgroundImage:
                'linear-gradient(110deg, #ffffff 0%, #93c5fd 28%, #fde68a 52%, #60a5fa 76%, #ffffff 100%)',
              backgroundSize: '220% 220%',
            }}
            className="font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-bold tracking-tight leading-[1.03] bg-clip-text text-transparent select-none px-2"
          >
            ANSUL SHARMA
          </motion.h1>

          {/* Animated Horizon Accent Bar */}
          <div className="relative h-1 w-48 sm:w-80 mx-auto mt-5 rounded-full bg-slate-800 overflow-hidden">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: ['-100%', '200%'] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-400 via-amber-300 to-blue-500"
            />
          </div>
        </motion.div>

        {/* School & Channel Identity */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-7 space-y-3 max-w-2xl"
        >
          <p className="text-lg sm:text-2xl font-editorial font-semibold text-slate-100">
            KV Mandi <span className="text-slate-500 mx-2">·</span> Kendriya Vidyalaya Student
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            This is an educational website for student. Powered by a KVS student.
          </p>

          <div className="pt-2 inline-flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-slate-200 border border-slate-800 bg-slate-900/80 rounded-xl px-4 py-2.5">
            <Youtube className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-white">Channel Name - Study with Ansul</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Bell className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span>Subscribe this channel for more updates</span>
            </span>
          </div>
        </motion.div>

        {/* Primary Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onEnterSite}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-white hover:bg-blue-50 rounded-xl shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span>Enter Class 10 SST Atlas</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenPapers}
            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <FileText className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
            <span>2022–2026 Papers</span>
          </button>

          <button
            type="button"
            onClick={onOpenMaps}
            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Compass className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Map Skills (5M)</span>
          </button>
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <footer className="relative z-10 max-w-[1200px] w-full mx-auto pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <span>SST (22 Chapters) &amp; Science (13 Chapters) · Class 10 NCERT</span>
        <span className="font-mono tabular-nums">4,200+ Point-Wise Questions · Board Papers 2022–2026</span>
      </footer>
    </section>
  );
};
