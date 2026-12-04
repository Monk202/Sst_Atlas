import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Bell, X, Youtube } from 'lucide-react';

export const FloatingChannelBox: React.FC = () => {
  const [minimized, setMinimized] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (minimized) {
    return (
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        onClick={() => setMinimized(false)}
        className="hidden md:inline-flex items-center gap-2 fixed bottom-6 right-5 z-40 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold shadow-lg border border-slate-200 dark:border-slate-700 hover:border-red-300 hover:bg-red-50/40 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <Youtube className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
        <span>Study with Ansul</span>
      </motion.button>
    );
  }

  return (
    <motion.aside
      aria-label="YouTube Channel Box"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:block fixed bottom-6 right-5 z-40 max-w-[275px]"
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xl border border-slate-200 dark:border-slate-700 px-3.5 py-3"
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 flex items-center justify-center shrink-0 mt-0.5">
              <Youtube className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                Channel Name - Study with Ansul
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1 leading-snug">
                <Bell className="w-3 h-3 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                <span>Subscribe this channel for more updates</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize channel box"
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.aside>
  );
};
