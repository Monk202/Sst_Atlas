import { useEffect, useState } from 'react';
import { Navbar, ActiveSection } from './components/Navbar';
import { HeroIntro } from './components/HeroIntro';
import { StartingNameShowcase } from './components/StartingNameShowcase';
import { SubjectBooksExplorer } from './components/SubjectBooksExplorer';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { BoardPapersArchive } from './components/BoardPapersArchive';
import { PracticeQuizMode } from './components/PracticeQuizMode';
import { MapSkillsStudio } from './components/MapSkillsStudio';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingCreatorBadge } from './components/FloatingCreatorBadge';
import { FloatingChannelBox } from './components/FloatingChannelBox';
import { BookId, Chapter, QuestionFormat, SubjectGroup } from './types/sst';

const isScienceBook = (bookId: BookId): boolean =>
  bookId === 'chemistry' || bookId === 'biology' || bookId === 'physics';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem('sst-atlas-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [showStartingIntro, setShowStartingIntro] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<ActiveSection>('subjects');
  const [selectedSubjectGroup, setSelectedSubjectGroup] = useState<SubjectGroup>('sst');
  const [selectedBookId, setSelectedBookId] = useState<BookId | null>('history');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [initialChapterTab, setInitialChapterTab] = useState<QuestionFormat>('pyq');

  useEffect(() => {
    const rootEl = document.documentElement;
    rootEl.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('sst-atlas-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (section: ActiveSection) => {
    setShowStartingIntro(false);
    setActiveSection(section);
    if (section !== 'subjects') {
      setSelectedChapter(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenIntro = () => {
    setShowStartingIntro(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreGroup = (group: SubjectGroup) => {
    setShowStartingIntro(false);
    setActiveSection('subjects');
    setSelectedSubjectGroup(group);
    setSelectedBookId(group === 'science' ? 'chemistry' : 'history');
    setSelectedChapter(null);
    setTimeout(() => {
      document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleSelectBookShortcut = (bookId: BookId) => {
    setShowStartingIntro(false);
    setActiveSection('subjects');
    setSelectedSubjectGroup(isScienceBook(bookId) ? 'science' : 'sst');
    setSelectedBookId(bookId);
    setSelectedChapter(null);
    setTimeout(() => {
      document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleOpenChapter = (chapter: Chapter, tab: QuestionFormat = 'pyq') => {
    setShowStartingIntro(false);
    setActiveSection('subjects');
    setSelectedSubjectGroup(isScienceBook(chapter.bookId) ? 'science' : 'sst');
    setSelectedBookId(chapter.bookId);
    setInitialChapterTab(tab);
    setSelectedChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showStartingIntro) {
    return (
      <StartingNameShowcase
        onEnterSite={() => {
          setShowStartingIntro(false);
          setActiveSection('subjects');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPapers={() => handleNavigate('papers')}
        onOpenMaps={() => handleNavigate('maps')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onStartStudying={() => handleExploreGroup('sst')}
        onOpenIntro={handleOpenIntro}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {activeSection === 'subjects' && !selectedChapter && (
          <>
            <HeroIntro
              onExploreSST={() => handleExploreGroup('sst')}
              onExploreScience={() => handleExploreGroup('science')}
              onOpenBoardPapers={() => handleNavigate('papers')}
              onOpenMapSkills={() => handleNavigate('maps')}
              onOpenIntro={handleOpenIntro}
              onQuickJumpChapter={(ch) => handleOpenChapter(ch, 'pyq')}
            />
            <SubjectBooksExplorer
              selectedSubjectGroup={selectedSubjectGroup}
              onSelectSubjectGroup={(group) => {
                setSelectedSubjectGroup(group);
                setSelectedBookId(group === 'science' ? 'chemistry' : 'history');
                setSelectedChapter(null);
              }}
              selectedBookId={selectedBookId}
              onSelectBook={(bookId) => {
                setSelectedBookId(bookId);
                setSelectedChapter(null);
              }}
              onSelectChapter={(chapter, tab) => handleOpenChapter(chapter, tab ?? 'pyq')}
            />
          </>
        )}

        {activeSection === 'subjects' && selectedChapter && (
          <ChapterWorkspace
            chapter={selectedChapter}
            initialTab={initialChapterTab}
            onBackToChapters={() => {
              setSelectedChapter(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectChapter={(chapter) => handleOpenChapter(chapter, initialChapterTab)}
          />
        )}

        {activeSection === 'papers' && <BoardPapersArchive />}

        {activeSection === 'quiz' && <PracticeQuizMode />}

        {activeSection === 'maps' && <MapSkillsStudio />}

        {activeSection === 'about' && (
          <AboutSection onStartStudying={() => handleExploreGroup('sst')} />
        )}
      </main>

      <Footer
        onSelectBookShortcut={handleSelectBookShortcut}
        onOpenPapers={() => handleNavigate('papers')}
        onOpenMapSkills={() => handleNavigate('maps')}
      />

      <FloatingCreatorBadge />
      <FloatingChannelBox />
    </div>
  );
}
