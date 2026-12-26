import React, { useEffect, useRef, useState } from 'react';
import { Flag } from 'lucide-react';
import {
  HEADING_LIST,
  MUSEUM_NAMES,
  SECTION1_MUSEUM_QUESTIONS,
  SECTION1_TFNG_QUESTIONS,
  SECTION3_HEADING_QUESTIONS,
  SECTION3_MCQ,
} from '../../data/ielts15/test2Reading';
import {
  TEST1_GOLD_MATCH_QS,
  TEST1_MATERNITY_QS,
  TEST1_RICE_COOKERS,
  TEST1_RICE_QS,
  TEST1_SECTION3_MCQ,
  TEST1_TFNG,
} from '../../data/ielts15/test1Reading';
import { AnswerMap, FontScale, HighlightRange, SaveVocabularyPayload, TestId } from '../../types/exam';
import { IELTS14_CONTENT, isIelts14TestId } from '../../data/ielts14';
import { IELTS15_EXTRA_CONTENT, isIelts15ExtraTestId } from '../../data/ielts15';
import { IELTS16_CONTENT, isIelts16TestId } from '../../data/ielts16';
import { IELTS17_CONTENT, isIelts17TestId } from '../../data/ielts17';
import { PassagePane } from './PassagePane';
import { SelectionVocabBar } from '../vocabulary/SelectionVocabBar';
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
}

