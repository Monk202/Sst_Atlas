import { BookInfo } from '../types/sst';
import historyImg from '../assets/images/book_history_india_world_1796378249254.jpg';
import geographyImg from '../assets/images/book_geography_resources_1796378249306.jpg';
import polsciImg from '../assets/images/book_polsci_democracy_1796378249502.jpg';
import economicsImg from '../assets/images/book_economics_dev_1796378250840.jpg';

export const SST_BOOKS: BookInfo[] = [
  {
    id: 'history',
    subjectName: 'History',
    shortName: 'History',
    ncertBookTitle: 'India and the Contemporary World – II',
    totalChapters: 5,
    boardWeightage: '20 Marks (18 Theory + 2 Map)',
    description:
      'Traces the rise of nationalism in Europe and India, the evolution of the global economy, industrialisation, and the transformative power of print culture.',
    imagePath: historyImg,
    accentText: 'text-amber-800',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess3=0-5',
  },
  {
    id: 'geography',
    subjectName: 'Geography',
    shortName: 'Geography',
    ncertBookTitle: 'Contemporary India – II',
    totalChapters: 7,
    boardWeightage: '20 Marks (17 Theory + 3 Map)',
    description:
      'Covers resource planning, biodiversity conservation, multipurpose river projects, Indian cropping patterns, minerals, manufacturing industries, and national lifelines.',
    imagePath: geographyImg,
    accentText: 'text-emerald-800',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess1=0-7',
  },
  {
    id: 'polsci',
    subjectName: 'Political Science (Civics)',
    shortName: 'Civics / Pol. Science',
    ncertBookTitle: 'Democratic Politics – II',
    totalChapters: 5,
    boardWeightage: '20 Marks',
    description:
      'Examines power sharing in Belgium and Sri Lanka, Indian federalism and decentralisation, social diversity, political party systems, and democratic outcomes.',
    imagePath: polsciImg,
    accentText: 'text-indigo-800',
    accentBg: 'bg-indigo-50',
    accentBorder: 'border-indigo-200',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess4=0-5',
  },
  {
    id: 'economics',
    subjectName: 'Economics',
    shortName: 'Economics',
    ncertBookTitle: 'Understanding Economic Development',
    totalChapters: 5,
    boardWeightage: '20 Marks',
    description:
      'Explores development indicators and sustainability, sectors of the Indian economy, formal and informal credit, globalisation with MNCs, and consumer rights.',
    imagePath: economicsImg,
    accentText: 'text-teal-800',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-200',
    ncertOfficialUrl: 'https://ncert.nic.in/textbook.php?jess2=0-5',
  },
];
