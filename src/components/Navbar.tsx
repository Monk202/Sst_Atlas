import React from 'react';

export type ActiveSection = 'subjects' | 'papers' | 'quiz' | 'maps' | 'about';

interface NavbarProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onStartStudying: () => void;
  onOpenIntro: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onStartStudying,
  onOpenIntro,
}) => {
  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'subjects', label: 'Subjects' },
    { id: 'papers', label: 'Board Papers' },
    { id: 'quiz', label: 'Practice Quiz' },
    { id: 'maps', label: 'Map Skills' },
    { id: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigate('subjects')}
          className="font-editorial text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm cursor-pointer"
        >
          SST Atlas
        </button>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={onOpenIntro}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
          >
            Welcome Intro
          </button>

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm ${
                  isActive
                    ? 'border-blue-700 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartStudying}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Start Studying
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row keeping aggregate sticky height minimal */}
      <nav
        aria-label="Mobile Navigation"
        className="flex md:hidden items-center justify-between gap-2 px-4 py-2 border-t border-slate-100 bg-slate-50/80 overflow-x-auto"
      >
        <button
          type="button"
          onClick={onOpenIntro}
          className="whitespace-nowrap shrink-0 text-xs font-medium px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          Intro
        </button>
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 text-xs font-medium px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white text-blue-800 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
