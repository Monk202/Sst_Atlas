import React, { useState } from 'react';
import { LocateFixed, Minus, Plus, RotateCcw } from 'lucide-react';
import { MapCategory, MapLocation } from '../types/sst';

interface IndiaInteractiveMapProps {
  locations: MapLocation[];
  selectedLocationId: string | null;
  onSelectLocation: (loc: MapLocation) => void;
  hideLabels?: boolean;
  showSoilOverlay?: boolean;
  showCropOverlay?: boolean;
  quizFeedback?: {
    targetId: string;
    pickedId: string | null;
  } | null;
}

// Accurate equirectangular projection tuned to cos(24°N) ≈ 0.914
function project(lon: number, lat: number): [number, number] {
  const x = 35 + ((lon - 67.5) / 31.0) * 570;
  const y = 35 + ((37.6 - lat) / 31.2) * 630;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function toPolylinePoints(coords: [number, number][]): string {
  return coords.map(([lon, lat]) => project(lon, lat).join(',')).join(' ');
}

const INDIA_OUTLINE_COORDS: [number, number][] = [
  [68.2, 23.7],
  [68.6, 23.9],
  [69.7, 22.9],
  [68.95, 22.25],
  [69.65, 21.6],
  [70.9, 20.72],
  [72.2, 21.75],
  [72.85, 21.65],
  [72.8, 20.85],
  [72.82, 20.2],
  [72.84, 19.0],
  [73.1, 17.9],
  [73.32, 16.95],
  [73.8, 15.4],
  [74.15, 14.75],
  [74.8, 12.9],
  [75.4, 11.9],
  [75.8, 11.2],
  [76.22, 9.95],
  [76.92, 8.48],
  [77.55, 8.08],
  [78.16, 8.78],
  [79.1, 9.25],
  [79.86, 10.75],
  [79.83, 11.93],
  [80.28, 13.08],
  [80.12, 14.45],
  [80.85, 15.8],
  [81.25, 16.25],
  [82.25, 16.95],
  [83.3, 17.7],
  [84.9, 19.25],
  [85.82, 19.8],
  [86.68, 20.3],
  [87.05, 21.45],
  [88.1, 21.65],
  [89.05, 21.75],
  [89.0, 22.85],
  [88.8, 24.15],
  [88.1, 25.0],
  [88.85, 26.3],
  [89.8, 26.15],
  [89.9, 25.25],
  [91.45, 25.12],
  [92.4, 24.9],
  [91.2, 23.85],
  [91.55, 22.95],
  [92.2, 23.75],
  [92.65, 22.0],
  [93.3, 22.2],
  [93.4, 23.85],
  [94.3, 24.0],
  [94.7, 25.2],
  [95.25, 26.2],
  [96.2, 27.1],
  [97.4, 28.05],
  [96.55, 29.2],
  [94.85, 29.05],
  [93.35, 28.2],
  [92.05, 27.9],
  [91.6, 26.9],
  [89.85, 26.8],
  [88.92, 27.12],
  [88.62, 27.95],
  [88.12, 27.82],
  [88.02, 26.72],
  [86.5, 26.52],
  [84.5, 27.2],
  [82.5, 27.8],
  [81.0, 28.55],
  [80.12, 29.2],
  [80.95, 30.2],
  [79.8, 30.9],
  [78.9, 31.32],
  [78.6, 32.1],
  [79.15, 32.8],
  [79.6, 33.7],
  [78.8, 34.55],
  [77.9, 35.4],
  [76.5, 36.25],
  [75.0, 36.95],
  [73.8, 36.85],
  [72.6, 36.1],
  [73.3, 34.7],
  [73.8, 33.8],
  [74.3, 32.7],
  [75.3, 32.2],
  [74.5, 31.65],
  [73.9, 30.25],
  [73.1, 29.25],
  [71.5, 28.0],
  [70.3, 27.0],
  [69.5, 26.0],
  [70.85, 25.0],
  [70.95, 24.45],
  [68.8, 24.05],
];

const SRI_LANKA_COORDS: [number, number][] = [
  [80.05, 9.75],
  [80.85, 9.2],
  [81.8, 7.6],
  [81.4, 6.3],
  [80.4, 5.95],
  [79.82, 6.95],
  [79.75, 8.7],
];

const RIVER_PATHS: { name: string; coords: [number, number][] }[] = [
  {
    name: 'Sutlej',
    coords: [
      [79.1, 31.8],
      [77.4, 31.3],
      [76.43, 31.41],
      [75.1, 31.1],
      [74.1, 30.4],
    ],
  },
  {
    name: 'Ganga',
    coords: [
      [78.48, 30.38],
      [78.15, 29.95],
      [78.38, 28.19],
      [80.35, 26.45],
      [81.85, 25.43],
      [85.15, 25.6],
      [87.9, 24.8],
      [88.36, 22.57],
    ],
  },
  {
    name: 'Brahmaputra',
    coords: [
      [95.4, 28.3],
      [94.2, 27.1],
      [92.8, 26.6],
      [91.7, 26.18],
      [90.0, 26.05],
    ],
  },
  {
    name: 'Narmada',
    coords: [
      [81.75, 22.68],
      [79.9, 23.15],
      [76.8, 22.45],
      [73.75, 21.83],
      [72.85, 21.65],
    ],
  },
  {
    name: 'Mahanadi',
    coords: [
      [81.9, 20.4],
      [83.87, 21.57],
      [85.85, 20.45],
      [86.68, 20.3],
    ],
  },
  {
    name: 'Godavari',
    coords: [
      [73.6, 19.95],
      [76.9, 19.15],
      [79.45, 18.76],
      [81.8, 17.0],
      [82.25, 16.95],
    ],
  },
  {
    name: 'Krishna',
    coords: [
      [73.7, 17.9],
      [76.33, 15.26],
      [79.31, 16.58],
      [80.85, 16.2],
    ],
  },
];

function getCategoryColor(cat: MapCategory): { fill: string; stroke: string } {
  switch (cat) {
    case 'inc-session':
      return { fill: '#D97706', stroke: '#78350F' };
    case 'satyagraha':
      return { fill: '#DC2626', stroke: '#7F1D1D' };
    case 'dam':
      return { fill: '#0284C7', stroke: '#0C4A6E' };
    case 'iron-ore':
    case 'coal-mine':
    case 'oil-field':
      return { fill: '#7C2D12', stroke: '#431407' };
    case 'thermal-plant':
    case 'nuclear-plant':
      return { fill: '#7C3AED', stroke: '#4C1D95' };
    case 'steel-plant':
    case 'software-park':
      return { fill: '#4338CA', stroke: '#1E1B4B' };
    case 'seaport':
    case 'airport':
      return { fill: '#059669', stroke: '#064E3B' };
    case 'soil-zone':
      return { fill: '#A16207', stroke: '#422006' };
    case 'crop-zone':
      return { fill: '#15803D', stroke: '#14532D' };
  }
}

export const IndiaInteractiveMap: React.FC<IndiaInteractiveMapProps> = ({
  locations,
  selectedLocationId,
  onSelectLocation,
  hideLabels = false,
  showSoilOverlay = false,
  showCropOverlay = false,
  quizFeedback = null,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((z) => Math.min(2.6, Number((z + 0.3).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.3).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (zoom <= 1) return;
    setDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    setPan({
      x: Math.max(-220, Math.min(220, e.clientX - dragOrigin.x)),
      y: Math.max(-220, Math.min(220, e.clientY - dragOrigin.y)),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const tropicY = project(75, 23.5)[1];

  return (
    <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-[#EEF5FC] dark:bg-slate-900 overflow-hidden select-none">
      {/* Top Map Controls */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xs border border-slate-200 dark:border-slate-700 rounded-lg p-1 shadow-xs">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in map"
          className="p-1.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out map"
          className="p-1.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset map view"
          className="p-1.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Compass & Scale Label */}
      <div className="absolute top-3 left-3 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <LocateFixed className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400 shrink-0" aria-hidden="true" />
        <span>Outline Political Map of India · {locations.length} Pins</span>
      </div>

      <svg
        viewBox="0 0 640 700"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`w-full h-auto max-h-[650px] block ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
        role="img"
        aria-label="Interactive NCERT Class 10 India Map"
      >
        <g
          transform={`translate(${320 + pan.x}, ${350 + pan.y}) scale(${zoom}) translate(-320, -350)`}
        >
          {/* Lat/Lon Graticule */}
          {[70, 75, 80, 85, 90, 95].map((lon) => {
            const [x] = project(lon, 20);
            return (
              <g key={`lon-${lon}`}>
                <line
                  x1={x}
                  y1={25}
                  x2={x}
                  y2={675}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={0.6}
                  strokeDasharray="3 3"
                />
                <text x={x + 2} y={688} fontSize="9" className="fill-slate-500 dark:fill-slate-400" fontFamily="monospace">
                  {lon}°E
                </text>
              </g>
            );
          })}

          {[10, 15, 20, 25, 30, 35].map((lat) => {
            const [, y] = project(75, lat);
            return (
              <g key={`lat-${lat}`}>
                <line
                  x1={25}
                  y1={y}
                  x2={615}
                  y2={y}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={0.6}
                  strokeDasharray="3 3"
                />
                <text x={8} y={y - 3} fontSize="9" className="fill-slate-500 dark:fill-slate-400" fontFamily="monospace">
                  {lat}°N
                </text>
              </g>
            );
          })}

          {/* Tropic of Cancer */}
          <line
            x1={25}
            y1={tropicY}
            x2={615}
            y2={tropicY}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={0.9}
            strokeDasharray="6 4"
          />
          <text x={45} y={tropicY - 4} fontSize="8.5" className="fill-slate-600 dark:fill-slate-400" fontStyle="italic">
            Tropic of Cancer (23°30′N)
          </text>

          {/* Sri Lanka Context */}
          <polygon
            points={toPolylinePoints(SRI_LANKA_COORDS)}
            className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1}
          />

          {/* India Mainland */}
          <polygon
            points={toPolylinePoints(INDIA_OUTLINE_COORDS)}
            className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-400"
            strokeWidth={1.6}
            strokeLinejoin="round"
          />

          {/* Optional Ch 1 Soil Zone Overlays */}
          {showSoilOverlay && (
            <g opacity={0.28}>
              <ellipse
                cx={project(77.2, 32.0)[0]}
                cy={project(77.2, 32.0)[1]}
                rx={42}
                ry={34}
                fill="#15803D"
              />
              <ellipse
                cx={project(81.0, 26.8)[0]}
                cy={project(81.0, 26.8)[1]}
                rx={95}
                ry={30}
                fill="#16A34A"
              />
              <ellipse
                cx={project(71.5, 26.8)[0]}
                cy={project(71.5, 26.8)[1]}
                rx={36}
                ry={40}
                fill="#EAB308"
              />
              <ellipse
                cx={project(76.2, 20.4)[0]}
                cy={project(76.2, 20.4)[1]}
                rx={55}
                ry={44}
                fill="#475569"
              />
              <ellipse
                cx={project(81.5, 17.5)[0]}
                cy={project(81.5, 17.5)[1]}
                rx={46}
                ry={55}
                fill="#DC2626"
              />
            </g>
          )}

          {/* Optional Ch 4 Crop Zone Overlays */}
          {showCropOverlay && (
            <g opacity={0.24}>
              <ellipse
                cx={project(76.2, 29.8)[0]}
                cy={project(76.2, 29.8)[1]}
                rx={44}
                ry={30}
                fill="#D97706"
              />
              <ellipse
                cx={project(86.5, 23.2)[0]}
                cy={project(86.5, 23.2)[1]}
                rx={48}
                ry={40}
                fill="#059669"
              />
              <ellipse
                cx={project(72.0, 21.8)[0]}
                cy={project(72.0, 21.8)[1]}
                rx={42}
                ry={36}
                fill="#2563EB"
              />
            </g>
          )}

          {/* Major Indian Rivers */}
          {RIVER_PATHS.map((river) => (
            <polyline
              key={river.name}
              points={toPolylinePoints(river.coords)}
              fill="none"
              stroke="#93C5FD"
              strokeWidth={1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Andaman & Nicobar Islands */}
          <g className="fill-white dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400" strokeWidth={1}>
            {[
              [92.9, 13.2, 3],
              [92.8, 12.2, 3.2],
              [92.7, 11.4, 2.5],
              [92.75, 9.2, 2.2],
              [93.75, 7.1, 2.6],
            ].map(([lon, lat, r], i) => {
              const [cx, cy] = project(lon, lat);
              return <circle key={`an-${i}`} cx={cx} cy={cy} r={r} />;
            })}
          </g>

          {/* Lakshadweep Islands */}
          <g className="fill-white dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400" strokeWidth={0.9}>
            {[
              [72.6, 11.1],
              [72.9, 10.6],
              [73.0, 8.3],
            ].map(([lon, lat], i) => {
              const [cx, cy] = project(lon, lat);
              return <circle key={`lk-${i}`} cx={cx} cy={cy} r={1.8} />;
            })}
          </g>

          {/* Sea Labels */}
          <text
            x={project(69.5, 14.5)[0]}
            y={project(69.5, 14.5)[1]}
            fontSize="10"
            fill="#64748B"
            fontStyle="italic"
            letterSpacing="1.5"
          >
            ARABIAN SEA
          </text>
          <text
            x={project(85.2, 14.5)[0]}
            y={project(85.2, 14.5)[1]}
            fontSize="10"
            fill="#64748B"
            fontStyle="italic"
            letterSpacing="1.5"
          >
            BAY OF BENGAL
          </text>
          <text
            x={project(75.5, 6.9)[0]}
            y={project(75.5, 6.9)[1]}
            fontSize="10"
            fill="#64748B"
            fontStyle="italic"
            letterSpacing="2"
          >
            INDIAN OCEAN
          </text>

          {/* Location Markers */}
          {locations.map((loc) => {
            const [cx, cy] = project(loc.lon, loc.lat);
            const isSelected = loc.id === selectedLocationId;
            const colors = getCategoryColor(loc.category);

            const isQuizTarget = quizFeedback?.targetId === loc.id;
            const isQuizWrongPick =
              quizFeedback?.pickedId === loc.id && quizFeedback.targetId !== loc.id;

            const fill = isQuizTarget
              ? '#059669'
              : isQuizWrongPick
                ? '#DC2626'
                : colors.fill;
            const stroke = isSelected || isQuizTarget ? '#0F172A' : '#FFFFFF';
            const radius = isSelected || isQuizTarget ? 6.5 / Math.sqrt(zoom) : 4.6 / Math.sqrt(zoom);

            return (
              <g
                key={loc.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectLocation(loc);
                }}
                className="cursor-pointer"
              >
                {(isSelected || isQuizTarget) && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius * 1.9}
                    fill="none"
                    stroke={fill}
                    strokeWidth={1.6 / Math.sqrt(zoom)}
                    opacity={0.75}
                  />
                )}

                {loc.bookId === 'history' ? (
                  /* Diamond marker for History locations */
                  <polygon
                    points={`${cx},${cy - radius * 1.2} ${cx + radius * 1.2},${cy} ${cx},${cy + radius * 1.2} ${cx - radius * 1.2},${cy}`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={1.3 / Math.sqrt(zoom)}
                  />
                ) : loc.category === 'dam' ? (
                  /* Triangle marker for Dams */
                  <polygon
                    points={`${cx},${cy - radius * 1.25} ${cx + radius * 1.15},${cy + radius * 0.95} ${cx - radius * 1.15},${cy + radius * 0.95}`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={1.3 / Math.sqrt(zoom)}
                  />
                ) : loc.category === 'steel-plant' || loc.category === 'software-park' ? (
                  /* Square marker for Industries / IT Parks */
                  <rect
                    x={cx - radius * 0.9}
                    y={cy - radius * 0.9}
                    width={radius * 1.8}
                    height={radius * 1.8}
                    rx={1.2}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={1.3 / Math.sqrt(zoom)}
                  />
                ) : (
                  /* Circle marker for Mines, Power Plants, Ports, Airports, Zones */
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={1.3 / Math.sqrt(zoom)}
                  />
                )}

                {!hideLabels && (isSelected || locations.length <= 16) && (
                  <text
                    x={cx + radius + 3.5}
                    y={cy + 3}
                    fontSize={9.5 / Math.sqrt(zoom)}
                    fontWeight={isSelected ? '700' : '600'}
                    className="pointer-events-none fill-slate-900 dark:fill-slate-100 stroke-white dark:stroke-slate-900"
                    style={{
                      paintOrder: 'stroke',
                      strokeWidth: `${2.5 / Math.sqrt(zoom)}px`,
                      strokeLinejoin: 'round',
                    }}
                  >
                    {loc.name.replace(/ (Dam|Iron Ore Mine|Coal Mine|Oil Field|Thermal Power Plant|Nuclear Power Plant|Steel Plant|Software Park|Seaport)/, '')}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Bottom Legend Bar */}
      <div className="px-4 py-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rotate-45 bg-amber-600 inline-block" />
          History (Diamond)
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-0 h-0 border-l-[5px] border-r-[5px] border-b-[9px] border-l-transparent border-r-transparent border-b-sky-600 inline-block" />
          Dams (Triangle)
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-xs bg-indigo-700 inline-block" />
          Industries &amp; IT (Square)
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-900 inline-block" />
          Mines &amp; Oil
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-600 inline-block" />
          Power Plants
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
          Ports &amp; Airports
        </span>
      </div>
    </div>
  );
};
