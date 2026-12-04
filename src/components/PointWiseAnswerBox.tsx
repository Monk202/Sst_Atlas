import React from 'react';
import { CheckSquare } from 'lucide-react';

interface PointWiseAnswerBoxProps {
  points?: string[];
  text?: string;
  title?: string;
  compact?: boolean;
}

function splitTextIntoPoints(raw: string): string[] {
  const cleaned = raw.trim();
  if (!cleaned) return [];

  // Split labeled parts like "(a) ...; (b) ...; (c) ..."
  const partMatch = cleaned.match(/\([a-c]\)\s+[^;()]+(?:;\s*|\s+(?=\([a-c]\)))*/gi);
  if (partMatch && partMatch.length > 1) {
    return cleaned
      .split(/\s*(?=\([a-c]\)\s+)/i)
      .map((s) => s.replace(/;\s*$/, '').trim())
      .filter(Boolean);
  }

  // Split on semicolons if there are 2+ clauses
  if (cleaned.includes(';')) {
    const semiParts = cleaned
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 4);
    if (semiParts.length >= 2) {
      return semiParts.map((s) => (/[.!?]$/.test(s) ? s : `${s}.`));
    }
  }

  // Split into individual sentences if multi-sentence paragraph
  const sentences = cleaned
    .split(/(?<=[.!?])\s+(?=[A-Z0-9(])/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length >= 2) {
    return sentences;
  }

  return [cleaned];
}

function renderFormattedPoint(line: string) {
  const colonIdx = line.indexOf(':');
  if (colonIdx > 1 && colonIdx < 42) {
    const heading = line.slice(0, colonIdx + 1);
    const body = line.slice(colonIdx + 1).trim();
    return (
      <>
        <strong className="font-semibold text-slate-900 dark:text-white">{heading}</strong>{' '}
        <span className="text-slate-700 dark:text-slate-300">{body}</span>
      </>
    );
  }
  return <span className="text-slate-700 dark:text-slate-300">{line}</span>;
}

export const PointWiseAnswerBox: React.FC<PointWiseAnswerBoxProps> = ({
  points,
  text,
  title = 'Answer in Simple Points',
  compact = false,
}) => {
  const resolvedPoints =
    points && points.length > 0
      ? points
      : text
      ? splitTextIntoPoints(text)
      : [];

  if (resolvedPoints.length === 0) return null;

  return (
    <div
      className={`rounded-xl bg-blue-50/50 dark:bg-slate-800/80 border border-blue-200/80 dark:border-slate-700 ${
        compact ? 'p-3.5 mt-2' : 'p-4 sm:p-5 mt-3'
      }`}
    >
      <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-blue-200/60 dark:border-slate-700">
        <CheckSquare className="w-3.5 h-3.5 text-blue-800 dark:text-blue-300 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold text-blue-950 dark:text-blue-200">{title}</span>
      </div>

      <ol className="space-y-2">
        {resolvedPoints.map((pt, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-sm leading-relaxed"
          >
            <span className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 rounded-md w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
              {idx + 1}
            </span>
            <p className="flex-1">{renderFormattedPoint(pt)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};
