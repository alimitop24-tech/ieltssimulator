import React from 'react';
import { EvaluationRecord } from '../../types/exam';
import { getTestInfo } from '../../data/testCatalog';
import { getBandDescriptor } from '../../utils/scoring';
import { WritingRubricPanel } from './WritingRubricPanel';

interface EvaluationReportCardProps {
  evaluation: EvaluationRecord;
  compact?: boolean;
}

export const EvaluationReportCard: React.FC<EvaluationReportCardProps> = ({
  evaluation,
  compact = false,
}) => {
  const testTitle = getTestInfo(evaluation.testId).title;
  const isScored = evaluation.status === 'scored' && typeof evaluation.overallBand === 'number';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Examiner Writing Evaluation · {testTitle}
            {evaluation.assignedExaminerName ? ` · Graded by ${evaluation.assignedExaminerName}` : ''}
          </p>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {isScored
              ? getBandDescriptor(evaluation.overallBand!)
              : evaluation.status === 'claimed'
              ? 'Under Examiner Review'
              : 'Submitted to Examiner Queue'}
          </h3>
          {evaluation.scoredAtIso && (
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Published{' '}
              {new Date(evaluation.scoredAtIso).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          )}
        </div>

        {isScored && (
          <div className="flex items-end gap-6 shrink-0">
            {evaluation.task1Score && (
              <div className="text-right">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Task 1</p>
                <p className="text-xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {evaluation.task1Score.band.toFixed(1)}
                </p>
              </div>
            )}
            {evaluation.task2Score && (
              <div className="text-right">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Task 2</p>
                <p className="text-xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {evaluation.task2Score.band.toFixed(1)}
                </p>
              </div>
            )}
            <div className="pl-5 border-l border-slate-200 dark:border-slate-700 text-right">
              <p className="text-[11px] font-medium text-[#1e3a5f] dark:text-sky-400">
                Writing Band
              </p>
              <p className="text-3xl font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400">
                {evaluation.overallBand!.toFixed(1)}
              </p>
            </div>
          </div>
        )}
      </div>

      {isScored && evaluation.overallComment && evaluation.overallComment.trim() && (
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Overall Examiner Summary
          </h4>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
            {evaluation.overallComment}
          </p>
        </div>
      )}

      {isScored && !compact && evaluation.task1Score && evaluation.task2Score && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          <WritingRubricPanel taskNumber={1} score={evaluation.task1Score} readOnly />
          <WritingRubricPanel taskNumber={2} score={evaluation.task2Score} readOnly />
        </div>
      )}
    </div>
  );
};
