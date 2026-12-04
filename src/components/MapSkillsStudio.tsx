import React, { useMemo, useState } from 'react';
import { CheckCircle2, Compass, MapPin, RotateCcw, Search, Target, XCircle } from 'lucide-react';
import { BoardYear, MapLocation } from '../types/sst';
import { BOARD_MAP_4YEAR_ANALYSIS, MAP_LOCATIONS } from '../data/mapSkillsData';
import { IndiaInteractiveMap } from './IndiaInteractiveMap';

const MAP_CHAPTER_FILTERS = [
  { id: 'all', label: 'All Chapters (67 Places)' },
  { id: 'hist-2', label: 'History Ch 2: Nationalism in India' },
  { id: 'geo-1', label: 'Geo Ch 1: Soil Types' },
  { id: 'geo-3', label: 'Geo Ch 3: Major Dams' },
  { id: 'geo-4', label: 'Geo Ch 4: Crop Belts' },
  { id: 'geo-5', label: 'Geo Ch 5: Minerals & Power' },
  { id: 'geo-6', label: 'Geo Ch 6: Steel & IT Parks' },
  { id: 'geo-7', label: 'Geo Ch 7: Ports & Airports' },
];

export const MapSkillsStudio: React.FC = () => {
  const [mode, setMode] = useState<'explore' | 'analysis' | 'quiz'>('explore');
  const [chapterFilter, setChapterFilter] = useState<string>('hist-2');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<BoardYear>(2026);
  const [selectedLocId, setSelectedLocId] = useState<string | null>('map-nagpur');

  // Quiz state (5-Mark CBSE Board Map Drill)
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAttempted, setQuizAttempted] = useState(0);

  const quizTargets = useMemo(() => {
    const locateOnly = MAP_LOCATIONS.filter((l) => l.taskType === 'Locate & Label');
    // Pick a balanced 10-question CBSE board map set spanning History, Dams, Power, Steel/IT, Ports/Airports
    const ids = [
      'map-dandi',
      'map-champaran',
      'map-nagpur',
      'map-dam-bhakra',
      'map-dam-hirakud',
      'map-nuclear-kalpakkam',
      'map-thermal-singrauli',
      'map-steel-jamshedpur',
      'map-it-bengaluru',
      'map-port-kandla',
    ];
    return ids
      .map((id) => locateOnly.find((l) => l.id === id))
      .filter((l): l is MapLocation => Boolean(l));
  }, []);

  const currentYearAnalysis =
    BOARD_MAP_4YEAR_ANALYSIS.find((y) => y.year === selectedYear) ??
    BOARD_MAP_4YEAR_ANALYSIS[0];

  const yearLocationIds = useMemo(() => {
    return new Set([
      ...currentYearAnalysis.historyItems.map((h) => h.locationId),
      ...currentYearAnalysis.geographyItems.map((g) => g.locationId),
    ]);
  }, [currentYearAnalysis]);

  const visibleLocations = useMemo(() => {
    if (mode === 'analysis') {
      return MAP_LOCATIONS.filter((loc) => yearLocationIds.has(loc.id));
    }
    if (mode === 'quiz') {
      // Show Locate & Label markers for the quiz challenge
      return MAP_LOCATIONS.filter((loc) => loc.taskType === 'Locate & Label');
    }
    const q = searchQuery.trim().toLowerCase();
    return MAP_LOCATIONS.filter((loc) => {
      const matchesChapter = chapterFilter === 'all' || loc.chapterId === chapterFilter;
      const matchesQuery =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q) ||
        loc.categoryLabel.toLowerCase().includes(q);
      return matchesChapter && matchesQuery;
    });
  }, [mode, chapterFilter, searchQuery, yearLocationIds]);

  const selectedLocation =
    MAP_LOCATIONS.find((l) => l.id === selectedLocId) ??
    visibleLocations[0] ??
    null;

  const activeQuizTarget = quizTargets[quizIndex];

  const handleQuizMapClick = (loc: MapLocation) => {
    if (quizPickedId !== null || !activeQuizTarget) return;
    setQuizPickedId(loc.id);
    setQuizAttempted((a) => a + 1);
    if (loc.id === activeQuizTarget.id) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    setQuizPickedId(null);
    setQuizIndex((idx) => (idx + 1) % quizTargets.length);
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setQuizPickedId(null);
    setQuizScore(0);
    setQuizAttempted(0);
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Section F · 5 Marks (2M History + 3M Geography) · Last 4 Years Board Analysis
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
            Class 10 SST Map Skills &amp; Location Atlas
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Explore every prescribed NCERT map location chapter-wise, inspect the 2023–2026 CBSE board exam map questions, or test yourself directly on the India outline map.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Map Skills Mode"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'explore'}
            onClick={() => setMode('explore')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'explore'
                ? 'bg-white text-blue-900 font-semibold shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Chapter-Wise Atlas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'analysis'}
            onClick={() => {
              setMode('analysis');
              setSelectedLocId(currentYearAnalysis.historyItems[0].locationId);
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'analysis'
                ? 'bg-white text-blue-900 font-semibold shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            4-Year Board Analysis (2023–26)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            onClick={() => {
              setMode('quiz');
              handleResetQuiz();
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-white text-blue-900 font-semibold shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Map Locate Practice
          </button>
        </div>
      </div>

      {/* Main Two-Column Map Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left/Center Map Canvas (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <IndiaInteractiveMap
            locations={visibleLocations}
            selectedLocationId={mode === 'quiz' ? null : selectedLocation?.id ?? null}
            onSelectLocation={(loc) => {
              if (mode === 'quiz') {
                handleQuizMapClick(loc);
              } else {
                setSelectedLocId(loc.id);
              }
            }}
            hideLabels={mode === 'quiz' && quizPickedId === null}
            showSoilOverlay={mode === 'explore' && chapterFilter === 'geo-1'}
            showCropOverlay={mode === 'explore' && chapterFilter === 'geo-4'}
            quizFeedback={
              mode === 'quiz' && quizPickedId && activeQuizTarget
                ? { targetId: activeQuizTarget.id, pickedId: quizPickedId }
                : null
            }
          />
        </div>

        {/* Right Interactive Control & Detail Deck (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* MODE 1: CHAPTER-WISE ATLAS */}
          {mode === 'explore' && (
            <>
              <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
                <div>
                  <label
                    htmlFor="map-chapter-select"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Filter Locations by NCERT Chapter
                  </label>
                  <select
                    id="map-chapter-select"
                    value={chapterFilter}
                    onChange={(e) => {
                      const nextCh = e.target.value;
                      setChapterFilter(nextCh);
                      const firstMatch = MAP_LOCATIONS.find(
                        (l) => nextCh === 'all' || l.chapterId === nextCh
                      );
                      if (firstMatch) setSelectedLocId(firstMatch.id);
                    }}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {MAP_CHAPTER_FILTERS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dam, mine, port, state..."
                    aria-label="Search map locations"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>

              {/* Selected Pin Detail Card */}
              {selectedLocation && (
                <div className="rounded-xl bg-white border border-blue-200 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                    <span className="text-blue-800 font-semibold">
                      {selectedLocation.categoryLabel}
                    </span>
                    <span className="font-mono tabular-nums">
                      {selectedLocation.taskType}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-slate-900">
                      {selectedLocation.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">
                      {selectedLocation.state} · {selectedLocation.chapterTitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedLocation.examNote}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span>
                      Asked in CBSE:{' '}
                      <strong className="font-mono text-slate-900 tabular-nums">
                        {selectedLocation.yearsAsked.join(', ')}
                      </strong>
                    </span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {selectedLocation.lat}°N, {selectedLocation.lon}°E
                    </span>
                  </div>
                </div>
              )}

              {/* Scrollable Chapter Location Directory */}
              <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Available Map Locations</span>
                  <span className="font-mono tabular-nums">
                    {visibleLocations.length} places
                  </span>
                </div>
                <div className="max-h-[300px] overflow-y-auto divide-y divide-slate-100">
                  {visibleLocations.length === 0 ? (
                    <p className="p-5 text-sm text-slate-500 text-center">
                      No places matched "{searchQuery}".
                    </p>
                  ) : (
                    visibleLocations.map((loc) => {
                      const active = selectedLocation?.id === loc.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setSelectedLocId(loc.id)}
                          className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold truncate ${
                                active ? 'text-blue-900' : 'text-slate-900'
                              }`}
                            >
                              {loc.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {loc.state} · {loc.categoryLabel}
                            </p>
                          </div>
                          <MapPin
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-blue-800' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </>
          )}

          {/* MODE 2: LAST 4 YEARS CBSE BOARD PAPER ANALYSIS */}
          {mode === 'analysis' && (
            <div className="space-y-5">
              <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-slate-700">
                    Select Board Paper Year
                  </p>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    5 Marks Total
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {BOARD_MAP_4YEAR_ANALYSIS.map((yr) => {
                    const active = yr.year === selectedYear;
                    return (
                      <button
                        key={yr.year}
                        type="button"
                        onClick={() => {
                          setSelectedYear(yr.year);
                          setSelectedLocId(yr.historyItems[0].locationId);
                        }}
                        className={`font-mono py-2 text-sm font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                          active
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {yr.year}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <p className="font-mono text-xs font-semibold text-blue-800">
                    {currentYearAnalysis.paperCode}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentYearAnalysis.trendTakeaway}
                  </p>
                </div>
              </div>

              {/* History 2M + Geography 3M Breakdown */}
              <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-amber-800 mb-2">
                    Part A · History (2 Marks — Ch 2: Nationalism in India)
                  </p>
                  <div className="space-y-2">
                    {currentYearAnalysis.historyItems.map((item) => (
                      <button
                        key={item.locationId}
                        type="button"
                        onClick={() => setSelectedLocId(item.locationId)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                          selectedLocId === item.locationId
                            ? 'bg-amber-50 border-amber-400'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Board Clue: {item.clue}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs font-semibold text-emerald-800 mb-2">
                    Part B · Geography (3 Marks — Dams, Mines, Plants, Ports)
                  </p>
                  <div className="space-y-2">
                    {currentYearAnalysis.geographyItems.map((item) => (
                      <button
                        key={item.locationId}
                        type="button"
                        onClick={() => setSelectedLocId(item.locationId)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                          selectedLocId === item.locationId
                            ? 'bg-emerald-50 border-emerald-400'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Board Clue: {item.clue}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pattern Summary Card */}
              <div className="rounded-xl bg-slate-900 text-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>4-Year CBSE Map Pattern Summary (2023–2026)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  History 2 marks always come from <strong>Nationalism in India</strong> (1 INC Session + 1 Satyagraha centre). Geography 3 marks consistently rotate <strong>1 Major Dam</strong>, <strong>1 Mineral/Power site</strong>, and <strong>1 Steel/IT/Seaport/Airport</strong>.
                </p>
              </div>
            </div>
          )}

          {/* MODE 3: INTERACTIVE MAP LOCATE DRILL */}
          {mode === 'quiz' && activeQuizTarget && (
            <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Locate Prompt {quizIndex + 1} of {quizTargets.length}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                  Score: {quizScore}/{quizAttempted}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">
                  {activeQuizTarget.chapterTitle} · {activeQuizTarget.categoryLabel}
                </p>
                <h3 className="font-editorial text-xl font-semibold text-slate-900">
                  Click the map pin for: {activeQuizTarget.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Hint: {activeQuizTarget.examNote}
                </p>
              </div>

              {quizPickedId ? (
                <div
                  className={`rounded-lg p-4 border text-sm space-y-2 ${
                    quizPickedId === activeQuizTarget.id
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {quizPickedId === activeQuizTarget.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>Spot On! Correct Location.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                        <span>
                          You clicked{' '}
                          {MAP_LOCATIONS.find((l) => l.id === quizPickedId)?.name}. The green ring highlights{' '}
                          {activeQuizTarget.name} ({activeQuizTarget.state}).
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="mt-1 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
                  >
                    Next Map Location →
                  </button>
                </div>
              ) : (
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                  Tip: Use the <strong>+ / -</strong> zoom buttons on the top-right of the map if you need a closer view of clusters in Gujarat, Jharkhand, or Tamil Nadu.
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restart Map Drill</span>
                </button>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {activeQuizTarget.state}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
