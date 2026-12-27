import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { AnswerMap, ModuleType } from '../../types/exam';

interface NavigatorBarProps {
  module: ModuleType;
  activePart: number;
  activeQuestion: number;
  answers: AnswerMap;
  flagged: Record<number, boolean>;
  onSelectPart: (part: number) => void;
  onSelectQuestion: (num: number) => void;
  onToggleFlag: (num: number) => void;
}

const LISTENING_PARTS: Array<{ part: number; label: string; shortLabel: string; range: [number, number] }> = [
  { part: 1, label: 'Part 1', shortLabel: 'P1', range: [1, 10] },
  { part: 2, label: 'Part 2', shortLabel: 'P2', range: [11, 20] },
  { part: 3, label: 'Part 3', shortLabel: 'P3', range: [21, 30] },
  { part: 4, label: 'Part 4', shortLabel: 'P4', range: [31, 40] },
];

const READING_SECTIONS: Array<{ part: number; label: string; shortLabel: string; range: [number, number] }> = [
  { part: 1, label: 'Section 1', shortLabel: 'S1', range: [1, 14] },
  { part: 2, label: 'Section 2', shortLabel: 'S2', range: [15, 27] },
  { part: 3, label: 'Section 3', shortLabel: 'S3', range: [28, 40] },
];

export const NavigatorBar: React.FC<NavigatorBarProps> = ({
  module,
  activePart,
  activeQuestion,
  answers,
  flagged,
  onSelectPart,
  onSelectQuestion,
  onToggleFlag,
}) => {
  const questionBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const groups = module === 'listening' ? LISTENING_PARTS : READING_SECTIONS;
  const currentGroup = groups.find((g) => g.part === activePart) ?? groups[0];
  const [start, end] = currentGroup.range;
  const questionNums = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  useEffect(() => {
    const el = questionBtnRefs.current[activeQuestion];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }, [activeQuestion, activePart]);

  const countAnswered = (r: [number, number]) => {
    let count = 0;
    for (let i = r[0]; i <= r[1]; i++) {
      if ((answers[i] ?? '').trim().length > 0) count++;
    }
    return count;
  };

  const handleStep = (delta: number) => {
    const next = Math.max(1, Math.min(40, activeQuestion + delta));
    onSelectQuestion(next);
    const groupForNext = groups.find((g) => next >= g.range[0] && next <= g.range[1]);
    if (groupForNext && groupForNext.part !== activePart) {
      onSelectPart(groupForNext.part);
    }
  };

  const isCurrentFlagged = Boolean(flagged[activeQuestion]);

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-3 sm:px-5 pt-2 safe-pb shrink-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-3">
        {/* Top row on mobile: Part/Section tabs + Flag/Prev/Next */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0">
            {groups.map((g) => {
              const answered = countAnswered(g.range);
              const total = g.range[1] - g.range[0] + 1;
              const active = g.part === activePart;
              return (
                <button
                  key={g.part}
                  type="button"
                  onClick={() => onSelectPart(g.part)}
                  className={`btn-tactile min-h-[34px] px-2 sm:px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 flex items-center gap-1 ${
                    active
                      ? 'bg-[#1e3a5f]/10 text-[#1e3a5f] font-semibold dark:bg-sky-500/20 dark:text-sky-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="sm:hidden font-semibold">{g.shortLabel}</span>
                  <span className="hidden sm:inline">{g.label}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    {answered}/{total}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Flag & Prev/Next controls stay always visible */}
          <div className="flex md:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFlag(activeQuestion)}
              aria-label={isCurrentFlagged ? 'Remove flag' : 'Flag for review'}
              className={`btn-tactile inline-flex items-center justify-center min-w-[34px] min-h-[34px] p-1.5 rounded-md border ${
                isCurrentFlagged
                  ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-900/40 dark:border-amber-600 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" fill={isCurrentFlagged ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={activeQuestion <= 1}
              aria-label="Previous question"
              className="btn-tactile inline-flex items-center justify-center min-w-[34px] min-h-[34px] p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={activeQuestion >= 40}
              aria-label="Next question"
              className="btn-tactile inline-flex items-center justify-center min-w-[34px] min-h-[34px] p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question number buttons for active part */}
        <div className="flex items-center gap-1.5 md:gap-1 overflow-x-auto no-scrollbar md:exam-scroll py-0.5 scroll-smooth">
          {questionNums.map((num) => {
            const answered = (answers[num] ?? '').trim().length > 0;
            const isCurrent = activeQuestion === num;
            const isFlag = Boolean(flagged[num]);

            return (
              <button
                key={num}
                ref={(el) => {
                  questionBtnRefs.current[num] = el;
                }}
                type="button"
                onClick={() => onSelectQuestion(num)}
                aria-label={`Question ${num}${answered ? ', answered' : ''}${isFlag ? ', flagged' : ''}`}
                className={`btn-tactile relative w-8 h-8 md:w-7 md:h-7 text-xs font-mono font-medium rounded tabular-nums shrink-0 ${
                  isCurrent
                    ? 'bg-[#1e3a5f] text-white ring-2 ring-[#1e3a5f]/40 dark:bg-sky-500 dark:text-slate-950 dark:ring-sky-400/50'
                    : answered
                    ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {num}
                {isFlag && (
                  <span
                    className="anim-check-pop absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500 ring-1 ring-white dark:ring-slate-900"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Desktop Flag & Prev/Next Controls */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleFlag(activeQuestion)}
            className={`btn-tactile inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${
              isCurrentFlagged
                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-900/40 dark:border-amber-600 dark:text-amber-200'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Flag className="w-3.5 h-3.5" fill={isCurrentFlagged ? 'currentColor' : 'none'} />
            <span>Review</span>
          </button>

          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={activeQuestion <= 1}
            aria-label="Previous question"
            className="btn-tactile p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={activeQuestion >= 40}
            aria-label="Next question"
            className="btn-tactile p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
