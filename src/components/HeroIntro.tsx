import React, { useState } from 'react';
import { ArrowRight, Atom, Bell, BookOpen, Compass, FileText, Search, Youtube } from 'lucide-react';
import { Chapter } from '../types/sst';
import { ALL_CHAPTERS, getBookById } from '../data';
import heroStudyDeskImg from '../assets/images/hero_sst_study_desk_1796378249432.jpg';

interface HeroIntroProps {
  onExploreSST: () => void;
  onExploreScience: () => void;
  onOpenBoardPapers: () => void;
  onOpenMapSkills: () => void;
  onOpenIntro: () => void;
  onQuickJumpChapter: (chapter: Chapter) => void;
}

export const HeroIntro: React.FC<HeroIntroProps> = ({
  onExploreSST,
  onExploreScience,
  onOpenBoardPapers,
  onOpenMapSkills,
  onOpenIntro,
  onQuickJumpChapter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const quickMatches =
    quickSearch.trim().length >= 2
      ? ALL_CHAPTERS.filter(
          (ch) =>
            ch.title.toLowerCase().includes(quickSearch.toLowerCase()) ||
            ch.keyTopics.some((t) =>
              t.toLowerCase().includes(quickSearch.toLowerCase())
            )
        ).slice(0, 6)
      : [];

  return (
    <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 lg:py-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                Class 10th · NCERT CBSE · Social Science (SST) &amp; Science
              </p>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.14] tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
                Class 10 NCERT SST &amp; Science Study Hub
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl">
                This is an educational website for student. Powered by a KVS student. Study all 22 SST chapters and 13 Science NCERT chapters separately — with MCQs, simple point-wise Short &amp; Long Answers, Case-Based passages, and CBSE 2022–2026 Board Papers.
              </p>

              {/* Compact Creator & Channel Info Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Student Creator · Kendriya Vidyalaya
                    </p>
                    <p className="font-editorial text-base sm:text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
                      Ansul Sharma <span className="font-sans text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 ml-1.5">· KV Mandi</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenIntro}
                    className="text-xs font-semibold text-blue-800 dark:text-blue-300 hover:text-blue-950 dark:hover:text-blue-200 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Big Intro
                  </button>
                </div>

                <div className="rounded-xl bg-red-50/50 dark:bg-red-950/30 border border-red-200/90 dark:border-red-900/60 px-4 py-3 flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Youtube className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                      Channel Name - Study with Ansul
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5 flex items-center gap-1 leading-snug">
                      <Bell className="w-3 h-3 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                      <span>Subscribe this channel for more updates</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant Quick-Jump Chapter Search */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Jump directly to any NCERT chapter (e.g., Nationalism, Electricity, Heredity)..."
                  aria-label="Quick search across all Class 10 SST and Science chapters"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />

                {quickMatches.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                    {quickMatches.map((ch) => {
                      const book = getBookById(ch.bookId);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => {
                            setQuickSearch('');
                            onQuickJumpChapter(ch);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                              {book.shortName} · Chapter {ch.chapterNumber}
                            </p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                              {ch.title}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-blue-800 dark:text-blue-300 whitespace-nowrap shrink-0">
                            Open →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreSST}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-700 dark:hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>SST (4 Books)</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreScience}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <Atom className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Science (13 Ch)</span>
              </button>

              <button
                type="button"
                onClick={onOpenBoardPapers}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Board Papers</span>
              </button>

              <button
                type="button"
                onClick={onOpenMapSkills}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <Compass className="w-4 h-4 shrink-0 text-blue-800 dark:text-blue-300" aria-hidden="true" />
                <span>Map Skills (5M)</span>
              </button>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 min-h-[240px] lg:min-h-full">
              {!imgFailed ? (
                <img
                  src={heroStudyDeskImg}
                  alt="Organized Class 10 Social Science study desk with world atlas and historical timeline notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                  <BookOpen className="w-10 h-10 text-blue-800 dark:text-blue-300 mb-3" aria-hidden="true" />
                  <p className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
                    Class 10 NCERT Archive
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5">
                <p className="text-xs font-medium text-slate-200">
                  CBSE Board Preparation Standard
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Point-Wise Board Answers &amp; Direct MCQs Across SST &amp; Science
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curriculum Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              02
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
              Subjects (SST &amp; Science)
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              4 SST Books + Physics, Chem &amp; Bio
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              35
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
              Official Chapters
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              22 SST + 13 Science NCERT chapters
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              4,200+
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
              Point-Wise Questions
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              MCQs, Short, Long &amp; Case-Based
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              2022–2026
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
              CBSE Board Papers
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Year-labelled PYQs &amp; model solutions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
