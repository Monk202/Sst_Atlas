import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { BoardYear, Chapter, QuestionFormat } from '../types/sst';
import { getBookById, getChaptersByBook } from '../data';
import { PointWiseAnswerBox } from './PointWiseAnswerBox';

interface ChapterWorkspaceProps {
  chapter: Chapter;
  initialTab?: QuestionFormat;
  onBackToChapters: () => void;
  onSelectChapter: (chapter: Chapter) => void;
}

const BOARD_YEARS: BoardYear[] = [2026, 2025, 2024, 2023, 2022];
const PAGE_SIZE = 10;

export const ChapterWorkspace: React.FC<ChapterWorkspaceProps> = ({
  chapter,
  initialTab = 'pyq',
  onBackToChapters,
  onSelectChapter,
}) => {
  const book = getBookById(chapter.bookId);
  const siblingChapters = getChaptersByBook(chapter.bookId);
  const currentIdx = siblingChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIdx > 0 ? siblingChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < siblingChapters.length - 1
      ? siblingChapters[currentIdx + 1]
      : null;

  const [activeTab, setActiveTab] = useState<QuestionFormat>(initialTab);
  const [selectedYear, setSelectedYear] = useState<BoardYear | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [showAllInTab, setShowAllInTab] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});

  useEffect(() => {
    setActiveTab(initialTab);
    setPage(1);
    setSearchTerm('');
    setShowAllInTab(false);
  }, [chapter.id, initialTab]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Aggregate all PYQs in this chapter across MCQ, Short, Long, and Case-Based
  const pyqItems = useMemo(() => {
    type PyqEntry = {
      id: string;
      year: BoardYear;
      setCode: string;
      formatLabel: string;
      marks: number;
      question: string;
      passage?: string;
      answerLines: string[];
      options?: string[];
    };

    const list: PyqEntry[] = [];

    chapter.mcqs.forEach((q) => {
      if (q.year) {
        list.push({
          id: `pyq-${q.id}`,
          year: q.year,
          setCode: q.setCode ?? `CBSE ${q.year}`,
          formatLabel: q.isAssertionReason ? 'Assertion-Reason MCQ' : 'MCQ',
          marks: 1,
          question: q.question,
          options: q.options,
          answerLines: [
            `Correct Option: (${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`,
            q.explanation,
          ],
        });
      }
    });

    chapter.shortAnswers.forEach((q) => {
      if (q.year) {
        list.push({
          id: `pyq-${q.id}`,
          year: q.year,
          setCode: q.setCode ?? `CBSE ${q.year}`,
          formatLabel: 'Short Answer',
          marks: q.marks,
          question: q.question,
          answerLines: q.answerPoints,
        });
      }
    });

    chapter.longAnswers.forEach((q) => {
      if (q.year) {
        list.push({
          id: `pyq-${q.id}`,
          year: q.year,
          setCode: q.setCode ?? `CBSE ${q.year}`,
          formatLabel: 'Long Answer',
          marks: q.marks,
          question: q.question,
          answerLines: q.answerPoints,
        });
      }
    });

    chapter.caseBased.forEach((q) => {
      if (q.year) {
        list.push({
          id: `pyq-${q.id}`,
          year: q.year,
          setCode: q.setCode ?? `CBSE ${q.year}`,
          formatLabel: 'Case-Based',
          marks: 4,
          question: q.title,
          passage: q.passage,
          answerLines: q.subQuestions.map(
            (sub) => `${sub.label} ${sub.question} (${sub.marks}M) — Answer: ${sub.answer}`
          ),
        });
      }
    });

    return list.sort((a, b) => b.year - a.year || a.marks - b.marks);
  }, [chapter]);

  const query = searchTerm.trim().toLowerCase();

  const filteredPyqs = pyqItems.filter(
    (item) =>
      (selectedYear === 'all' || item.year === selectedYear) &&
      (!query ||
        item.question.toLowerCase().includes(query) ||
        (item.passage?.toLowerCase().includes(query) ?? false))
  );

  const filteredMcqs = chapter.mcqs.filter(
    (q) =>
      !query ||
      q.question.toLowerCase().includes(query) ||
      q.explanation.toLowerCase().includes(query)
  );

  const filteredShorts = chapter.shortAnswers.filter(
    (q) =>
      !query ||
      q.question.toLowerCase().includes(query) ||
      q.topicTag.toLowerCase().includes(query)
  );

  const filteredLongs = chapter.longAnswers.filter(
    (q) =>
      !query ||
      q.question.toLowerCase().includes(query) ||
      q.topicTag.toLowerCase().includes(query)
  );

  const filteredCases = chapter.caseBased.filter(
    (q) =>
      !query ||
      q.title.toLowerCase().includes(query) ||
      q.passage.toLowerCase().includes(query)
  );

  const activeListLength =
    activeTab === 'pyq'
      ? filteredPyqs.length
      : activeTab === 'mcq'
        ? filteredMcqs.length
        : activeTab === 'short'
          ? filteredShorts.length
          : activeTab === 'long'
            ? filteredLongs.length
            : filteredCases.length;

  const totalPages = Math.max(1, Math.ceil(activeListLength / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  function paginate<T>(arr: T[]): { items: T[]; startIndex: number } {
    if (showAllInTab) {
      return { items: arr, startIndex: 0 };
    }
    const start = (safePage - 1) * PAGE_SIZE;
    return { items: arr.slice(start, start + PAGE_SIZE), startIndex: start };
  }

  const mcqAnsweredCount = chapter.mcqs.filter(
    (m) => mcqSelections[m.id] !== undefined
  ).length;
  const mcqCorrectCount = chapter.mcqs.filter(
    (m) => mcqSelections[m.id] === m.correctIndex
  ).length;
  const mcqPercent =
    chapter.mcqs.length > 0
      ? Math.round((mcqAnsweredCount / chapter.mcqs.length) * 100)
      : 0;

  const tabs: { id: QuestionFormat; label: string; count: number }[] = [
    { id: 'pyq', label: 'PYQs (2022–2026)', count: pyqItems.length },
    { id: 'mcq', label: 'MCQs (1M)', count: chapter.mcqs.length },
    { id: 'short', label: 'Short Answer (2M/3M)', count: chapter.shortAnswers.length },
    { id: 'long', label: 'Long Answer (5M)', count: chapter.longAnswers.length },
    { id: 'case', label: 'Case-Based (4M)', count: chapter.caseBased.length },
  ];

  const handleSwitchTab = (tab: QuestionFormat) => {
    setActiveTab(tab);
    setPage(1);
    setShowAllInTab(false);
  };

  const handleSwitchChapter = (target: Chapter) => {
    setRevealedIds({});
    setMcqSelections({});
    setSelectedYear('all');
    setSearchTerm('');
    setPage(1);
    onSelectChapter(target);
  };

  const pagedPyqs = paginate(filteredPyqs);
  const pagedMcqs = paginate(filteredMcqs);
  const pagedShorts = paginate(filteredShorts);
  const pagedLongs = paginate(filteredLongs);
  const pagedCases = paginate(filteredCases);

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
      {/* Breadcrumb & Chapter Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={onBackToChapters}
            className="inline-flex items-center gap-1.5 font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {book.shortName}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 dark:text-slate-100 font-medium">
            Ch {chapter.chapterNumber}: {chapter.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {prevChapter && (
            <button
              type="button"
              onClick={() => handleSwitchChapter(prevChapter)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ch {prevChapter.chapterNumber}</span>
            </button>
          )}
          {nextChapter && (
            <button
              type="button"
              onClick={() => handleSwitchChapter(nextChapter)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ch {nextChapter.chapterNumber}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Chapter Overview */}
      <div className="py-6 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{book.subjectName}</span>
            <span aria-hidden="true">·</span>
            <span>{book.ncertBookTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Chapter {String(chapter.chapterNumber).padStart(2, '0')}
            </span>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mt-1.5">
            {chapter.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed max-w-3xl">
            {chapter.summary}
          </p>
        </div>

        <div className="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5">
          <p className="text-xs font-semibold text-slate-900 dark:text-white mb-2.5">
            Key NCERT Revision Topics
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {chapter.keyTopics.map((topic, i) => (
              <li key={topic} className="flex items-start gap-2">
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums">
                  0{i + 1}.
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Format Tabs + Question Search */}
      <div className="py-5 space-y-4">
        <div
          role="tablist"
          aria-label="Question Formats"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSwitchTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-blue-300 font-semibold shadow-xs border border-slate-200 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              placeholder="Search questions or topics in this chapter..."
              aria-label="Search questions in chapter"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>

          {activeListLength > PAGE_SIZE && (
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono tabular-nums">
                Showing {showAllInTab ? activeListLength : `${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, activeListLength)}`} of {activeListLength}
              </span>
              <button
                type="button"
                onClick={() => setShowAllInTab((prev) => !prev)}
                className="font-semibold text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showAllInTab ? 'Paginate (10/page)' : `View All ${activeListLength}`}
              </button>
            </div>
          )}
        </div>
      </div>

      <motion.div
        key={`${chapter.id}-${activeTab}-${safePage}-${showAllInTab}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16 }}
      >
        {/* TAB 1: PYQs (2022–2026) */}
        {activeTab === 'pyq' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
                  CBSE Board Previous Year Questions (2022–2026)
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Filter by exam year to review board questions and CBSE marking-scheme answers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear('all');
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedYear === 'all'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  All Years
                </button>
                {BOARD_YEARS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setSelectedYear(yr);
                      setPage(1);
                    }}
                    className={`font-mono px-3 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedYear === yr
                        ? 'bg-blue-800 dark:bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {pagedPyqs.items.length === 0 ? (
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-600 dark:text-slate-400">
                No matching PYQs found for your current filter.
              </div>
            ) : (
              <div className="space-y-4">
                {pagedPyqs.items.map((item, idx) => {
                  const isOpen = !!revealedIds[item.id];
                  return (
                    <article
                      key={item.id}
                      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <div className="flex flex-wrap items-center gap-2 font-medium">
                          <span className="font-mono text-blue-800 dark:text-blue-400 font-semibold tabular-nums">
                            PYQ {pagedPyqs.startIndex + idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                            CBSE {item.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.setCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.formatLabel}</span>
                        </div>
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                          {item.marks} {item.marks === 1 ? 'Mark' : 'Marks'}
                        </span>
                      </div>

                      {item.passage && (
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {item.passage}
                        </div>
                      )}

                      <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                        {item.question}
                      </p>

                      {item.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                          {item.options.map((opt, optIdx) => (
                            <div
                              key={opt}
                              className="px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
                            >
                              <span className="font-mono font-semibold text-slate-500 dark:text-slate-400 mr-2">
                                ({String.fromCharCode(65 + optIdx)})
                              </span>
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      <div>
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {isOpen ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Hide Board Answer</span>
                              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>View CBSE Marking Scheme Answer</span>
                              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            </>
                          )}
                        </button>

                        {isOpen && (
                          <PointWiseAnswerBox
                            points={item.answerLines}
                            title="Board Answer (In Points)"
                          />
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Interactive Chapter MCQs (45+ Questions) */}
        {activeTab === 'mcq' && (
          <div className="space-y-5">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span>Chapter MCQ Progress</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                    {mcqCorrectCount} Correct · {mcqAnsweredCount}/{chapter.mcqs.length} Attempted ({mcqPercent}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-200"
                    style={{ width: `${mcqPercent}%` }}
                  />
                </div>
              </div>

              {mcqAnsweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setMcqSelections({})}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 rounded-lg cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset MCQs</span>
                </button>
              )}
            </div>

            <div className="space-y-4">
              {pagedMcqs.items.map((mcq, index) => {
                const chosen = mcqSelections[mcq.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === mcq.correctIndex;

                return (
                  <article
                    key={mcq.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-2 font-medium">
                        <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                          MCQ {String(pagedMcqs.startIndex + index + 1).padStart(2, '0')}
                        </span>
                        {mcq.isAssertionReason && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Assertion–Reason</span>
                          </>
                        )}
                        {mcq.year && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              CBSE {mcq.year} ({mcq.setCode})
                            </span>
                          </>
                        )}
                      </div>
                      <span className="font-mono tabular-nums">1 Mark</span>
                    </div>

                    <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                      {mcq.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {mcq.options.map((opt, optIndex) => {
                        const isPicked = chosen === optIndex;
                        const isRightOption = optIndex === mcq.correctIndex;

                        let btnStyle =
                          'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-700 dark:hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                        if (isAnswered) {
                          if (isRightOption) {
                            btnStyle =
                              'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-medium';
                          } else if (isPicked && !isRightOption) {
                            btnStyle = 'bg-rose-50 dark:bg-rose-950/50 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                          } else {
                            btnStyle = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setMcqSelections((prev) => ({
                                ...prev,
                                [mcq.id]: optIndex,
                              }))
                            }
                            className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors duration-150 flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
                          >
                            <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                              ({String.fromCharCode(65 + optIndex)})
                            </span>
                            <span className="flex-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-lg p-4 border text-sm space-y-1.5 ${
                          isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-semibold">
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                              <span>Correct Answer</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" aria-hidden="true" />
                              <span>
                                Incorrect — Correct option is ({String.fromCharCode(65 + mcq.correctIndex)})
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{mcq.explanation}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: Short Answer Questions (40+ Questions) */}
        {activeTab === 'short' && (
          <div className="space-y-4">
            {pagedShorts.items.map((q, idx) => {
              const isOpen = !!revealedIds[q.id];
              return (
                <article
                  key={q.id}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-2 font-medium">
                      <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                        SA {String(pagedShorts.startIndex + idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topicTag}</span>
                      {q.year && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                            CBSE {q.year} ({q.setCode})
                          </span>
                        </>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      {q.marks} Marks
                    </span>
                  </div>

                  <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.question}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isOpen ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hide Answer Points</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Show Point-Wise Answer</span>
                        </>
                      )}
                    </button>

                    {isOpen && (
                      <PointWiseAnswerBox
                        points={q.answerPoints}
                        title="Answer in Simple Points"
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 4: Long Answer Questions (40+ Questions) */}
        {activeTab === 'long' && (
          <div className="space-y-4">
            {pagedLongs.items.map((q, idx) => {
              const isOpen = !!revealedIds[q.id];
              return (
                <article
                  key={q.id}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-2 font-medium">
                      <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                        LA {String(pagedLongs.startIndex + idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topicTag}</span>
                      {q.year && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                            CBSE {q.year} ({q.setCode})
                          </span>
                        </>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      5 Marks
                    </span>
                  </div>

                  <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.question}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isOpen ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hide 5-Point Answer</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Show 5-Point Board Solution</span>
                        </>
                      )}
                    </button>

                    {isOpen && (
                      <PointWiseAnswerBox
                        points={q.answerPoints}
                        title="5-Point Board Answer (Simple Language)"
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 5: Case-Based Questions (40+ Questions) */}
        {activeTab === 'case' && (
          <div className="space-y-5">
            {pagedCases.items.map((cb, idx) => {
              const isOpen = !!revealedIds[cb.id];
              return (
                <article
                  key={cb.id}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-2 font-medium">
                      <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                        Case {String(pagedCases.startIndex + idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cb.title}</span>
                      {cb.year && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                            CBSE {cb.year} ({cb.setCode})
                          </span>
                        </>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                      4 Marks (1+1+2)
                    </span>
                  </div>

                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 sm:p-5 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
                    {cb.passage}
                  </div>

                  <div className="space-y-3">
                    {cb.subQuestions.map((sub) => (
                      <div
                        key={sub.label}
                        className="pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 mr-2">
                              {sub.label}
                            </span>
                            {sub.question}
                          </p>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                            {sub.marks}M
                          </span>
                        </div>
                        {isOpen && (
                          <PointWiseAnswerBox
                            text={sub.answer}
                            title={`Answer ${sub.label}`}
                            compact
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleReveal(cb.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:text-blue-950 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isOpen ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hide Sub-Question Answers</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reveal All Sub-Question Answers</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Clean Pagination Controls */}
      {!showAllInTab && totalPages > 1 && (
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous 10</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => {
                  setPage(pageNum);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className={`font-mono w-8 h-8 text-xs font-semibold rounded-lg tabular-nums transition-colors cursor-pointer ${
                  pageNum === safePage
                    ? 'bg-blue-800 dark:bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {pageNum}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Next 10</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};
