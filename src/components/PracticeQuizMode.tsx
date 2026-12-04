import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import { BookId } from '../types/sst';
import { ALL_BOOKS, ALL_CHAPTERS, getBookById, getChaptersByBook } from '../data';

const PAGE_SIZE = 10;

export const PracticeQuizMode: React.FC = () => {
  const [bookFilter, setBookFilter] = useState<BookId | 'all'>('history');
  const [chapterIdFilter, setChapterIdFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const availableChapters = useMemo(() => {
    if (bookFilter === 'all') return ALL_CHAPTERS;
    return getChaptersByBook(bookFilter);
  }, [bookFilter]);

  const quizPool = useMemo(() => {
    const chapters =
      chapterIdFilter !== 'all'
        ? availableChapters.filter((ch) => ch.id === chapterIdFilter)
        : availableChapters;

    return chapters.flatMap((ch) =>
      ch.mcqs.map((mcq) => ({
        ...mcq,
        bookId: ch.bookId,
        chapterNumber: ch.chapterNumber,
        chapterTitle: ch.title,
      }))
    );
  }, [availableChapters, chapterIdFilter]);

  const totalPages = Math.max(1, Math.ceil(quizPool.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleQuestions = quizPool.slice(startIndex, startIndex + PAGE_SIZE);

  const attempted = quizPool.filter((q) => answers[q.id] !== undefined).length;
  const correct = quizPool.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Interactive CBSE Board MCQ Practice · SST &amp; Science Chapters
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mt-1">
            Chapter-Wise &amp; Subject-Wise MCQ Practice
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
            Pick any SST book or Science unit below to practise NCERT &amp; Assertion–Reason MCQs with instant explanations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
            Score: {correct} / {quizPool.length}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-2">
              ({attempted} answered)
            </span>
          </div>
          {attempted > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Book & Chapter Filter Controls */}
      <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setBookFilter('all');
              setChapterIdFilter('all');
              setPage(1);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              bookFilter === 'all'
                ? 'bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            All Books
          </button>
          {ALL_BOOKS.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => {
                setBookFilter(book.id);
                setChapterIdFilter('all');
                setPage(1);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                bookFilter === book.id
                  ? 'bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {book.shortName}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by chapter"
          value={chapterIdFilter}
          onChange={(e) => {
            setChapterIdFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-700 max-w-full sm:w-80"
        >
          <option value="all">
            All Chapters ({quizPool.length} MCQs)
          </option>
          {availableChapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              Ch {ch.chapterNumber}: {ch.title} ({ch.mcqs.length} MCQs)
            </option>
          ))}
        </select>
      </div>

      {/* Paginated Quiz Questions */}
      <div className="space-y-4">
        {visibleQuestions.map((q, index) => {
          const bookInfo = getBookById(q.bookId);
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                    Q{startIndex + index + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {bookInfo.shortName} · Ch {q.chapterNumber}: {q.chapterTitle}
                  </span>
                  {q.year && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                        CBSE {q.year}
                      </span>
                    </>
                  )}
                </div>
                <span className="font-mono tabular-nums">1 Mark</span>
              </div>

              <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const picked = chosen === optIdx;
                  const right = optIdx === q.correctIndex;

                  let style =
                    'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-700 dark:hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                  if (isAnswered) {
                    if (right) {
                      style = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-medium';
                    } else if (picked && !right) {
                      style = 'bg-rose-50 dark:bg-rose-950/50 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                    } else {
                      style = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors duration-150 flex items-start gap-2.5 cursor-pointer ${style}`}
                    >
                      <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                        ({String.fromCharCode(65 + optIdx)})
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-lg p-4 border text-sm space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" aria-hidden="true" />
                        <span>
                          Incorrect — Correct Answer: ({String.fromCharCode(65 + q.correctIndex)})
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
            Page {safePage} of {totalPages} ({quizPool.length} total MCQs)
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};
