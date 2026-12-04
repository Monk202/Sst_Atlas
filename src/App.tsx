import { useState } from 'react';
import { Navbar, ActiveSection } from './components/Navbar';
import { HeroIntro } from './components/HeroIntro';
import { SubjectBooksExplorer } from './components/SubjectBooksExplorer';
import { ChapterWorkspace } from './components/ChapterWorkspace';
import { BoardPapersArchive } from './components/BoardPapersArchive';
import { PracticeQuizMode } from './components/PracticeQuizMode';
import { MapSkillsStudio } from './components/MapSkillsStudio';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingCreatorBadge } from './components/FloatingCreatorBadge';
import { FloatingChannelBox } from './components/FloatingChannelBox';
import { BookId, Chapter, QuestionFormat } from './types/sst';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('subjects');
  const [sstExpanded, setSstExpanded] = useState<boolean>(true);
  const [selectedBookId, setSelectedBookId] = useState<BookId | null>('history');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [initialChapterTab, setInitialChapterTab] = useState<QuestionFormat>('pyq');

  const handleNavigate = (section: ActiveSection) => {
    setActiveSection(section);
    if (section !== 'subjects') {
      setSelectedChapter(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartStudying = () => {
    setActiveSection('subjects');
    setSstExpanded(true);
    setSelectedChapter(null);
    setTimeout(() => {
      document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleSelectBookShortcut = (bookId: BookId) => {
    setActiveSection('subjects');
    setSstExpanded(true);
    setSelectedBookId(bookId);
    setSelectedChapter(null);
    setTimeout(() => {
      document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleOpenChapter = (chapter: Chapter, tab: QuestionFormat = 'pyq') => {
    setActiveSection('subjects');
    setSelectedBookId(chapter.bookId);
    setInitialChapterTab(tab);
    setSelectedChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onStartStudying={handleStartStudying}
      />

      <main className="flex-1">
        {activeSection === 'subjects' && !selectedChapter && (
          <>
            <HeroIntro
              onExploreSST={handleStartStudying}
              onOpenBoardPapers={() => handleNavigate('papers')}
              onOpenMapSkills={() => handleNavigate('maps')}
              onQuickJumpChapter={(ch) => handleOpenChapter(ch, 'pyq')}
            />
            <SubjectBooksExplorer
              sstExpanded={sstExpanded}
              onToggleSst={() => setSstExpanded((prev) => !prev)}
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
          <AboutSection onStartStudying={handleStartStudying} />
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
