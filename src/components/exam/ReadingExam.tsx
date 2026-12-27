import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { AnswerMap, FontScale, HighlightRange, SaveVocabularyPayload, TestId } from '../../types/exam';
import { StructuredPart } from '../../types/structuredExam';
import { getTestInfo } from '../../data/testCatalog';
import {
  getReadingSectionsFromPackage,
  loadStaticReadingPackage,
  READING_PACKAGE_EVENT,
} from '../../services/readingPackageService';
import { StructuredReadingExam } from './StructuredExamRenderer';

interface ReadingExamProps {
  testId: TestId;
  activeSection: number;
  activeQuestion: number;
  answers: AnswerMap;
  flagged: Record<number, boolean>;
  notes: string;
  highlights: HighlightRange[];
  fontScale: FontScale;
  onFocusQuestion: (num: number) => void;
  onAnswerChange: (num: number, value: string) => void;
  onToggleFlag: (num: number) => void;
  onNotesChange: (val: string) => void;
  onAddHighlight: (h: HighlightRange) => void;
  onRemoveHighlight: (id: string) => void;
  onClearPassageHighlights: (passageId: string) => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
  canSkipToWriting?: boolean;
  onSkipToWriting?: () => void;
}

export const ReadingExam: React.FC<ReadingExamProps> = ({
  testId,
  activeSection,
  activeQuestion,
  answers,
  flagged,
  notes,
  highlights,
  fontScale,
  onFocusQuestion,
  onAnswerChange,
  onToggleFlag,
  onNotesChange,
  onAddHighlight,
  onRemoveHighlight,
  onClearPassageHighlights,
  onSaveWord,
  canSkipToWriting = false,
  onSkipToWriting,
}) => {
  const [sections, setSections] = useState<StructuredPart[]>(() =>
    getReadingSectionsFromPackage(testId)
  );
  const [checkingStatic, setCheckingStatic] = useState(
    () => getReadingSectionsFromPackage(testId).length === 0
  );

  const refreshSections = useCallback(() => {
    const loaded = getReadingSectionsFromPackage(testId);
    setSections(loaded);
    return loaded;
  }, [testId]);

  useEffect(() => {
    const existing = refreshSections();
    if (existing.length > 0) {
      setCheckingStatic(false);
      return;
    }
    let cancelled = false;
    setCheckingStatic(true);
    void loadStaticReadingPackage(testId).then((pkg) => {
      if (cancelled) return;
      setSections(pkg?.sections ?? getReadingSectionsFromPackage(testId));
      setCheckingStatic(false);
    });
    return () => {
      cancelled = true;
    };
  }, [testId, refreshSections]);

  useEffect(() => {
    const onPackageChange = (e: Event) => {
      const detail = (e as CustomEvent<{ testId?: TestId }>).detail;
      if (!detail?.testId || detail.testId === testId) {
        refreshSections();
        setCheckingStatic(false);
      }
    };
    window.addEventListener(READING_PACKAGE_EVENT, onPackageChange);
    return () => window.removeEventListener(READING_PACKAGE_EVENT, onPackageChange);
  }, [testId, refreshSections]);

  if (sections.length > 0) {
    return (
      <StructuredReadingExam
        testId={testId}
        sections={sections}
        activeSection={activeSection}
        activeQuestion={activeQuestion}
        answers={answers}
        flagged={flagged}
        notes={notes}
        highlights={highlights}
        fontScale={fontScale}
        onFocusQuestion={onFocusQuestion}
        onAnswerChange={onAnswerChange}
        onToggleFlag={onToggleFlag}
        onNotesChange={onNotesChange}
        onAddHighlight={onAddHighlight}
        onRemoveHighlight={onRemoveHighlight}
        onClearPassageHighlights={onClearPassageHighlights}
        onSaveWord={onSaveWord}
      />
    );
  }

  if (checkingStatic) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-md w-full space-y-3 animate-pulse">
          <div className="h-6 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mx-auto" />
          <div className="h-4 w-full bg-slate-100 dark:bg-slate-800/70 rounded" />
          <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-800/70 rounded mx-auto" />
        </div>
      </div>
    );
  }

  const testInfo = getTestInfo(testId);

  return (
    <div className="flex-1 overflow-y-auto bg-[#f6f7f9] dark:bg-slate-950 p-4 sm:p-8 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1e3a5f]/10 dark:bg-sky-500/15 text-[#1e3a5f] dark:text-sky-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Reading JSON Not Found for {testInfo.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Add your structured Reading JSON file at{' '}
              <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                public/assets/reading/{testId}.json
              </code>{' '}
              and reload the app to launch this Reading test.
            </p>
          </div>
        </div>

        {canSkipToWriting && onSkipToWriting && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Continue your Full Exam without Reading?
            </span>
            <button
              type="button"
              onClick={onSkipToWriting}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Skip to Writing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
