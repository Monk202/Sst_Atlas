import React from 'react';
import { BookOpen, GraduationCap, Layers } from 'lucide-react';

interface AboutSectionProps {
  onStartStudying: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onStartStudying }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200 dark:border-slate-800 max-w-3xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Student Initiative · Kendriya Vidyalaya Mandi
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mt-1">
          About This Educational Platform
        </h2>
        <p className="text-base text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
          This is an educational website for student. Powered by a KVS student. Built by{' '}
          <span className="font-semibold text-slate-900 dark:text-white">Ansul Sharma</span> of{' '}
          <span className="font-semibold text-slate-900 dark:text-white">KV Mandi</span> to help Class 10th CBSE students revise every NCERT Social Science &amp; Science chapter cleanly without distraction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <GraduationCap className="w-6 h-6 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h3 className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
            Student Creator
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Designed and compiled by <span className="font-semibold">Ansul Sharma</span> (Student,{' '}
            <span className="font-semibold">KV Mandi</span>) · Channel:{' '}
            <span className="font-semibold">Study with Ansul</span>.
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <BookOpen className="w-6 h-6 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h3 className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
            SST &amp; Science NCERT
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Covers all 22 SST chapters across History, Geography, Civics, and Economics, plus all 13 rationalised Science chapters across Chemistry, Biology, and Physics.
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <Layers className="w-6 h-6 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h3 className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
            CBSE 2022–2026 Format
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Every chapter includes year-labelled Board PYQs (2022–2026), direct 1-mark MCQs, and simple point-wise Short, Long, and Case-Based solutions.
          </p>
        </div>
      </div>

      {/* CBSE Class 10 SST Blueprint Table */}
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
              CBSE Class 10 Social Science Marks Distribution (80 Marks Theory)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Equal 20-mark weightage across all four NCERT textbooks + 20 marks Internal Assessment.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartStudying}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 rounded-lg whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Go to Chapters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <th className="py-3.5 px-6">Subject</th>
                <th className="py-3.5 px-6">Official NCERT Textbook</th>
                <th className="py-3.5 px-6 text-right">Chapters</th>
                <th className="py-3.5 px-6 text-right">Board Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              <tr>
                <td className="py-3.5 px-6 font-semibold">History</td>
                <td className="py-3.5 px-6">India and the Contemporary World – II</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">5</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">20 (18 + 2 Map)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold">Geography</td>
                <td className="py-3.5 px-6">Contemporary India – II</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">7</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">20 (17 + 3 Map)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold">Political Science (Civics)</td>
                <td className="py-3.5 px-6">Democratic Politics – II</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">5</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">20</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold">Economics</td>
                <td className="py-3.5 px-6">Understanding Economic Development</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">5</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">20</td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold">Science</td>
                <td className="py-3.5 px-6">Science — Textbook for Class X (Chem, Bio, Phy)</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">13</td>
                <td className="py-3.5 px-6 text-right font-mono tabular-nums">80 (25+30+25)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
