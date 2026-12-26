import React from 'react';

interface MinsterParkMapProps {
  selectedQuestion: number | null;
  assignedLetters: Record<number, string>;
  onSelectMarker: (letter: string) => void;
}

const MARKERS: Array<{ letter: string; x: number; y: number }> = [
  { letter: 'A', x: 168, y: 120 },
  { letter: 'B', x: 256, y: 123 },
  { letter: 'C', x: 392, y: 150 },
  { letter: 'D', x: 214, y: 264 },
  { letter: 'E', x: 262, y: 222 },
  { letter: 'F', x: 386, y: 258 },
  { letter: 'G', x: 140, y: 360 },
  { letter: 'H', x: 242, y: 342 },
  { letter: 'I', x: 356, y: 325 },
];

export const MinsterParkMap: React.FC<MinsterParkMapProps> = ({
  selectedQuestion,
  assignedLetters,
  onSelectMarker,
}) => {
  // Reverse lookup: letter -> list of question numbers assigned to it
  const usedBy: Record<string, number[]> = {};
  Object.entries(assignedLetters).forEach(([qStr, letter]) => {
    const clean = letter.trim().toUpperCase();
    if (!clean) return;
    if (!usedBy[clean]) usedBy[clean] = [];
    usedBy[clean].push(Number(qStr));
  });

  const activeLetter = selectedQuestion ? assignedLetters[selectedQuestion]?.toUpperCase() : '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Minster Park Map
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedQuestion && selectedQuestion >= 15 && selectedQuestion <= 20
              ? `Click a letter (A–I) on the map to assign it to Question ${selectedQuestion}.`
              : 'Select a question (15–20) below, then click a letter marker on the map.'}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      <svg
        viewBox="0 0 520 445"
        className="w-full max-w-[520px] mx-auto block select-none"
        role="img"
        aria-label="Schematic map of Minster Park with River at north, West gate, East gate, South gate, Lily pond in center, and clickable markers A through I"
      >
        {/* Background lawn */}
        <rect
          x="118"
          y="96"
          width="298"
          height="294"
          fill="#f8fafc"
          className="dark:fill-slate-800/50"
          stroke="none"
        />

        {/* North arrow */}
        <g transform="translate(388, 38)">
          <text
            x="0"
            y="10"
            textAnchor="middle"
            className="fill-slate-800 dark:fill-slate-200 font-semibold"
            fontSize="13"
          >
            N
          </text>
          <line x1="0" y1="30" x2="0" y2="16" stroke="currentColor" strokeWidth="1.6" className="text-slate-800 dark:text-slate-200" />
          <polygon points="-3.5,20 0,14 3.5,20" className="fill-slate-800 dark:fill-slate-200" />
        </g>

        {/* River top channel */}
        <path
          d="M 110 62 Q 245 48, 424 72"
          fill="none"
          stroke="#1e3a5f"
          strokeWidth="1.6"
          className="dark:stroke-sky-400"
        />
        <path
          d="M 110 96 Q 245 84, 424 114"
          fill="none"
          stroke="#1e3a5f"
          strokeWidth="1.6"
          className="dark:stroke-sky-400"
        />
        <path
          d="M 110 62 Q 245 48, 424 72 L 424 114 Q 245 84, 110 96 Z"
          fill="#dbeafe"
          fillOpacity="0.65"
          className="dark:fill-sky-900/40"
        />
        <text
          x="262"
          y="80"
          textAnchor="middle"
          fontSize="14"
          fontWeight="500"
          className="fill-slate-800 dark:fill-sky-100"
        >
          River
        </text>

        {/* Outer park boundary with gate openings */}
        {/* West boundary split for West gate */}
        <line x1="118" y1="96" x2="118" y2="232" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        <line x1="118" y1="264" x2="118" y2="390" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        {/* South boundary split for South gate */}
        <line x1="118" y1="390" x2="250" y2="390" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        <line x1="274" y1="390" x2="416" y2="390" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        {/* East boundary split for East gate */}
        <line x1="416" y1="112" x2="416" y2="226" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        <line x1="416" y1="258" x2="416" y2="390" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />

        {/* Footpaths (outlined white corridors like original booklet) */}
        <g fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 dark:text-slate-500">
          {/* West-East central road */}
          <path d="M 118 242 L 416 242" />
          {/* North-South central road */}
          <path d="M 262 96 L 262 390" />
          {/* Upper horizontal curving path */}
          <path d="M 182 152 Q 262 138, 368 158" />
          {/* West side curved loop path from West gate to north and south */}
          <path d="M 118 242 Q 168 232, 182 152 Q 186 122, 168 100" />
          <path d="M 118 256 Q 152 262, 166 280 L 154 350 Q 152 368, 174 366 L 262 358" />
          {/* East curved path */}
          <path d="M 416 240 Q 388 228, 368 158" />
          {/* South-East path */}
          <path d="M 380 242 L 372 325 Q 368 352, 336 354 L 262 358" />
        </g>

        {/* Inner white fill for crisp road look */}
        <g fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="dark:stroke-slate-700">
          <path d="M 118 242 L 416 242" />
          <path d="M 262 96 L 262 390" />
          <path d="M 182 152 Q 262 138, 368 158" />
          <path d="M 118 242 Q 168 232, 182 152 Q 186 122, 168 100" />
          <path d="M 118 256 Q 152 262, 166 280 L 154 350 Q 152 368, 174 366 L 262 358" />
          <path d="M 416 240 Q 388 228, 368 158" />
          <path d="M 380 242 L 372 325 Q 368 352, 336 354 L 262 358" />
        </g>

        {/* Lily pond circle in center */}
        <circle
          cx="262"
          cy="268"
          r="34"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.8"
          className="text-slate-600 dark:fill-slate-700 dark:text-slate-300"
        />
        <circle
          cx="262"
          cy="268"
          r="26"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="1"
          strokeOpacity="0.45"
          className="dark:fill-sky-900/50 dark:stroke-sky-400"
        />
        <text
          x="262"
          y="265"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          className="fill-slate-800 dark:fill-sky-100"
        >
          Lily
        </text>
        <text
          x="262"
          y="279"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          className="fill-slate-800 dark:fill-sky-100"
        >
          pond
        </text>

        {/* Gate Labels */}
        <text x="108" y="244" textAnchor="end" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          West
        </text>
        <text x="108" y="260" textAnchor="end" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          gate
        </text>

        <text x="426" y="240" textAnchor="start" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          East
        </text>
        <text x="426" y="256" textAnchor="start" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          gate
        </text>

        <text x="262" y="410" textAnchor="middle" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          South
        </text>
        <text x="262" y="426" textAnchor="middle" fontSize="13" fontWeight="500" className="fill-slate-800 dark:fill-slate-200">
          gate
        </text>

        {/* Interactive Letter Markers A–I */}
        {MARKERS.map((marker) => {
          const isCurrent = activeLetter === marker.letter;
          const assignedQs = usedBy[marker.letter] ?? [];
          const hasAssigned = assignedQs.length > 0;

          return (
            <g
              key={marker.letter}
              transform={`translate(${marker.x}, ${marker.y})`}
              onClick={() => onSelectMarker(marker.letter)}
              className="cursor-pointer group"
              role="button"
              tabIndex={0}
              aria-label={`Map location ${marker.letter}${hasAssigned ? `, assigned to question ${assignedQs.join(', ')}` : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMarker(marker.letter);
                }
              }}
            >
              <rect
                x="-14"
                y="-14"
                width="28"
                height="28"
                rx="4"
                className={
                  isCurrent
                    ? 'fill-[#1e3a5f] stroke-[#1e3a5f] dark:fill-sky-500 dark:stroke-sky-400'
                    : hasAssigned
                    ? 'fill-amber-100 stroke-amber-600 dark:fill-amber-900/60 dark:stroke-amber-400'
                    : 'fill-white stroke-slate-700 group-hover:fill-slate-100 dark:fill-slate-900 dark:stroke-slate-300 dark:group-hover:fill-slate-800'
                }
                strokeWidth={isCurrent ? 2 : 1.5}
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                className={
                  isCurrent
                    ? 'fill-white dark:fill-slate-950'
                    : hasAssigned
                    ? 'fill-amber-950 dark:fill-amber-100'
                    : 'fill-slate-900 dark:fill-slate-100'
                }
              >
                {marker.letter}
              </text>
              {hasAssigned && (
                <g transform="translate(13, -13)">
                  <rect
                    x="-10"
                    y="-8"
                    width="20"
                    height="14"
                    rx="3"
                    className="fill-[#1e3a5f] dark:fill-sky-400"
                  />
                  <text
                    x="0"
                    y="2.5"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    className="fill-white dark:fill-slate-950 font-mono"
                  >
                    {assignedQs.join(',')}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
