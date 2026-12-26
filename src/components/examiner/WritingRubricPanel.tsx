import React from 'react';
import { WritingTaskScore } from '../../types/exam';
import { calculateTaskBand } from '../../services/evaluationService';

interface WritingRubricPanelProps {
  taskNumber: 1 | 2;
  score: WritingTaskScore;
  readOnly?: boolean;
  onChange?: (next: WritingTaskScore) => void;
}

const BAND_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

interface CriterionMeta {
  key: 'taskResponse' | 'coherence' | 'lexical' | 'grammar';
  label: string;
  helper: string;
}

const TASK1_CRITERIA: CriterionMeta[] = [
  {
    key: 'taskResponse',
    label: 'Task Achievement',
    helper: 'Addresses all bullet points with appropriate tone and clear purpose.',
  },
  {
    key: 'coherence',
    label: 'Coherence & Cohesion',
    helper: 'Logical organization, paragraphing, and natural linking devices.',
  },
  {
    key: 'lexical',
    label: 'Lexical Resource',
    helper: 'Range, precision, collocation, and spelling of vocabulary.',
  },
  {
    key: 'grammar',
    label: 'Grammatical Range & Accuracy',
    helper: 'Variety of sentence structures, tense control, and punctuation.',
  },
];

const TASK2_CRITERIA: CriterionMeta[] = [
  {
    key: 'taskResponse',
    label: 'Task Response',
    helper: 'Develops a clear position with relevant ideas and supporting examples.',
  },
  {
    key: 'coherence',
    label: 'Coherence & Cohesion',
    helper: 'Clear progression across paragraphs with accurate cohesive referencing.',
  },
  {
    key: 'lexical',
    label: 'Lexical Resource',
    helper: 'Flexible, precise word choice suitable for formal essay writing.',
  },
  {
    key: 'grammar',
    label: 'Grammatical Range & Accuracy',
    helper: 'Balanced mix of simple and complex forms with minimal error.',
  },
];

export const DEFAULT_EMPTY_TASK_SCORE: WritingTaskScore = {
  taskResponse: 0,
  coherence: 0,
  lexical: 0,
  grammar: 0,
  band: 0,
  feedback: '',
};

export const WritingRubricPanel: React.FC<WritingRubricPanelProps> = ({
  taskNumber,
  score,
  readOnly = false,
  onChange,
}) => {
  const criteria = taskNumber === 1 ? TASK1_CRITERIA : TASK2_CRITERIA;
  const computedBand = calculateTaskBand(score);
  const allCriteriaSelected =
    score.taskResponse > 0 &&
    score.coherence > 0 &&
    score.lexical > 0 &&
    score.grammar > 0;

  const updateCriterion = (key: CriterionMeta['key'], value: number) => {
    if (readOnly || !onChange) return;
    const nextCriteria = {
      taskResponse: key === 'taskResponse' ? value : score.taskResponse,
      coherence: key === 'coherence' ? value : score.coherence,
      lexical: key === 'lexical' ? value : score.lexical,
      grammar: key === 'grammar' ? value : score.grammar,
    };
    onChange({
      ...score,
      ...nextCriteria,
      band: calculateTaskBand(nextCriteria),
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Task {taskNumber} Rubric · {taskNumber === 1 ? 'Letter' : 'Essay'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {taskNumber === 1 ? '33% weight toward overall Writing band' : '67% weight toward overall Writing band'}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Task {taskNumber} Band</p>
          <p className="text-xl font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400">
            {allCriteriaSelected ? computedBand.toFixed(1) : '—'}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {criteria.map((c) => {
          const current = score[c.key];
          return (
            <div key={c.key} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {c.label}
                </span>
                <span className="text-xs font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                  {current > 0 ? `Band ${current}` : 'Not scored'}
                </span>
              </div>
              <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                {c.helper}
              </p>

              {readOnly ? (
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1e3a5f] dark:bg-sky-400 rounded-full"
                    style={{ width: `${(current / 9) * 100}%` }}
                  />
                </div>
              ) : (
                <div
                  className="grid grid-cols-9 gap-1"
                  role="radiogroup"
                  aria-label={`${c.label} band score`}
                >
                  {BAND_VALUES.map((band) => {
                    const active = current === band;
                    return (
                      <button
                        key={band}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateCriterion(c.key, band)}
                        className={`h-8 rounded-md text-xs font-mono font-semibold tabular-nums border transition-colors ${
                          active
                            ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#1e3a5f] dark:hover:border-sky-400'
                        }`}
                      >
                        {band}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
        <label
          htmlFor={`feedback-task-${taskNumber}`}
          className="text-xs font-semibold text-slate-800 dark:text-slate-200 block"
        >
          Examiner feedback for Task {taskNumber}
        </label>
        {readOnly ? (
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
            {score.feedback.trim() || 'No written comments provided for this task.'}
          </p>
        ) : (
          <textarea
            id={`feedback-task-${taskNumber}`}
            rows={4}
            maxLength={4000}
            value={score.feedback}
            onChange={(e) => onChange?.({ ...score, feedback: e.target.value })}
            placeholder={`Summarize strengths and next steps for Task ${taskNumber}...`}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
          />
        )}
      </div>
    </div>
  );
};
