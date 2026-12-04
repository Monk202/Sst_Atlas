import React, { useState } from 'react';
import { Eye, EyeOff, FileText } from 'lucide-react';
import { BoardYear } from '../types/sst';
import { CBSE_BOARD_PAPERS, getBookById } from '../data';
import { PointWiseAnswerBox } from './PointWiseAnswerBox';

export const BoardPapersArchive: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<BoardYear>(2026);
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const paper =
    CBSE_BOARD_PAPERS.find((p) => p.year === selectedYear) ?? CBSE_BOARD_PAPERS[0];

  const availableSections = Array.from(
    new Set(paper.questions.map((q) => q.section))
  );

  const visibleQuestions =
    sectionFilter === 'all'
      ? paper.questions
      : paper.questions.filter((q) => q.section === sectionFilter);

  const toggleAnswer = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            CBSE Class 10th Archive · Year-Labelled Board Papers
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mt-1">
            Social Science Board Question Papers (2022–2026)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
            Browse solved CBSE Class 10 Social Science board papers from 2022 to 2026, complete with section breakdowns, chapter tags, and marking-scheme solutions.
          </p>
        </div>

        {/* Year Selector Tabs */}
        <div
          role="tablist"
          aria-label="Board Paper Year"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
        >
          {CBSE_BOARD_PAPERS.map((bp) => {
            const active = bp.year === selectedYear;
            return (
              <button
                key={bp.year}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedYear(bp.year);
                  setSectionFilter('all');
                  setRevealedKeys({});
                  setShowAllAnswers(false);
                }}
                className={`font-mono px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  active
                    ? 'bg-blue-800 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {bp.year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Paper Header & Filters */}
      <div className="py-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <FileText className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{paper.paperCode}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Duration: {paper.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Max Marks: {paper.maxMarks}</span>
          </div>
          <h3 className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
            {paper.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{paper.patternNote}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAllAnswers((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-blue-700 dark:hover:border-blue-500 rounded-lg self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showAllAnswers ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide All Solutions</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reveal All Solutions</span>
            </>
          )}
        </button>
      </div>

      {/* Section Filter */}
      <div className="py-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSectionFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            sectionFilter === 'all'
              ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          All Sections ({paper.questions.length})
        </button>
        {availableSections.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSectionFilter(sec)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sectionFilter === sec
                ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Question List */}
      <div className="space-y-4">
        {visibleQuestions.map((q) => {
          const itemKey = `${paper.year}-${q.qNo}`;
          const isRevealed = showAllAnswers || !!revealedKeys[itemKey];
          const bookInfo = getBookById(q.bookId);

          return (
            <article
              key={itemKey}
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                    {q.qNo}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-900 dark:text-slate-100 font-semibold tabular-nums">
                    {paper.year} Paper
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{q.section}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {bookInfo.shortName}: {q.chapterTitle}
                  </span>
                </div>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                </span>
              </div>

              <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.question}
              </p>

              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                  {q.options.map((opt, i) => (
                    <div
                      key={opt}
                      className="px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
                    >
                      <span className="font-mono font-semibold text-slate-500 dark:text-slate-400 mr-2">
                        ({String.fromCharCode(65 + i)})
                      </span>
                      {opt}
                    </div>
                  ))}
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => toggleAnswer(itemKey)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hide Solution</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Show Marking Scheme Solution</span>
                    </>
                  )}
                </button>

                {isRevealed && (
                  <PointWiseAnswerBox
                    text={q.answer}
                    title="Board Solution (In Simple Points)"
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
