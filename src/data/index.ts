import { SST_BOOKS } from './books';
import { HISTORY_CHAPTERS } from './historyChapters';
import { GEOGRAPHY_CHAPTERS } from './geographyChapters';
import { POLSCI_CHAPTERS } from './polsciChapters';
import { ECONOMICS_CHAPTERS } from './economicsChapters';
import { CBSE_BOARD_PAPERS } from './boardPapers';
import { expandChapterWithFacts } from './chapterBankBuilder';
import { HISTORY_FACTS } from './factsHistory';
import { GEOGRAPHY_FACTS } from './factsGeography';
import { POLSCI_FACTS } from './factsPolSci';
import { ECONOMICS_FACTS } from './factsEconomics';
import { BookId, Chapter } from '../types/sst';

export { SST_BOOKS, CBSE_BOARD_PAPERS };

const ALL_FACTS = {
  ...HISTORY_FACTS,
  ...GEOGRAPHY_FACTS,
  ...POLSCI_FACTS,
  ...ECONOMICS_FACTS,
};

export const ALL_CHAPTERS: Chapter[] = [
  ...HISTORY_CHAPTERS,
  ...GEOGRAPHY_CHAPTERS,
  ...POLSCI_CHAPTERS,
  ...ECONOMICS_CHAPTERS,
].map((chapter) => {
  const facts = ALL_FACTS[chapter.id] ?? [];
  return facts.length > 0 ? expandChapterWithFacts(chapter, facts, 45) : chapter;
});

export function getChaptersByBook(bookId: BookId): Chapter[] {
  return ALL_CHAPTERS.filter((chapter) => chapter.bookId === bookId);
}

export function getBookById(bookId: BookId) {
  return SST_BOOKS.find((b) => b.id === bookId) ?? SST_BOOKS[0];
}
