import React from 'react';
import { CheckCircle2, XCircle, MinusCircle, Flag } from 'lucide-react';
import { GradedQuestionResult } from '../../types/exam';

export interface QuestionReviewBoxProps {
  num: number;
  reviewResults?: Record<number, GradedQuestionResult> | null;
}

export const QuestionReviewBox: React.FC<QuestionReviewBoxProps> = ({ num, reviewResults }) => {
  if (!reviewResults) return null;
  const res = reviewResults[num];
  if (!res) return null;

  return (
    <div
      className={`mt-2.5 p-3.5 rounded-lg border text-xs transition-colors ${
        res.isCorrect
          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-200'
          : res.isUnanswered
          ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-950 dark:text-rose-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
          <span className="font-semibold tracking-wide uppercase text-[10px] px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-800/80 border border-current/20">
            Question {num} Review
          </span>
          {res.isFlagged && (
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
              <Flag className="w-3 h-3" fill="currentColor" /> Flagged
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 font-semibold">
          {res.isCorrect ? (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Correct
            </span>
          ) : res.isUnanswered ? (
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <MinusCircle className="w-3.5 h-3.5" /> Unanswered
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
              <XCircle className="w-3.5 h-3.5" /> Incorrect
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 my-2 text-xs">
        <div>
          <span className="opacity-75 mr-1.5">Your answer:</span>
          <span
            className={`font-mono font-bold px-1.5 py-0.5 rounded ${
              res.isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
                : res.isUnanswered
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                : 'bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200 line-through'
            }`}
          >
            {res.isUnanswered ? '—' : res.userAnswer || '(blank)'}
          </span>
        </div>

        <div>
          <span className="opacity-75 mr-1.5">Correct answer key:</span>
          <span className="font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100/80 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-100">
            {res.meta.displayAnswer}
          </span>
        </div>
      </div>

      {res.meta.explanation && (
        <p className="mt-2 pt-2 border-t border-current/10 text-xs leading-relaxed opacity-90">
          <span className="font-semibold block mb-0.5">Explanation:</span>
          {res.meta.explanation}
        </p>
      )}
    </div>
  );
};
