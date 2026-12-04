import React from 'react';
import { BookId } from '../types/sst';
import { SST_BOOKS } from '../data';

interface FooterProps {
  onSelectBookShortcut: (bookId: BookId) => void;
  onOpenPapers: () => void;
  onOpenMapSkills: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectBookShortcut,
  onOpenPapers,
  onOpenMapSkills,
}) => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-6 space-y-2.5">
          <p className="font-editorial text-lg font-semibold text-slate-900">
            SST Atlas — Class 10th NCERT &amp; CBSE
          </p>
          <p className="text-sm text-slate-700 leading-relaxed max-w-md">
            This is an educational website for student. Powered by a KVS student.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
            <span>Created by Ansul Sharma</span>
            <span aria-hidden="true">·</span>
            <span>KV Mandi (Kendriya Vidyalaya Mandi)</span>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2">
          <p className="text-xs font-semibold text-slate-900">NCERT Class 10 Books</p>
          <ul className="space-y-1.5 text-sm text-slate-600">
            {SST_BOOKS.map((book) => (
              <li key={book.id}>
                <button
                  type="button"
                  onClick={() => onSelectBookShortcut(book.id)}
                  className="hover:text-blue-800 hover:underline underline-offset-4 cursor-pointer text-left"
                >
                  {book.subjectName}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2">
          <p className="text-xs font-semibold text-slate-900">CBSE Resources</p>
          <ul className="space-y-1.5 text-sm text-slate-600">
            <li>
              <button
                type="button"
                onClick={onOpenPapers}
                className="hover:text-blue-800 hover:underline underline-offset-4 cursor-pointer text-left"
              >
                Board Papers (2022–2026)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenMapSkills}
                className="hover:text-blue-800 hover:underline underline-offset-4 cursor-pointer text-left"
              >
                Map Skills (India Atlas)
              </button>
            </li>
            <li>
              <a
                href="https://ncert.nic.in/textbook.php"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-800 hover:underline underline-offset-4"
              >
                Official NCERT Textbooks
              </a>
            </li>
            <li>
              <a
                href="https://www.cbse.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-800 hover:underline underline-offset-4"
              >
                CBSE Academic Portal
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