const TFNG_OPTIONS = ['TRUE', 'FALSE', 'NOT GIVEN'] as const;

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
}) => {
  const [splitPct, setSplitPct] = useState(52);
  const [mobilePane, setMobilePane] = useState<'passage' | 'questions'>('passage');
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const questionsScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (questionsScrollRef.current) {
      questionsScrollRef.current.scrollTop = 0;
    }
  }, [testId, activeSection]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.max(30, Math.min(70, pct)));
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging]);

  if (isIelts14TestId(testId) || isIelts16TestId(testId) || isIelts17TestId(testId) || isIelts15ExtraTestId(testId)) {
    const content = isIelts14TestId(testId)
      ? IELTS14_CONTENT[testId]
      : isIelts16TestId(testId)
      ? IELTS16_CONTENT[testId]
      : isIelts17TestId(testId)
      ? IELTS17_CONTENT[testId]
      : IELTS15_EXTRA_CONTENT[testId];
    return (
      <StructuredReadingExam
        testId={testId}
        sections={content.readingSections}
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

  const textSizeClass =
    fontScale === 'lg' ? 'text-base' : fontScale === 'sm' ? 'text-xs' : 'text-sm';

  const renderInlineInput = (num: number, placeholder = 'One word') => {
    const isFocused = activeQuestion === num;
    const isFlagged = Boolean(flagged[num]);
    return (
      <span className="inline-flex items-center gap-1 mx-1 align-baseline">
        <span
          className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1 text-[11px] font-mono font-semibold rounded tabular-nums ${
            isFocused
              ? 'bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950'
              : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
          }`}
        >
          {num}
        </span>
        <input
          type="text"
          id={`q-input-${num}`}
          value={answers[num] || ''}
          onFocus={() => onFocusQuestion(num)}
          onChange={(e) => onAnswerChange(num, e.target.value)}
          placeholder={placeholder}
          aria-label={`Question ${num} answer`}
          autoComplete="off"
          spellCheck={false}
          className={`w-32 sm:w-36 px-2 py-1 text-sm rounded border bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 transition-colors ${
            isFocused
              ? 'border-[#1e3a5f] ring-1 ring-[#1e3a5f]/30 dark:border-sky-400 dark:ring-sky-400/30'
              : isFlagged
              ? 'border-amber-400 dark:border-amber-500'
              : 'border-slate-300 dark:border-slate-600'
          }`}
        />
        <button
          type="button"
          onClick={() => onToggleFlag(num)}
          aria-label={isFlagged ? `Unflag question ${num}` : `Flag question ${num}`}
          className={`p-1 rounded transition-colors ${
            isFlagged
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-slate-300 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400'
          }`}
        >
          <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
        </button>
      </span>
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden">
      {/* Mobile pane toggle */}
      <div className="lg:hidden flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <button
          type="button"
          onClick={() => setMobilePane('passage')}
          className={`flex-1 min-h-[34px] py-1.5 text-xs font-semibold rounded-md transition-colors ${
            mobilePane === 'passage'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Passage
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('questions')}
          className={`flex-1 min-h-[34px] py-1.5 text-xs font-semibold rounded-md transition-colors ${
            mobilePane === 'questions'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Questions ({activeSection === 1 ? '1–14' : activeSection === 2 ? '15–27' : '28–40'})
        </button>
      </div>

      {/* Split Pane Container */}
      <div
        ref={containerRef}
        className={`flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden relative ${
          isDragging ? 'select-none' : ''
        }`}
      >
        {/* Left Pane: Full Typed Reading Passage with Highlighter + Notes */}
        <section
          className={`${
            mobilePane === 'passage' ? 'flex flex-1 lg:flex-none' : 'hidden'
          } lg:flex flex-col min-h-0 min-w-0 lg:h-full overflow-hidden bg-white dark:bg-slate-900 lg:border-r border-slate-200 dark:border-slate-800 lg:shrink-0`}
          aria-label="Reading passage"
          data-split
        >
          <style>{`@media (min-width: 1024px) { [data-split] { width: ${splitPct}%; } }`}</style>

          <PassagePane
            testId={testId}
            activeSection={activeSection}
            activeQuestion={activeQuestion}
            fontScale={fontScale}
            notes={notes}
            highlights={highlights}
            onNotesChange={onNotesChange}
            onAddHighlight={onAddHighlight}
            onRemoveHighlight={onRemoveHighlight}
            onClearPassageHighlights={onClearPassageHighlights}
            onSaveWord={onSaveWord}
          />
        </section>

        {/* Draggable Split Divider (desktop only) */}
        <div
          onMouseDown={() => setIsDragging(true)}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize passage and question panes"
          className={`hidden lg:flex w-1.5 cursor-col-resize items-center justify-center bg-slate-200/80 dark:bg-slate-800 hover:bg-[#1e3a5f]/30 dark:hover:bg-sky-500/40 transition-colors shrink-0 ${
            isDragging ? 'bg-[#1e3a5f]/50 dark:bg-sky-500/60' : ''
          }`}
        >
          <span className="w-0.5 h-8 rounded-full bg-slate-400 dark:bg-slate-600" />
        </div>

        {/* Right Pane: Interactive Reading Questions */}
        <section
          ref={questionsScrollRef}
          data-split-right
          className={`${
            mobilePane === 'questions' ? 'flex' : 'hidden'
          } lg:flex flex-col flex-1 min-h-0 min-w-0 lg:h-full overflow-y-auto overscroll-contain exam-scroll bg-[#f6f7f9] dark:bg-slate-950/80 px-3.5 sm:px-6 py-4 sm:py-5`}
          aria-label="Reading questions"
        >
          {testId === 'test1' ? (
            <>
              {/* TEST 1 · SECTION 1 */}
              {activeSection === 1 && (
                <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
                  {/* Q1-6 Consumer advice */}
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                          Section 1 · Questions 1–6
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusQuestion(1);
                            setMobilePane('passage');
                          }}
                          className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Read passage
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Read <strong>Consumer advice</strong>. Do the following statements agree with the information given in the text?
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                      {TEST1_TFNG.map((q) => {
                        const selected = (answers[q.number] || '').toUpperCase();
                        const isFlagged = Boolean(flagged[q.number]);
                        return (
                          <div
                            key={q.number}
                            id={`q-input-${q.number}`}
                            onClick={() => onFocusQuestion(q.number)}
                            className={`p-4 space-y-2.5 transition-colors ${
                              activeQuestion === q.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                                  {q.number}
                                </span>
                                <p className="text-slate-900 dark:text-slate-100 leading-snug">
                                  {q.prompt}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFlag(q.number);
                                }}
                                aria-label={`Flag question ${q.number}`}
                                className={`p-1 rounded shrink-0 ${
                                  isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-2 pl-8">
                              {TFNG_OPTIONS.map((opt) => {
                                const active = selected === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      onFocusQuestion(q.number);
                                      onAnswerChange(q.number, opt);
                                    }}
                                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                                      active
                                        ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q7-14 Rice cookers */}
                  <div className="space-y-4 pb-6">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                          Questions 7–14 · Rice cookers
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusQuestion(7);
                            setMobilePane('passage');
                          }}
                          className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Read passage
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        For which rice cooker (A–E) are the following statements true? <em>NB You may use any letter more than once.</em>
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-xs text-slate-700 dark:text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {TEST1_RICE_COOKERS.map((rc) => (
                        <div key={rc.key}>
                          <span className="font-mono font-bold text-slate-900 dark:text-slate-100 mr-1.5">
                            {rc.key}
                          </span>
                          {rc.name}
                        </div>
                      ))}
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                      {TEST1_RICE_QS.map((q) => {
                        const selected = (answers[q.number] || '').toUpperCase();
                        const isFlagged = Boolean(flagged[q.number]);
                        return (
                          <div
                            key={q.number}
                            id={`q-input-${q.number}`}
                            onClick={() => onFocusQuestion(q.number)}
                            className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                              activeQuestion === q.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                                {q.number}
                              </span>
                              <p className="text-slate-900 dark:text-slate-100 leading-snug">
                                {q.prompt}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 pl-8 sm:pl-0 shrink-0">
                              {['A', 'B', 'C', 'D', 'E'].map((letter) => (
                                <button
                                  key={letter}
                                  type="button"
                                  onClick={() => {
                                    onFocusQuestion(q.number);
                                    onAnswerChange(q.number, letter);
                                  }}
                                  className={`w-8 h-8 text-xs font-mono font-semibold rounded border transition-colors ${
                                    selected === letter
                                      ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  {letter}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFlag(q.number);
                                }}
                                aria-label={`Flag question ${q.number}`}
                                className={`p-1 rounded ${
                                  isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TEST 1 · SECTION 2 */}
              {activeSection === 2 && (
                <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
                  {/* Q15-22 Roofs */}
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                          Section 2 · Questions 15–22
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusQuestion(15);
                            setMobilePane('passage');
                          }}
                          className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Read passage
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Complete the notes below. Choose <strong>NO MORE THAN THREE WORDS AND/OR A NUMBER</strong> from the text.
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-5 text-slate-800 dark:text-slate-200">
                      <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
                        Safety when working on roofs
                      </h3>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">Investigations show that</h4>
                        <ul className="space-y-3 list-disc pl-5">
                          <li>over half of falls are from less than {renderInlineInput(15, 'Up to 3 words')}</li>
                          <li>most falls are from ladders and roofs</li>
                          <li>falls cost $24 million per year</li>
                          <li>the majority of falls occur on {renderInlineInput(16, 'Up to 3 words')}</li>
                        </ul>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">Hazard identification should be carried out</h4>
                        <ul className="space-y-2 list-disc pl-5">
                          <li>before the work starts</li>
                          <li>when conditions such as the weather or worker numbers change</li>
                        </ul>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">Controls</h4>
                        <ul className="space-y-3 list-disc pl-5">
                          <li>{renderInlineInput(17, 'Up to 3 words')} the hazard at the planning stage before the work begins if possible</li>
                          <li>prevent a fall by using edge protection, e.g. scaffolding or {renderInlineInput(18, 'Up to 3 words')}</li>
                          <li>reduce the likelihood of injury, e.g. by using {renderInlineInput(19, 'Up to 3 words')}</li>
                        </ul>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">Ladders</h4>
                        <ul className="space-y-3 list-disc pl-5">
                          <li>these should only be used for {renderInlineInput(20, 'Up to 3 words')} which does not take a long time</li>
                          <li>training should be provided in their {renderInlineInput(21, 'Up to 3 words')} and use</li>
                          <li>regular {renderInlineInput(22, 'Up to 3 words')} of ladders is required</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Q23-27 Maternity Allowance */}
                  <div className="space-y-4 pb-6">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                          Questions 23–27 · Maternity Allowance
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusQuestion(23);
                            setMobilePane('passage');
                          }}
                          className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Read passage
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Complete the sentences below. Choose <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the text.
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                      {TEST1_MATERNITY_QS.map((q) => (
                        <div key={q.number} className="p-4 leading-relaxed text-slate-800 dark:text-slate-200">
                          {q.number === 23 && (
                            <>The maximum amount of money a woman can get each week is £ {renderInlineInput(23, 'Amount')}.</>
                          )}
                          {q.number === 24 && (
                            <>Being {renderInlineInput(24, 'Up to 2 words')} for a time does not necessarily mean that a woman will not be eligible for Maternity Allowance.</>
                          )}
                          {q.number === 25 && (
                            <>In order to claim, a woman must send a {renderInlineInput(25, 'Up to 2 words')} or a Small Earnings Exemption Certificate as evidence of her income.</>
                          )}
                          {q.number === 26 && (
                            <>In order to claim, a woman may need to provide a {renderInlineInput(26, 'Up to 2 words')} as evidence of the due date.</>
                          )}
                          {q.number === 27 && (
                            <>Payment may be affected by differences in someone&apos;s {renderInlineInput(27, 'Up to 2 words')}, such as a return to work, and the local Jobcentre Plus must be informed.</>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TEST 1 · SECTION 3 */}
              {activeSection === 3 && (
                <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
                  {/* Q28-31 MCQ */}
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                          Section 3 · Questions 28–31
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            onFocusQuestion(28);
                            setMobilePane('passage');
                          }}
                          className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Read passage
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Choose the correct letter, A, B, C or D.
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                      {TEST1_SECTION3_MCQ.map((item) => {
                        const selected = (answers[item.number] || '').toUpperCase();
                        const isFlagged = Boolean(flagged[item.number]);
                        return (
                          <div
                            key={item.number}
                            id={`q-input-${item.number}`}
                            onClick={() => onFocusQuestion(item.number)}
                            className={`p-4 space-y-2.5 transition-colors ${
                              activeQuestion === item.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                                  {item.number}
                                </span>
                                <p className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                                  {item.question}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFlag(item.number);
                                }}
                                aria-label={`Flag question ${item.number}`}
                                className={`p-1 rounded shrink-0 ${
                                  isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                            <div className="space-y-1.5 pl-8">
                              {item.options.map((opt) => {
                                const active = selected === opt.key;
                                return (
                                  <label
                                    key={opt.key}
                                    className={`flex items-start gap-2.5 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                                      active
                                        ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`r-q-${item.number}`}
                                      checked={active}
                                      onChange={() => {
                                        onFocusQuestion(item.number);
                                        onAnswerChange(item.number, opt.key);
                                      }}
                                      className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                                    />
                                    <span className="font-mono font-semibold w-4 shrink-0">{opt.key}</span>
                                    <span>{opt.text}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q32-36 Which section A-G */}
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        Questions 32–36 · Matching Information
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Which section (A–G) contains the following information?
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                      {TEST1_GOLD_MATCH_QS.map((q) => {
                        const selected = (answers[q.number] || '').toUpperCase();
                        const isFlagged = Boolean(flagged[q.number]);
                        return (
                          <div
                            key={q.number}
                            id={`q-input-${q.number}`}
                            onClick={() => onFocusQuestion(q.number)}
                            className={`p-4 flex flex-col gap-3 transition-colors ${
                              activeQuestion === q.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                                  {q.number}
                                </span>
                                <p className="text-slate-900 dark:text-slate-100 leading-snug">
                                  {q.prompt}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFlag(q.number);
                                }}
                                aria-label={`Flag question ${q.number}`}
                                className={`p-1 rounded shrink-0 ${
                                  isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                                }`}
                              >
                                <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-1.5 pl-8">
                              {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((letter) => (
                                <button
                                  key={letter}
                                  type="button"
                                  onClick={() => {
                                    onFocusQuestion(q.number);
                                    onAnswerChange(q.number, letter);
                                  }}
                                  className={`w-8 h-8 text-xs font-mono font-semibold rounded border transition-colors ${
                                    selected === letter
                                      ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  {letter}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q37-40 Summary completion */}
                  <div className="space-y-4 pb-6">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        Questions 37–40 · Summary Completion
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Choose <strong>ONE WORD ONLY</strong> from the text for each answer.
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-4 leading-loose text-slate-800 dark:text-slate-200">
                      <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
                        Basic techniques for extracting gold
                      </h3>
                      <p>
                        The most basic method used by many miners began with digging some {renderInlineInput(37)} out of a river and hoping it might contain gold. Small amounts were put in a pan with water. The pan was spun round, causing the liquid and less heavy contents of the pan to come out. Gold dust, which weighed more, remained in the pan or, if the miners were very lucky, there might even be some {renderInlineInput(38)} too. It was, however, a very laborious method.
                      </p>
                      <p>
                        The rocker was also used. A miner would put some earth and rock into the higher end, together with some water. He would then shake the rocker. Larger stones stuck in the {renderInlineInput(39)}, while gold dropped to the bottom. Unfortunately, the rocker was not designed to catch what was called flour. However, a process was introduced involving {renderInlineInput(40)} to ensure no gold was washed out in the water.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* SECTION 1 */}
              {activeSection === 1 && (
                <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
              {/* Q1-6 Harvey's Storage */}
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Section 1 · Questions 1–6
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        onFocusQuestion(1);
                        setMobilePane('passage');
                      }}
                      className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Read passage
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Read <strong>Harvey&apos;s Storage</strong>. Do the following statements agree with the information given in the text?
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                  {SECTION1_TFNG_QUESTIONS.map((q) => {
                    const selected = (answers[q.number] || '').toUpperCase();
                    const isFlagged = Boolean(flagged[q.number]);
                    return (
                      <div
                        key={q.number}
                        id={`q-input-${q.number}`}
                        onClick={() => onFocusQuestion(q.number)}
                        className={`p-4 space-y-2.5 transition-colors ${
                          activeQuestion === q.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                              {q.number}
                            </span>
                            <p className="text-slate-900 dark:text-slate-100 leading-snug">
                              {q.prompt}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFlag(q.number);
                            }}
                            aria-label={`Flag question ${q.number}`}
                            className={`p-1 rounded shrink-0 ${
                              isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2 pl-8">
                          {TFNG_OPTIONS.map((opt) => {
                            const active = selected === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  onFocusQuestion(q.number);
                                  onAnswerChange(q.number, opt);
                                }}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                                  active
                                    ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Q7-14 Local museums */}
              <div className="space-y-4 pb-6">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Questions 7–14 · Local museums
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        onFocusQuestion(7);
                        setMobilePane('passage');
                      }}
                      className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Read passage
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    For which museum (A–E) are the following statements true? <em>NB You may use any letter more than once.</em>
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-xs text-slate-700 dark:text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {MUSEUM_NAMES.map((m) => (
                    <div key={m.key}>
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 mr-1.5">
                        {m.key}
                      </span>
                      {m.name}
                    </div>
                  ))}
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                  {SECTION1_MUSEUM_QUESTIONS.map((q) => {
                    const selected = (answers[q.number] || '').toUpperCase();
                    const isFlagged = Boolean(flagged[q.number]);
                    return (
                      <div
                        key={q.number}
                        id={`q-input-${q.number}`}
                        onClick={() => onFocusQuestion(q.number)}
                        className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                          activeQuestion === q.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                            {q.number}
                          </span>
                          <p className="text-slate-900 dark:text-slate-100 leading-snug">{q.prompt}</p>
                        </div>
                        <div className="flex items-center gap-1.5 pl-8 sm:pl-0 shrink-0">
                          {['A', 'B', 'C', 'D', 'E'].map((letter) => (
                            <button
                              key={letter}
                              type="button"
                              onClick={() => {
                                onFocusQuestion(q.number);
                                onAnswerChange(q.number, letter);
                              }}
                              className={`w-8 h-8 text-xs font-mono font-semibold rounded border transition-colors ${
                                selected === letter
                                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {letter}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFlag(q.number);
                            }}
                            aria-label={`Flag question ${q.number}`}
                            className={`p-1 rounded ${
                              isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2 */}
          {activeSection === 2 && (
            <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
              {/* Q15-20 Plumbers table */}
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Section 2 · Questions 15–20
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        onFocusQuestion(15);
                        setMobilePane('passage');
                      }}
                      className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Read passage
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Complete the table below using <strong>ONE WORD ONLY</strong> from <em>Workplace health and safety considerations for plumbers</em>.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[540px]">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <th className="py-2.5 px-3 border-r border-slate-200 dark:border-slate-700">Type of danger</th>
                        <th className="py-2.5 px-3 border-r border-slate-200 dark:border-slate-700">Examples</th>
                        <th className="py-2.5 px-3 border-r border-slate-200 dark:border-slate-700">Risks involved</th>
                        <th className="py-2.5 px-3">Necessary action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-800 dark:text-slate-200">
                      <tr>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top font-medium">
                          Biohazard
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top space-y-1">
                          <div>{renderInlineInput(15)},</div>
                          <div>mould, bacteria, algae</div>
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          can lead to disease and death
                        </td>
                        <td className="py-3 px-3 align-top">
                          use protective clothing and equipment
                        </td>
                      </tr>
                      <tr>
                        <td
                          rowSpan={3}
                          className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top font-medium"
                        >
                          Confined spaces
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          contaminants e.g. gases, vapours and dusts
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          injury from fire or explosion
                        </td>
                        <td className="py-3 px-3 align-top">follow Safe Work code of practice</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          high concentrations of harmful airborne contaminants e.g. carbon monoxide
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          {renderInlineInput(16)}
                        </td>
                        <td className="py-3 px-3 align-top">follow Safe Work code of practice</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          water
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          {renderInlineInput(17)}
                        </td>
                        <td className="py-3 px-3 align-top">cut off water sources</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top font-medium">
                          Electricity
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          metal pipes which are conductive
                        </td>
                        <td className="py-3 px-3 border-r border-slate-200 dark:border-slate-700 align-top">
                          death from electrocution
                        </td>
                        <td className="py-3 px-3 align-top space-y-2.5">
                          <div>– use insulated {renderInlineInput(18)} and appropriate equipment</div>
                          <div>– ensure equipment has {renderInlineInput(19)} on to show it is safe</div>
                          <div>– make sure electricity has been {renderInlineInput(20)}</div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Q21-27 Flexible working */}
              <div className="space-y-4 pb-6">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Questions 21–27 · Flexible working
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        onFocusQuestion(21);
                        setMobilePane('passage');
                      }}
                      className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Read passage
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Complete the notes below. Choose <strong>ONE WORD ONLY</strong> from the text.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-5 text-slate-800 dark:text-slate-200">
                  <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
                    Flexible working
                  </h3>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                      How to organise flexible working
                    </h4>
                    <ul className="space-y-3 list-disc pl-5">
                      <li>trust your employees</li>
                      <li>provide them with clear {renderInlineInput(21)}</li>
                      <li>base measurements of performance on their output</li>
                      <li>initially, have a {renderInlineInput(22)} of progress each day</li>
                      <li>
                        make sure a {renderInlineInput(23)} is accessible to give details of colleague locations
                      </li>
                      <li>
                        use a program such as iMeet to encourage different types of {renderInlineInput(24)} between workers
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                      Benefits of flexibility
                    </h4>
                    <ul className="space-y-3 list-disc pl-5">
                      <li>greater productivity</li>
                      <li>less {renderInlineInput(25)} from colleagues</li>
                      <li>increase in {renderInlineInput(26)}</li>
                      <li>more motivated staff</li>
                      <li>
                        greater success for the company with staff recruitment and {renderInlineInput(27)}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3 */}
          {activeSection === 3 && (
            <div className={`space-y-8 max-w-2xl ${textSizeClass}`}>
              {/* Q28-33 Headings */}
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Section 3 · Questions 28–33
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        onFocusQuestion(28);
                        setMobilePane('passage');
                      }}
                      className="lg:hidden text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Read passage
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Choose the correct heading (i–vii) for each section, A–F, of <em>Preventing the theft of turtle eggs</em>.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
                    List of Headings
                  </h3>
                  {HEADING_LIST.map((h) => (
                    <div key={h.key} className="flex items-baseline gap-2.5 text-sm">
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 w-6 shrink-0">
                        {h.key}
                      </span>
                      <span>{h.text}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                  {SECTION3_HEADING_QUESTIONS.map((q) => {
                    const isFocused = activeQuestion === q.number;
                    const isFlagged = Boolean(flagged[q.number]);
                    return (
                      <div
                        key={q.number}
                        id={`q-input-${q.number}`}
                        onClick={() => onFocusQuestion(q.number)}
                        className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 transition-colors ${
                          isFocused ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0">
                            {q.number}
                          </span>
                          <span className="font-medium text-slate-900 dark:text-slate-100">{q.prompt}</span>
                        </div>
                        <div className="flex items-center gap-2 pl-8 sm:pl-0 w-full sm:w-auto shrink-0">
                          <select
                            value={(answers[q.number] || '').toLowerCase()}
                            onFocus={() => onFocusQuestion(q.number)}
                            onChange={(e) => {
                              onFocusQuestion(q.number);
                              onAnswerChange(q.number, e.target.value);
                            }}
                            aria-label={`Heading for ${q.prompt}`}
                            className="flex-1 min-w-0 w-full sm:w-auto sm:max-w-[220px] min-h-[40px] sm:min-h-0 px-2.5 py-1.5 text-sm font-mono font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="">Select heading...</option>
                            {HEADING_LIST.map((h) => (
                              <option key={h.key} value={h.key}>
                                {h.key} — {h.text}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFlag(q.number);
                            }}
                            aria-label={`Flag question ${q.number}`}
                            className={`p-1 rounded shrink-0 ${
                              isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Q34-37 MCQ */}
              <div className="space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Questions 34–37 · Multiple Choice
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Choose the correct letter, A, B, C or D.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
                  {SECTION3_MCQ.map((item) => {
                    const selected = (answers[item.number] || '').toUpperCase();
                    const isFlagged = Boolean(flagged[item.number]);
                    return (
                      <div
                        key={item.number}
                        id={`q-input-${item.number}`}
                        onClick={() => onFocusQuestion(item.number)}
                        className={`p-4 space-y-2.5 transition-colors ${
                          activeQuestion === item.number ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <p className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                              {item.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFlag(item.number);
                            }}
                            aria-label={`Flag question ${item.number}`}
                            className={`p-1 rounded shrink-0 ${
                              isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                            }`}
                          >
                            <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                        <div className="space-y-1.5 pl-8">
                          {item.options.map((opt) => {
                            const active = selected === opt.key;
                            return (
                              <label
                                key={opt.key}
                                className={`flex items-start gap-2.5 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                                  active
                                    ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`r-q-${item.number}`}
                                  checked={active}
                                  onChange={() => {
                                    onFocusQuestion(item.number);
                                    onAnswerChange(item.number, opt.key);
                                  }}
                                  className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                                />
                                <span className="font-mono font-semibold w-4 shrink-0">{opt.key}</span>
                                <span>{opt.text}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Q38-40 Summary completion */}
              <div className="space-y-4 pb-6">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Questions 38–40 · Summary Completion
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Choose <strong>ONE WORD ONLY</strong> from the text for each answer.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-3 leading-loose text-slate-800 dark:text-slate-200">
                  <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
                    Making convincing sea turtle eggs
                  </h3>
                  <p>
                    One difficulty in creating a fake sea turtle egg is to get the appropriate texture for the shell.
                    Unlike a bird&apos;s egg, a turtle&apos;s egg has a shell which is {renderInlineInput(38)}.
                    Lauren Wilde has studied eggs from Californian turtles that live on {renderInlineInput(39)} to create a realistic reproduction of the shell.
                    A GPS device will then be placed inside a {renderInlineInput(40)} in the fake shell.
                    Finally, silicone will be applied to the shell to make it waterproof.
                  </p>
                </div>
              </div>
            </div>
          )}
            </>
          )}
          <SelectionVocabBar
            containerRef={questionsScrollRef}
            testId={testId}
            sourceLabel={`Reading Section ${activeSection}`}
            onSaveWord={onSaveWord}
          />
        </section>
      </div>
    </div>
  );
};
