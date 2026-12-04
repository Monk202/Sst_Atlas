export type SubjectGroup = 'sst' | 'science';

export type BookId =
  | 'history'
  | 'geography'
  | 'polsci'
  | 'economics'
  | 'chemistry'
  | 'biology'
  | 'physics';

export type BoardYear = 2022 | 2023 | 2024 | 2025 | 2026;

export type QuestionFormat = 'pyq' | 'mcq' | 'short' | 'long' | 'case';

export interface McqQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  year?: BoardYear;
  setCode?: string;
  isAssertionReason?: boolean;
}

export interface SubjectiveQuestion {
  id: string;
  question: string;
  marks: 2 | 3 | 5;
  answerPoints: string[];
  year?: BoardYear;
  setCode?: string;
  topicTag: string;
}

export interface CaseSubQuestion {
  label: string;
  question: string;
  marks: 1 | 2;
  answer: string;
}

export interface CaseBasedQuestion {
  id: string;
  title: string;
  passage: string;
  subQuestions: CaseSubQuestion[];
  year?: BoardYear;
  setCode?: string;
}

export interface Chapter {
  id: string;
  bookId: BookId;
  chapterNumber: number;
  title: string;
  ncertUnit: string;
  summary: string;
  keyTopics: string[];
  mcqs: McqQuestion[];
  shortAnswers: SubjectiveQuestion[];
  longAnswers: SubjectiveQuestion[];
  caseBased: CaseBasedQuestion[];
}

export interface BookInfo {
  id: BookId;
  subjectGroup?: SubjectGroup;
  subjectName: string;
  shortName: string;
  ncertBookTitle: string;
  totalChapters: number;
  boardWeightage: string;
  description: string;
  imagePath: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  ncertOfficialUrl: string;
}

export interface BoardPaperQuestion {
  qNo: string;
  section: 'Section A (MCQs)' | 'Section B (Very Short Answer)' | 'Section C (Short Answer)' | 'Section D (Long Answer)' | 'Section E (Case-Based)' | 'Section F (Map Skill)';
  bookId: BookId;
  chapterTitle: string;
  marks: number;
  question: string;
  options?: string[];
  answer: string;
}

export interface BoardPaper {
  year: BoardYear;
  title: string;
  paperCode: string;
  duration: string;
  maxMarks: number;
  patternNote: string;
  questions: BoardPaperQuestion[];
}

export type MapCategory =
  | 'inc-session'
  | 'satyagraha'
  | 'dam'
  | 'iron-ore'
  | 'coal-mine'
  | 'oil-field'
  | 'thermal-plant'
  | 'nuclear-plant'
  | 'steel-plant'
  | 'software-park'
  | 'seaport'
  | 'airport'
  | 'soil-zone'
  | 'crop-zone';

export interface MapLocation {
  id: string;
  name: string;
  state: string;
  bookId: 'history' | 'geography';
  chapterId: string;
  chapterTitle: string;
  category: MapCategory;
  categoryLabel: string;
  lat: number;
  lon: number;
  examNote: string;
  yearsAsked: BoardYear[];
  taskType: 'Locate & Label' | 'Identification Only';
}

export interface BoardMapYearAnalysis {
  year: BoardYear;
  paperCode: string;
  historyItems: { name: string; clue: string; locationId: string }[];
  geographyItems: { name: string; clue: string; locationId: string }[];
  trendTakeaway: string;
}

