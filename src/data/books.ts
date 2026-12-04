import { BookInfo } from '../types/sst';
import historyImg from '../assets/images/book_history_india_world_1796378249254.jpg';
import geographyImg from '../assets/images/book_geography_resources_1796378249306.jpg';
import polsciImg from '../assets/images/book_polsci_democracy_1796378249502.jpg';
import economicsImg from '../assets/images/book_economics_dev_1796378250840.jpg';

export const SST_BOOKS: BookInfo[] = [
  {
    id: 'history',
    subjectGroup: 'sst',
    subjectName: 'History',
    shortName: 'History',
    ncertBookTitle: 'India and the Contemporary World – II',
    totalChapters: 5,
    boardWeightage: '20 Marks (18 Theory + 2 Map)',
    description:
      'Traces the rise of nationalism in Europe and India, the evolution of the global economy, industrialisation, and the transformative power of print culture.',
    imagePath: historyImg,
    accentText: 'text-amber-800 dark:text-amber-300',
    accentBg: 'bg-amber-50 dark:bg-amber-950/50',
    accentBorder: 'border-amber-200 dark:border-amber-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess3=0-5',
  },
  {
    id: 'geography',
    subjectGroup: 'sst',
    subjectName: 'Geography',
    shortName: 'Geography',
    ncertBookTitle: 'Contemporary India – II',
    totalChapters: 7,
    boardWeightage: '20 Marks (17 Theory + 3 Map)',
    description:
      'Covers resource planning, biodiversity conservation, multipurpose river projects, Indian cropping patterns, minerals, manufacturing industries, and national lifelines.',
    imagePath: geographyImg,
    accentText: 'text-emerald-800 dark:text-emerald-300',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    accentBorder: 'border-emerald-200 dark:border-emerald-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess1=0-7',
  },
  {
    id: 'polsci',
    subjectGroup: 'sst',
    subjectName: 'Political Science (Civics)',
    shortName: 'Civics / Pol. Science',
    ncertBookTitle: 'Democratic Politics – II',
    totalChapters: 5,
    boardWeightage: '20 Marks',
    description:
      'Examines power sharing in Belgium and Sri Lanka, Indian federalism and decentralisation, social diversity, political party systems, and democratic outcomes.',
    imagePath: polsciImg,
    accentText: 'text-indigo-800 dark:text-indigo-300',
    accentBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    accentBorder: 'border-indigo-200 dark:border-indigo-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess4=0-5',
  },
  {
    id: 'economics',
    subjectGroup: 'sst',
    subjectName: 'Economics',
    shortName: 'Economics',
    ncertBookTitle: 'Understanding Economic Development',
    totalChapters: 5,
    boardWeightage: '20 Marks',
    description:
      'Explores development indicators and sustainability, sectors of the Indian economy, formal and informal credit, globalisation with MNCs, and consumer rights.',
    imagePath: economicsImg,
    accentText: 'text-teal-800 dark:text-teal-300',
    accentBg: 'bg-teal-50 dark:bg-teal-950/50',
    accentBorder: 'border-teal-200 dark:border-teal-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess2=0-5',
  },
];

export const SCIENCE_BOOKS: BookInfo[] = [
  {
    id: 'chemistry',
    subjectGroup: 'science',
    subjectName: 'Chemistry (Ch 1–4)',
    shortName: 'Chemistry',
    ncertBookTitle: 'NCERT Class 10 Science · Chemical Substances',
    totalChapters: 4,
    boardWeightage: '25 Marks',
    description:
      'Covers balanced chemical equations, acids, bases and salts, reactivity of metals and non-metals, and carbon compounds.',
    imagePath: '',
    accentText: 'text-sky-800 dark:text-sky-300',
    accentBg: 'bg-sky-50 dark:bg-sky-950/50',
    accentBorder: 'border-sky-200 dark:border-sky-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jesc1=0-13',
  },
  {
    id: 'biology',
    subjectGroup: 'science',
    subjectName: 'Biology (Ch 5–8, 13)',
    shortName: 'Biology',
    ncertBookTitle: 'NCERT Class 10 Science · World of Living',
    totalChapters: 5,
    boardWeightage: '30 Marks',
    description:
      'Covers life processes, control and coordination, reproduction, heredity, and ecosystems in our environment.',
    imagePath: '',
    accentText: 'text-emerald-800 dark:text-emerald-300',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    accentBorder: 'border-emerald-200 dark:border-emerald-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jesc1=0-13',
  },
  {
    id: 'physics',
    subjectGroup: 'science',
    subjectName: 'Physics (Ch 9–12)',
    shortName: 'Physics',
    ncertBookTitle: 'NCERT Class 10 Science · Light & Electricity',
    totalChapters: 4,
    boardWeightage: '25 Marks',
    description:
      'Covers reflection and refraction of light, the human eye and colourful world, electric circuits and Ohm’s law, and magnetic effects.',
    imagePath: '',
    accentText: 'text-violet-800 dark:text-violet-300',
    accentBg: 'bg-violet-50 dark:bg-violet-950/50',
    accentBorder: 'border-violet-200 dark:border-violet-800',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jesc1=0-13',
  },
];

export const ALL_BOOKS: BookInfo[] = [...SST_BOOKS, ...SCIENCE_BOOKS];
