import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronUp, ChevronDown, GraduationCap, X } from 'lucide-react';

export const FloatingCreatorBadge: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (hidden) {
    return (
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -10, 0] }}
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 0.2 } }
        }
        onClick={() => setHidden(false)}
        className="fixed bottom-4 right-4 lg:right-auto lg:left-5 lg:bottom-8 z-40 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-blue-900 text-white text-xs font-semibold shadow-lg border border-slate-700 dark:border-blue-700 hover:bg-blue-900 transition-colors cursor-pointer"
      >
        Made by Ansul Sharma
      </motion.button>
    );
  }

  return (
    <motion.aside
      aria-label="Website Creator Credit"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-4 lg:right-auto lg:left-5 lg:bottom-8 z-40 max-w-[260px]"
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -16, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-xl bg-slate-900 dark:bg-slate-800 text-white shadow-xl border border-slate-700/90 dark:border-slate-600 overflow-hidden"
      >
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { rotate: [0, -6, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 rounded-lg bg-blue-700/80 border border-blue-500/40 flex items-center justify-center shrink-0"
            >
              <GraduationCap className="w-4 h-4 text-blue-100" aria-hidden="true" />
            </motion.span>
            <div className="min-w-0">
              <p className="text-[11px] text-blue-300 font-medium leading-tight">
                Made by
              </p>
              <p className="font-editorial text-sm font-semibold text-white truncate">
                Ansul Sharma
              </p>
            </div>
            {expanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="Minimize creator card"
            className="p-1 text-slate-400 hover:text-white rounded-md transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="px-3.5 pb-3 pt-2 border-t border-slate-800 dark:border-slate-700 text-xs text-slate-300 space-y-1"
            >
              <p className="font-semibold text-white">School: KV Mandi</p>
              <p className="leading-relaxed text-slate-300">
                This is an educational website for student. Powered by a KVS student.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.aside>
  );
};
