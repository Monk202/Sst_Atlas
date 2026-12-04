import { ALL_BOOKS, SCIENCE_BOOKS, SST_BOOKS } from './books';
import { HISTORY_CHAPTERS } from './historyChapters';
import { GEOGRAPHY_CHAPTERS } from './geographyChapters';
import { POLSCI_CHAPTERS } from './polsciChapters';
import { ECONOMICS_CHAPTERS } from './economicsChapters';
import { SCIENCE_CHAPTERS as RAW_SCIENCE_CHAPTERS } from './scienceChapters';
import { CBSE_BOARD_PAPERS } from './boardPapers';
import { expandChapterWithFacts } from './chapterBankBuilder';
import { HISTORY_FACTS } from './factsHistory';
import { GEOGRAPHY_FACTS } from './factsGeography';
import { POLSCI_FACTS } from './factsPolSci';
import { ECONOMICS_FACTS } from './factsEconomics';
import { SCIENCE_FACTS } from './factsScience';
import { BookId, Chapter } from '../types/sst';

export { ALL_BOOKS, SCIENCE_BOOKS, SST_BOOKS, CBSE_BOARD_PAPERS };

const ALL_SST_FACTS = {
  ...HISTORY_FACTS,
  ...GEOGRAPHY_FACTS,
  ...POLSCI_FACTS,
  ...ECONOMICS_FACTS,
};

export const SST_CHAPTERS: Chapter[] = [
  ...HISTORY_CHAPTERS,
  ...GEOGRAPHY_CHAPTERS,
  ...POLSCI_CHAPTERS,
  ...ECONOMICS_CHAPTERS,
].map((chapter) => {
  const facts = ALL_SST_FACTS[chapter.id] ?? [];
  return facts.length > 0 ? expandChapterWithFacts(chapter, facts, 45) : chapter;
});

export const SCIENCE_CHAPTERS: Chapter[] = RAW_SCIENCE_CHAPTERS.map((chapter) => {
  const facts = SCIENCE_FACTS[chapter.id] ?? [];
  return facts.length > 0
    ? expandChapterWithFacts(chapter, facts, {
        mcq: 16,
        short: 12,
        long: 10,
        case: 8,
      })
    : chapter;
});

export const ALL_CHAPTERS: Chapter[] = [...SST_CHAPTERS, ...SCIENCE_CHAPTERS];

export function getChaptersByBook(bookId: BookId): Chapter[] {
  return ALL_CHAPTERS.filter((chapter) => chapter.bookId === bookId);
}

export function getBookById(bookId: BookId) {
  return ALL_BOOKS.find((b) => b.id === bookId) ?? SST_BOOKS[0];
}
