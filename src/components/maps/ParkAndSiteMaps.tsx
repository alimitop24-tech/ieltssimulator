import React from 'react';

interface Ielts16MapProps {
  selectedQuestion: number | null;
  assignedLetters: Record<number, string>;
  onSelectMarker: (letter: string) => void;
}

interface MarkerDef {
  letter: string;
  x: number;
  y: number;
}

function buildUsedBy(assignedLetters: Record<number, string>, minQ: number, maxQ: number) {
  const usedBy: Record<string, number[]> = {};
  Object.entries(assignedLetters).forEach(([qStr, letter]) => {
    const qNum = Number(qStr);
    if (qNum < minQ || qNum > maxQ) return;
    const clean = letter.trim().toUpperCase();
    if (!clean) return;
    if (!usedBy[clean]) usedBy[clean] = [];
    usedBy[clean].push(qNum);
  });
  return usedBy;
}

const MapMarker: React.FC<{
  marker: MarkerDef;
  isCurrent: boolean;
  assignedQs: number[];
  onSelect: () => void;
}> = ({ marker, isCurrent, assignedQs, onSelect }) => {
  const hasAssigned = assignedQs.length > 0;
  return (
    <g
      transform={`translate(${marker.x}, ${marker.y})`}
      onClick={onSelect}
      className="cursor-pointer group"
      role="button"
      tabIndex={0}
      aria-label={`Map location ${marker.letter}${hasAssigned ? `, assigned to question ${assignedQs.join(', ')}` : ''}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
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
};

const STEVENSON_MARKERS: MarkerDef[] = [
  { letter: 'A', x: 146, y: 120 },
  { letter: 'B', x: 242, y: 120 },
  { letter: 'C', x: 400, y: 152 },
  { letter: 'D', x: 146, y: 206 },
  { letter: 'E', x: 242, y: 206 },
  { letter: 'F', x: 118, y: 294 },
  { letter: 'G', x: 326, y: 294 },
  { letter: 'H', x: 118, y: 368 },
  { letter: 'I', x: 206, y: 368 },
  { letter: 'J', x: 294, y: 368 },
];

export const StevensonSiteMap: React.FC<Ielts16MapProps> = ({
  selectedQuestion,
  assignedLetters,
  onSelectMarker,
}) => {
  const usedBy = buildUsedBy(assignedLetters, 15, 20);
  const activeLetter = selectedQuestion ? assignedLetters[selectedQuestion]?.toUpperCase() : '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Stevenson&apos;s Site Plan
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedQuestion && selectedQuestion >= 15 && selectedQuestion <= 20
              ? `Click a letter (A–J) on the plan to assign it to Question ${selectedQuestion}.`
              : 'Select a question (15–20), then click a letter marker on the plan.'}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      <svg
        viewBox="0 0 540 465"
        className="w-full max-w-[540px] mx-auto block select-none"
        role="img"
        aria-label="Schematic site plan of Stevenson's showing Factory at top, Access road and parking area on the right, Open courtyard in the centre, Reception near Main road at the bottom, and clickable locations A through J"
      >
        {/* Site boundary */}
        <rect
          x="52"
          y="36"
          width="436"
          height="368"
          rx="4"
          fill="#f8fafc"
          stroke="currentColor"
          strokeWidth="1.8"
          className="dark:fill-slate-800/45 text-slate-700 dark:text-slate-300"
        />

        {/* Trees along west border */}
        {[88, 126, 164, 202, 240, 278, 316, 354].map((cy) => (
          <g key={cy}>
            <circle
              cx="70"
              cy={cy}
              r="11"
              className="fill-emerald-100 stroke-emerald-600/70 dark:fill-emerald-900/40 dark:stroke-emerald-500/70"
              strokeWidth="1.2"
            />
            <circle
              cx="70"
              cy={cy}
              r="3"
              className="fill-emerald-600/60 dark:fill-emerald-400/60"
            />
          </g>
        ))}

        {/* Factory building (top) */}
        <rect
          x="104"
          y="48"
          width="244"
          height="42"
          rx="2"
          className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.5"
        />
        <text
          x="226"
          y="74"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          FACTORY
        </text>

        {/* Access Road (right side vertical corridor + parking loop) */}
        <rect
          x="362"
          y="36"
          width="76"
          height="368"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.4"
          className="dark:fill-slate-900/70 text-slate-400 dark:text-slate-500"
        />
        <text
          x="400"
          y="236"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          transform="rotate(-90 400 236)"
          className="fill-slate-500 dark:fill-slate-400 tracking-wider uppercase"
        >
          Access Road
        </text>
        {/* Parking bays */}
        <rect
          x="444"
          y="112"
          width="36"
          height="90"
          rx="2"
          fill="#e2e8f0"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="dark:fill-slate-700/60 text-slate-500 dark:text-slate-400"
        />
        <text
          x="462"
          y="160"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          transform="rotate(-90 462 160)"
          className="fill-slate-600 dark:fill-slate-300"
        >
          Parking
        </text>

        {/* Upper row & middle row guide boxes */}
        <rect
          x="104"
          y="102"
          width="84"
          height="36"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="text-slate-400 dark:text-slate-500"
        />
        <rect
          x="200"
          y="102"
          width="84"
          height="36"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="text-slate-400 dark:text-slate-500"
        />
        <rect
          x="104"
          y="188"
          width="84"
          height="36"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="text-slate-400 dark:text-slate-500"
        />
        <rect
          x="200"
          y="188"
          width="84"
          height="36"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          className="text-slate-400 dark:text-slate-500"
        />

        {/* Open Courtyard (centre) */}
        <rect
          x="156"
          y="246"
          width="136"
          height="84"
          rx="3"
          className="fill-white stroke-slate-400 dark:fill-slate-800/70 dark:stroke-slate-500"
          strokeWidth="1.3"
        />
        <text
          x="224"
          y="285"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          className="fill-slate-700 dark:fill-slate-200"
        >
          OPEN
        </text>
        <text
          x="224"
          y="301"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          className="fill-slate-700 dark:fill-slate-200"
        >
          COURTYARD
        </text>

        {/* Reception (bottom right before access road) */}
        <rect
          x="316"
          y="346"
          width="42"
          height="46"
          rx="2"
          className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.4"
        />
        <text
          x="337"
          y="372"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Recep.
        </text>

        {/* Main Road (bottom) */}
        <rect
          x="24"
          y="404"
          width="492"
          height="36"
          fill="#e2e8f0"
          stroke="currentColor"
          strokeWidth="1.5"
          className="dark:fill-slate-800 text-slate-600 dark:text-slate-400"
        />
        <text
          x="270"
          y="427"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100 tracking-wide"
        >
          MAIN ROAD
        </text>

        {/* Entrance arrow */}
        <line
          x1="400"
          y1="404"
          x2="400"
          y2="378"
          stroke="currentColor"
          strokeWidth="1.8"
          className="text-slate-700 dark:text-slate-300"
        />
        <polygon points="395,382 400,373 405,382" className="fill-slate-700 dark:fill-slate-300" />

        {/* Interactive markers A–J */}
        {STEVENSON_MARKERS.map((marker) => (
          <MapMarker
            key={marker.letter}
            marker={marker}
            isCurrent={activeLetter === marker.letter}
            assignedQs={usedBy[marker.letter] ?? []}
            onSelect={() => onSelectMarker(marker.letter)}
          />
        ))}
      </svg>
    </div>
  );
};

const RECREATION_MARKERS: MarkerDef[] = [
  { letter: 'A', x: 136, y: 128 },
  { letter: 'B', x: 108, y: 212 },
  { letter: 'C', x: 194, y: 312 },
  { letter: 'D', x: 186, y: 222 },
  { letter: 'E', x: 306, y: 128 },
  { letter: 'F', x: 406, y: 188 },
  { letter: 'G', x: 334, y: 308 },
  { letter: 'H', x: 286, y: 368 },
  { letter: 'I', x: 418, y: 356 },
];

export const RecreationGroundMap: React.FC<Ielts16MapProps> = ({
  selectedQuestion,
  assignedLetters,
  onSelectMarker,
}) => {
  const usedBy = buildUsedBy(assignedLetters, 15, 20);
  const activeLetter = selectedQuestion ? assignedLetters[selectedQuestion]?.toUpperCase() : '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Recreation Ground Plan
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedQuestion && selectedQuestion >= 15 && selectedQuestion <= 20
              ? `Click a letter (A–I) on the map to assign it to Question ${selectedQuestion}.`
              : 'Select a question (15–20), then click a letter marker on the map.'}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      <svg
        viewBox="0 0 540 460"
        className="w-full max-w-[540px] mx-auto block select-none"
        role="img"
        aria-label="Schematic map of Recreation Ground with River along the north, Field on the far west, Footpath to Community Hall, Road along the south, line of trees dividing west and east, and clickable markers A through I"
      >
        {/* River across top */}
        <path
          d="M 48 56 Q 210 38, 492 60 L 492 94 Q 210 74, 48 92 Z"
          fill="#dbeafe"
          stroke="#0284c7"
          strokeWidth="1.5"
          className="dark:fill-sky-900/40 dark:stroke-sky-400"
        />
        <text
          x="265"
          y="74"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          className="fill-slate-800 dark:fill-sky-100"
        >
          RIVER
        </text>

        {/* Compass top right */}
        <g transform="translate(468, 126)">
          <line x1="0" y1="-16" x2="0" y2="16" stroke="currentColor" strokeWidth="1.4" className="text-slate-700 dark:text-slate-300" />
          <line x1="-16" y1="0" x2="16" y2="0" stroke="currentColor" strokeWidth="1.4" className="text-slate-700 dark:text-slate-300" />
          <text x="0" y="-20" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-800 dark:fill-slate-200">N</text>
          <text x="0" y="27" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">S</text>
          <text x="23" y="3" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">E</text>
          <text x="-23" y="3" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">W</text>
        </g>

        {/* Recreation ground outline */}
        <rect
          x="74"
          y="92"
          width="396"
          height="302"
          fill="#f8fafc"
          stroke="currentColor"
          strokeWidth="1.6"
          className="dark:fill-slate-800/45 text-slate-700 dark:text-slate-300"
        />

        {/* Field label far left */}
        <rect
          x="20"
          y="148"
          width="54"
          height="196"
          fill="#ecfdf5"
          stroke="currentColor"
          strokeWidth="1.2"
          className="dark:fill-emerald-950/30 text-slate-400 dark:text-slate-600"
        />
        <text
          x="47"
          y="250"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          transform="rotate(-90 47 250)"
          className="fill-emerald-800 dark:fill-emerald-300 tracking-wide"
        >
          FIELD
        </text>

        {/* Line of trees dividing west and east sections */}
        {[128, 168, 208, 248, 288].map((cy) => (
          <g key={cy}>
            <circle
              cx="262"
              cy={cy}
              r="14"
              className="fill-emerald-100 stroke-emerald-600/80 dark:fill-emerald-900/50 dark:stroke-emerald-400/70"
              strokeWidth="1.3"
            />
            <circle cx="262" cy={cy} r="3.5" className="fill-emerald-600/60 dark:fill-emerald-400/60" />
          </g>
        ))}

        {/* Dashed footpath leading down from river to Community Hall and across */}
        <path
          d="M 192 94 L 192 162 Q 192 260, 250 288"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          className="text-slate-600 dark:text-slate-300"
        />
        <path
          d="M 278 294 L 408 294"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          className="text-slate-600 dark:text-slate-300"
        />

        {/* Community Hall */}
        <rect
          x="216"
          y="296"
          width="84"
          height="46"
          rx="3"
          className="fill-slate-200 stroke-slate-700 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.5"
        />
        <text
          x="258"
          y="316"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          className="fill-slate-900 dark:fill-slate-100"
        >
          Community
        </text>
        <text
          x="258"
          y="330"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          className="fill-slate-900 dark:fill-slate-100"
        >
          Hall
        </text>

        {/* Entrance path from road */}
        <line
          x1="258"
          y1="394"
          x2="258"
          y2="342"
          stroke="currentColor"
          strokeWidth="6"
          className="text-slate-300 dark:text-slate-600"
        />

        {/* Road along bottom */}
        <rect
          x="20"
          y="394"
          width="500"
          height="34"
          fill="#e2e8f0"
          stroke="currentColor"
          strokeWidth="1.5"
          className="dark:fill-slate-800 text-slate-600 dark:text-slate-400"
        />
        <text
          x="270"
          y="416"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100 tracking-wide"
        >
          ROAD
        </text>

        {/* Key bottom-left */}
        <g transform="translate(26, 438)">
          <line
            x1="0"
            y1="8"
            x2="34"
            y2="8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            className="text-slate-600 dark:text-slate-300"
          />
          <text x="42" y="12" fontSize="11" className="fill-slate-600 dark:fill-slate-400">
            Footpath
          </text>
        </g>

        {/* Interactive markers A–I */}
        {RECREATION_MARKERS.map((marker) => (
          <MapMarker
            key={marker.letter}
            marker={marker}
            isCurrent={activeLetter === marker.letter}
            assignedQs={usedBy[marker.letter] ?? []}
            onSelect={() => onSelectMarker(marker.letter)}
          />
        ))}
      </svg>
    </div>
  );
};

const CROFT_VALLEY_MARKERS: MarkerDef[] = [
  { letter: 'A', x: 74, y: 170 },
  { letter: 'B', x: 204, y: 102 },
  { letter: 'C', x: 408, y: 124 },
  { letter: 'D', x: 226, y: 208 },
  { letter: 'E', x: 328, y: 190 },
  { letter: 'F', x: 342, y: 256 },
  { letter: 'G', x: 164, y: 376 },
  { letter: 'H', x: 372, y: 332 },
];

export const CroftValleyParkMap: React.FC<Ielts16MapProps> = ({
  selectedQuestion,
  assignedLetters,
  onSelectMarker,
}) => {
  const usedBy = buildUsedBy(assignedLetters, 11, 16);
  const activeLetter = selectedQuestion ? assignedLetters[selectedQuestion]?.toUpperCase() : '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Croft Valley Park Map
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedQuestion && selectedQuestion >= 11 && selectedQuestion <= 16
              ? `Click a letter (A–H) on the map to assign it to Question ${selectedQuestion}.`
              : 'Select a question (11–16), then click a letter marker on the map.'}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      <svg
        viewBox="0 0 540 450"
        className="w-full max-w-[540px] mx-auto block select-none"
        role="img"
        aria-label="Schematic map of Croft Valley Park showing North gate at top, South gate at bottom, Adventure playground top-right, Old museum upper-left, Lake mid-left, Glass houses mid-right, trees, compass, and clickable markers A through H"
      >
        {/* Compass top right */}
        <g transform="translate(486, 118)">
          <line x1="0" y1="-16" x2="0" y2="16" stroke="currentColor" strokeWidth="1.4" className="text-slate-700 dark:text-slate-300" />
          <line x1="-16" y1="0" x2="16" y2="0" stroke="currentColor" strokeWidth="1.4" className="text-slate-700 dark:text-slate-300" />
          <text x="0" y="-20" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-800 dark:fill-slate-200">N</text>
          <text x="0" y="27" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">S</text>
          <text x="23" y="3" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">E</text>
          <text x="-23" y="3" textAnchor="middle" fontSize="9" fontWeight="600" className="fill-slate-600 dark:fill-slate-400">W</text>
        </g>

        {/* Park boundary */}
        <rect
          x="38"
          y="74"
          width="404"
          height="324"
          fill="#f8fafc"
          stroke="currentColor"
          strokeWidth="1.8"
          className="dark:fill-slate-800/45 text-slate-700 dark:text-slate-300"
        />

        {/* North gate */}
        <rect
          x="134"
          y="46"
          width="74"
          height="28"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.5"
          className="dark:fill-slate-900 text-slate-700 dark:text-slate-300"
        />
        <text
          x="171"
          y="64"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          North gate
        </text>
        <line x1="158" y1="74" x2="184" y2="74" stroke="#f8fafc" strokeWidth="3" className="dark:stroke-slate-800" />

        {/* South gate */}
        <rect
          x="244"
          y="398"
          width="74"
          height="28"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.5"
          className="dark:fill-slate-900 text-slate-700 dark:text-slate-300"
        />
        <text
          x="281"
          y="416"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          South gate
        </text>
        <line x1="268" y1="398" x2="294" y2="398" stroke="#f8fafc" strokeWidth="3" className="dark:stroke-slate-800" />

        {/* Adventure playground */}
        <rect
          x="228"
          y="88"
          width="148"
          height="28"
          rx="2"
          className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.4"
        />
        <text
          x="302"
          y="106"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Adventure playground
        </text>

        {/* Main paths schematic */}
        {/* West loop from North gate down around lake to South gate */}
        <path
          d="M 164 74 C 150 116, 94 166, 96 246 C 98 326, 150 354, 266 350"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          className="text-slate-300 dark:text-slate-600"
        />
        <path
          d="M 164 74 C 150 116, 94 166, 96 246 C 98 326, 150 354, 266 350"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-white dark:text-slate-900"
        />

        {/* Side spur off west loop for Marker A */}
        <path
          d="M 102 222 C 86 226, 74 206, 74 190"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          className="text-slate-300 dark:text-slate-600"
        />
        <path
          d="M 102 222 C 86 226, 74 206, 74 190"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="text-white dark:text-slate-900"
        />

        {/* Upper loop from North gate east around U-bend (E) and back between museum & lake */}
        <path
          d="M 178 74 C 194 114, 232 132, 312 136 C 378 140, 382 204, 326 222 C 266 240, 174 236, 114 238"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          className="text-slate-300 dark:text-slate-600"
        />
        <path
          d="M 178 74 C 194 114, 232 132, 312 136 C 378 140, 382 204, 326 222 C 266 240, 174 236, 114 238"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-white dark:text-slate-900"
        />

        {/* Path north from South gate between Lake and Glass houses to U-bend */}
        <path
          d="M 281 398 C 281 324, 286 260, 342 214"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          className="text-slate-300 dark:text-slate-600"
        />
        <path
          d="M 281 398 C 281 324, 286 260, 342 214"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-white dark:text-slate-900"
        />

        {/* Old museum */}
        <rect
          x="130"
          y="194"
          width="74"
          height="28"
          rx="2"
          className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.4"
        />
        <text
          x="167"
          y="212"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Old museum
        </text>

        {/* Lake */}
        <path
          d="M 134 274 C 134 252, 244 250, 256 264 C 268 278, 246 318, 210 322 C 166 326, 134 308, 134 274 Z"
          fill="#dbeafe"
          stroke="#0284c7"
          strokeWidth="1.5"
          className="dark:fill-sky-900/40 dark:stroke-sky-400"
        />
        <text
          x="194"
          y="292"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          className="fill-slate-800 dark:fill-sky-100"
        >
          Lake
        </text>

        {/* Glass houses */}
        <rect
          x="324"
          y="276"
          width="96"
          height="26"
          rx="2"
          className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
          strokeWidth="1.4"
        />
        <text
          x="372"
          y="293"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Glass houses
        </text>

        {/* Decorative trees near Old museum, South gate, and Glass houses */}
        {[
          { x: 152, y: 154 },
          { x: 184, y: 154 },
          { x: 126, y: 368 },
          { x: 204, y: 368 },
          { x: 306, y: 332 },
          { x: 338, y: 332 },
          { x: 408, y: 332 },
        ].map((t, idx) => (
          <g key={idx}>
            <circle
              cx={t.x}
              cy={t.y}
              r="11"
              className="fill-emerald-100 stroke-emerald-600/80 dark:fill-emerald-900/45 dark:stroke-emerald-400/70"
              strokeWidth="1.2"
            />
            <circle
              cx={t.x}
              cy={t.y}
              r="3"
              className="fill-emerald-600/60 dark:fill-emerald-400/60"
            />
          </g>
        ))}

        {/* Interactive markers A–H */}
        {CROFT_VALLEY_MARKERS.map((marker) => (
          <MapMarker
            key={marker.letter}
            marker={marker}
            isCurrent={activeLetter === marker.letter}
            assignedQs={usedBy[marker.letter] ?? []}
            onSelect={() => onSelectMarker(marker.letter)}
          />
        ))}
      </svg>
    </div>
  );
};

const BRANLEY_CASTLE_MARKERS: MarkerDef[] = [
  { letter: 'A', x: 396, y: 54 },
  { letter: 'B', x: 318, y: 150 },
  { letter: 'C', x: 348, y: 274 },
  { letter: 'D', x: 170, y: 244 },
  { letter: 'E', x: 246, y: 280 },
  { letter: 'F', x: 448, y: 236 },
  { letter: 'G', x: 76, y: 316 },
  { letter: 'H', x: 280, y: 332 },
];

export const BranleyCastleMap: React.FC<Ielts16MapProps> = ({
  selectedQuestion,
  assignedLetters,
  onSelectMarker,
}) => {
  const usedBy = buildUsedBy(assignedLetters, 16, 20);
  const activeLetter = selectedQuestion ? assignedLetters[selectedQuestion]?.toUpperCase() : '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Branley Castle
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedQuestion && selectedQuestion >= 16 && selectedQuestion <= 20
              ? `Click a letter (A–H) on the plan to assign it to Question ${selectedQuestion}.`
              : 'Select a question (16–20), then click a letter marker on the plan.'}
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      <svg
        viewBox="0 0 540 440"
        className="w-full max-w-[540px] mx-auto block select-none"
        role="img"
        aria-label="Schematic plan of Branley Castle showing River curving along west and north, circular Walls with Great Hall, Tower, North gate and South gate, Main entrance at the bottom, and clickable locations A through H"
      >
        {/* Outer frame */}
        <rect
          x="16"
          y="16"
          width="508"
          height="408"
          rx="4"
          fill="#f8fafc"
          stroke="currentColor"
          strokeWidth="1.5"
          className="dark:fill-slate-800/45 text-slate-700 dark:text-slate-300"
        />

        {/* Compass Rose */}
        <g transform="translate(66, 66)" className="text-slate-700 dark:text-slate-300">
          <line x1="0" y1="-22" x2="0" y2="22" stroke="currentColor" strokeWidth="1.4" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="currentColor" strokeWidth="1.4" />
          <polyline points="-4,-15 0,-22 4,-15" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <text x="0" y="-26" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">N</text>
          <text x="0" y="34" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">S</text>
          <text x="-30" y="4" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">W</text>
          <text x="30" y="4" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">E</text>
        </g>

        {/* River band */}
        <path
          d="M 88,390 C 128,340 112,268 118,210 C 124,132 178,76 268,78 C 340,80 398,112 496,92"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="22"
          strokeLinecap="round"
          className="dark:stroke-sky-900/70"
        />
        <path
          d="M 88,390 C 128,340 112,268 118,210 C 124,132 178,76 268,78 C 340,80 398,112 496,92"
          fill="none"
          stroke="#0284c7"
          strokeWidth="1.3"
          strokeDasharray="6 6"
          className="dark:stroke-sky-400/80"
        />
        <text
          x="338"
          y="96"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-sky-900 dark:fill-sky-200"
        >
          River
        </text>

        {/* Footpaths */}
        <g
          fill="none"
          stroke="#64748b"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          className="dark:stroke-slate-400"
        >
          {/* Main entrance straight north to South gate */}
          <line x1="298" y1="382" x2="298" y2="306" />
          {/* Left path curving across river toward G and north toward D */}
          <path d="M 298,358 C 218,358 158,324 148,292 C 138,260 144,218 176,188" />
          <path d="M 148,292 C 122,288 104,296 86,312" />
          {/* Right path around walls past F over river bridge to A */}
          <path d="M 298,358 C 378,352 426,306 426,232 C 426,162 414,108 396,64" />
          {/* Inner forks to South gate */}
          <path d="M 298,320 Q 254,306 236,288" />
          <path d="M 298,320 Q 340,308 364,284" />
        </g>

        {/* Small bridges across River */}
        <rect
          x="105"
          y="286"
          width="24"
          height="12"
          rx="2"
          transform="rotate(-24 117 292)"
          className="fill-amber-100 stroke-slate-700 dark:fill-amber-900/50 dark:stroke-slate-300"
          strokeWidth="1.2"
        />
        <rect
          x="404"
          y="91"
          width="24"
          height="12"
          rx="2"
          transform="rotate(-18 416 97)"
          className="fill-amber-100 stroke-slate-700 dark:fill-amber-900/50 dark:stroke-slate-300"
          strokeWidth="1.2"
        />

        {/* Circular Castle Walls */}
        <circle
          cx="298"
          cy="226"
          r="82"
          fill="#e2e8f0"
          stroke="#334155"
          strokeWidth="10"
          className="dark:fill-slate-800 dark:stroke-slate-400"
        />
        <circle
          cx="298"
          cy="226"
          r="76"
          fill="#f1f5f9"
          stroke="#475569"
          strokeWidth="1.2"
          className="dark:fill-slate-900 dark:stroke-slate-500"
        />

        {/* North gate & South gate openings */}
        <rect x="284" y="138" width="28" height="16" className="fill-slate-100 dark:fill-slate-900" />
        <rect x="284" y="298" width="28" height="16" className="fill-slate-100 dark:fill-slate-900" />
        <text
          x="298"
          y="128"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          North gate
        </text>
        <text
          x="298"
          y="290"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          South gate
        </text>

        {/* Great Hall (NW rim) */}
        <ellipse
          cx="236"
          cy="182"
          rx="36"
          ry="28"
          className="fill-white stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-300"
          strokeWidth="1.6"
        />
        <text
          x="236"
          y="179"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Great
        </text>
        <text
          x="236"
          y="192"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Hall
        </text>

        {/* Tower (NE rim) */}
        <circle
          cx="358"
          cy="178"
          r="22"
          className="fill-white stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-300"
          strokeWidth="1.6"
        />
        <text
          x="398"
          y="181"
          textAnchor="start"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-800 dark:fill-slate-100"
        >
          Tower
        </text>

        {/* Walls label */}
        <text
          x="392"
          y="234"
          textAnchor="start"
          fontSize="10.5"
          fontWeight="600"
          className="fill-slate-700 dark:fill-slate-200"
        >
          Walls
        </text>

        {/* Main entrance box */}
        <rect
          x="244"
          y="382"
          width="108"
          height="28"
          rx="3"
          className="fill-white stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-300"
          strokeWidth="1.5"
        />
        <text
          x="298"
          y="400"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          className="fill-slate-900 dark:fill-slate-100"
        >
          Main entrance
        </text>

        {/* Interactive markers A–H */}
        {BRANLEY_CASTLE_MARKERS.map((marker) => (
          <MapMarker
            key={marker.letter}
            marker={marker}
            isCurrent={activeLetter === marker.letter}
            assignedQs={usedBy[marker.letter] ?? []}
            onSelect={() => onSelectMarker(marker.letter)}
          />
        ))}
      </svg>
    </div>
  );
};


