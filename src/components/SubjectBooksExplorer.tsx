import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FlaskConical,
  Search,
  Sprout,
  Zap,
} from 'lucide-react';
import { BookId, BookInfo, Chapter, QuestionFormat, SubjectGroup } from '../types/sst';
import { SCIENCE_BOOKS, SST_BOOKS, getChaptersByBook } from '../data';

interface SubjectBooksExplorerProps {
  selectedSubjectGroup: SubjectGroup;
  onSelectSubjectGroup: (group: SubjectGroup) => void;
  selectedBookId: BookId | null;
  onSelectBook: (bookId: BookId | null) => void;
  onSelectChapter: (chapter: Chapter, initialTab?: QuestionFormat) => void;
}

const renderScienceCover = (book: BookInfo) => {
  const Icon =
    book.id === 'chemistry'
      ? FlaskConical
      : book.id === 'biology'
      ? Sprout
      : Zap;

  return (
    <div
      className={`w-full h-full flex items-center justify-between px-5 ${book.accentBg} relative overflow-hidden`}
    >
      <div className="space-y-1 z-10">
        <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${book.accentText}`}>
          NCERT Class X Science
        </span>
        <p className="font-editorial text-xl font-semibold text-slate-900 dark:text-white">
          {book.shortName}
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">{book.boardWeightage}</p>
      </div>

      <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700 shadow-xs flex items-center justify-center">
        <Icon className={`w-7 h-7 ${book.accentText}`} aria-hidden="true" />
      </div>
    </div>
  );
};

export const SubjectBooksExplorer: React.FC<SubjectBooksExplorerProps> = ({
  selectedSubjectGroup,
  onSelectSubjectGroup,
  selectedBookId,
  onSelectBook,
  onSelectChapter,
}) => {
  const [chapterQuery, setChapterQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentBooks = selectedSubjectGroup === 'science' ? SCIENCE_BOOKS : SST_BOOKS;

  const activeBook: BookInfo | undefined =
    currentBooks.find((b) => b.id === selectedBookId) ?? currentBooks[0];

  const bookChapters = activeBook ? getChaptersByBook(activeBook.id) : [];
  const filteredChapters = bookChapters.filter(
    (ch) =>
      ch.title.toLowerCase().includes(chapterQuery.toLowerCase()) ||
      ch.keyTopics.some((t) => t.toLowerCase().includes(chapterQuery.toLowerCase()))
  );

  return (
    <section id="subjects-section" className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
      {/* Separate Subject Selector Header (SST vs Science) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Simple 3-Step Study Flow · Class 10th NCERT CBSE
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mt-1">
            Select Subject → Book / Unit → Chapter
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onSelectSubjectGroup('sst');
              setChapterQuery('');
            }}
            aria-pressed={selectedSubjectGroup === 'sst'}
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              selectedSubjectGroup === 'sst'
                ? 'bg-blue-800 dark:bg-blue-600 text-white border-blue-800 dark:border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-blue-700 dark:hover:border-blue-500'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Social Science (SST)</span>
            <span
              className={`font-mono text-xs tabular-nums ${
                selectedSubjectGroup === 'sst' ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              22 Ch
            </span>
            {selectedSubjectGroup === 'sst' && (
              <CheckCircle2 className="w-4 h-4 text-blue-200 shrink-0" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectSubjectGroup('science');
              setChapterQuery('');
            }}
            aria-pressed={selectedSubjectGroup === 'science'}
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              selectedSubjectGroup === 'science'
                ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-blue-500'
            }`}
          >
            <Atom className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Science (NCERT)</span>
            <span
              className={`font-mono text-xs tabular-nums ${
                selectedSubjectGroup === 'science' ? 'text-slate-300 dark:text-blue-100' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              13 Ch
            </span>
            {selectedSubjectGroup === 'science' && (
              <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="pt-7 space-y-9">
        {/* Book / Science Unit Cards */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            currentBooks.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          } gap-5`}
        >
          {currentBooks.map((book, idx) => {
            const isSelected = activeBook?.id === book.id;
            const imgBroken = !book.imagePath || failedImages[book.id];

            return (
              <motion.button
                key={book.id}
                type="button"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  onSelectBook(book.id);
                  setChapterQuery('');
                }}
                className={`text-left flex flex-col rounded-xl bg-white dark:bg-slate-900 border overflow-hidden transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isSelected
                    ? 'border-blue-800 dark:border-blue-500 ring-2 ring-blue-700/20 dark:ring-blue-500/25 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs'
                }`}
              >
                <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  {book.subjectGroup === 'science' ? (
                    renderScienceCover(book)
                  ) : !imgBroken ? (
                    <img
                      src={book.imagePath}
                      alt={`${book.subjectName} — ${book.ncertBookTitle}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [book.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${book.accentBg}`}>
                      <span className={`text-sm font-semibold ${book.accentText}`}>
                        {book.subjectName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <span className="font-mono tabular-nums">
                        {book.subjectGroup === 'science' ? `Unit 0${idx + 1}` : `Book 0${idx + 1}`}
                      </span>
                      <span className="font-mono tabular-nums">{book.totalChapters} Chapters</span>
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-slate-900 dark:text-white mt-1 leading-snug">
                      {book.subjectName}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {book.ncertBookTitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? 'text-blue-800 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}>
                      {isSelected ? 'Viewing Chapters' : 'Select Book'}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 ${isSelected ? 'text-blue-800 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Book / Science Unit Chapter Directory */}
        {activeBook && (
          <motion.div
            key={activeBook.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="pt-6 border-t border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{activeBook.ncertBookTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeBook.boardWeightage}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={activeBook.ncertOfficialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-800 dark:text-blue-400 hover:underline"
                  >
                    <span>Official NCERT Book</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-slate-900 dark:text-white mt-1">
                  {activeBook.subjectName} — All {activeBook.totalChapters} Chapters
                </h3>
              </div>

              <div className="relative w-full md:w-72">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={chapterQuery}
                  onChange={(e) => setChapterQuery(e.target.value)}
                  placeholder={`Filter ${activeBook.shortName} chapters...`}
                  aria-label={`Filter ${activeBook.subjectName} chapters`}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            {filteredChapters.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  No chapters matched "{chapterQuery}" in {activeBook.subjectName}.
                </p>
                <button
                  type="button"
                  onClick={() => setChapterQuery('')}
                  className="mt-2 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Reset search
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredChapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-5 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-blue-800 dark:text-blue-400 tabular-nums">
                          Chapter {String(chapter.chapterNumber).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {chapter.mcqs.length} MCQs
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {chapter.shortAnswers.length} Short
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {chapter.longAnswers.length} Long
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {chapter.caseBased.length} Case-Based
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'pyq')}
                        className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                      >
                        <h4 className="font-editorial text-lg sm:text-xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors">
                          {chapter.title}
                        </h4>
                      </button>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                        {chapter.summary}
                      </p>
                    </div>

                    {/* 1-Click Direct Jump Buttons to any Question Format */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'pyq')}
                        className="px-3 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        PYQs (2022–26)
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'mcq')}
                        className="px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        MCQs ({chapter.mcqs.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'short')}
                        className="px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Short ({chapter.shortAnswers.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'long')}
                        className="px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Long ({chapter.longAnswers.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(chapter, 'case')}
                        className="px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Case ({chapter.caseBased.length})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};
