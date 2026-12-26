import React, { useRef } from 'react';
import { Flag } from 'lucide-react';
import {
  PART2_MAP_ITEMS,
  PART2_MCQ,
  PART3_NOVELS,
  PART3_TOPICS,
  PART3_TWO_GROUPS,
} from '../../data/ielts15/test2Listening';
import {
  TEST1_BIRTH_ORDER_ITEMS,
  TEST1_PART2_MCQ,
  TEST1_PART3_MCQ,
  TEST1_PART3_TWO,
  TEST1_PERSONALITY_TRAITS,
} from '../../data/ielts15/test1Listening';
import { AnswerMap, FontScale, SaveVocabularyPayload, TestId } from '../../types/exam';
import { IELTS14_CONTENT, isIelts14TestId } from '../../data/ielts14';
import { IELTS15_EXTRA_CONTENT, isIelts15ExtraTestId } from '../../data/ielts15';
import { IELTS16_CONTENT, isIelts16TestId } from '../../data/ielts16';
import { IELTS17_CONTENT, isIelts17TestId } from '../../data/ielts17';
import { LocalAudioPlayer } from './LocalAudioPlayer';
import { MinsterParkMap } from '../maps/MinsterParkMap';
import { SelectionVocabBar } from '../vocabulary/SelectionVocabBar';
import { StructuredListeningExam } from './StructuredExamRenderer';

interface ListeningExamProps {
  testId: TestId;
  activePart: number;
  activeQuestion: number;
  answers: AnswerMap;
  flagged: Record<number, boolean>;
  fontScale: FontScale;
  onPartChange: (part: number) => void;
  onFocusQuestion: (num: number) => void;
  onAnswerChange: (num: number, value: string) => void;
  onToggleFlag: (num: number) => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

const MAP_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

export const ListeningExam: React.FC<ListeningExamProps> = ({
  testId,
  activePart,
  activeQuestion,
  answers,
  flagged,
  fontScale,
  onPartChange,
  onFocusQuestion,
  onAnswerChange,
  onToggleFlag,
  onSaveWord,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  if (isIelts14TestId(testId) || isIelts16TestId(testId) || isIelts17TestId(testId) || isIelts15ExtraTestId(testId)) {
    const content = isIelts14TestId(testId)
      ? IELTS14_CONTENT[testId]
      : isIelts16TestId(testId)
      ? IELTS16_CONTENT[testId]
      : isIelts17TestId(testId)
      ? IELTS17_CONTENT[testId]
      : IELTS15_EXTRA_CONTENT[testId];
    return (
      <StructuredListeningExam
        testId={testId}
        testLabel={content.writing.bookLabel}
        parts={content.listeningParts}
        activePart={activePart}
        activeQuestion={activeQuestion}
        answers={answers}
        flagged={flagged}
        fontScale={fontScale}
        onPartChange={onPartChange}
        onFocusQuestion={onFocusQuestion}
        onAnswerChange={onAnswerChange}
        onToggleFlag={onToggleFlag}
        onSaveWord={onSaveWord}
      />
    );
  }

  const textSizeClass =
    fontScale === 'lg' ? 'text-base' : fontScale === 'sm' ? 'text-xs' : 'text-sm';

  const handleToggleTwoChoice = (numbers: [number, number], letter: string) => {
    const [q1, q2] = numbers;
    const current = [answers[q1] || '', answers[q2] || ''].filter(Boolean);
    if (current.includes(letter)) {
      const next = current.filter((c) => c !== letter);
      onAnswerChange(q1, next[0] || '');
      onAnswerChange(q2, next[1] || '');
    } else if (current.length < 2) {
      const next = [...current, letter];
      onAnswerChange(q1, next[0] || '');
      onAnswerChange(q2, next[1] || '');
    } else {
      // Replace the second choice so user can smoothly swap
      onAnswerChange(q1, current[0]);
      onAnswerChange(q2, letter);
    }
    onFocusQuestion(q1);
  };

  const renderInlineInput = (num: number, placeholder = 'Answer') => {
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
          className={`w-36 sm:w-44 px-2.5 py-1 text-sm rounded border transition-colors bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 ${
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
          aria-label={isFlagged ? `Unflag question ${num}` : `Flag question ${num} for review`}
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

  const testLabel = testId === 'test1' ? 'IELTS 15 · Test 1' : 'IELTS 15 · Test 2';

  const renderTest1 = () => (
    <>
      {activePart === 1 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 1 · Questions 1–10
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete the notes below. Write{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                ONE WORD AND/OR A NUMBER
              </strong>{' '}
              for each answer.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-7 space-y-6 text-slate-800 dark:text-slate-200 leading-relaxed">
            <h3 className="text-lg font-semibold text-center text-slate-900 dark:text-slate-100">
              Bankside Recruitment Agency
            </h3>
            <ul className="space-y-3 list-disc pl-5">
              <li>Address of agency: 497 Eastside, Docklands</li>
              <li>Name of agent: Becky {renderInlineInput(1)}</li>
              <li>Phone number: 07866 510333</li>
              <li>Best to call her in the {renderInlineInput(2)}</li>
            </ul>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">Typical jobs</h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>Clerical and admin roles, mainly in the finance industry</li>
                <li>Must have good {renderInlineInput(3)} skills</li>
                <li>Jobs are usually for at least one {renderInlineInput(4)}</li>
                <li>Pay is usually £ {renderInlineInput(5, 'Number')} per hour</li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Registration process
              </h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>Wear a {renderInlineInput(6)} to the interview</li>
                <li>Must bring your {renderInlineInput(7)} to the interview</li>
                <li>They will ask questions about each applicant&apos;s {renderInlineInput(8)}</li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Advantages of using an agency
              </h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>The {renderInlineInput(9)} you receive at interview will benefit you</li>
                <li>Will get access to vacancies which are not advertised</li>
                <li>Less {renderInlineInput(10)} is involved in applying for jobs</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activePart === 2 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 2 · Questions 11–20
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Matthews Island Holidays — answer Questions 11–14 (A, B or C), then complete the timetable for Questions 15–20.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
            {TEST1_PART2_MCQ.map((item) => {
              const selected = answers[item.number]?.toUpperCase() || '';
              const isFlagged = Boolean(flagged[item.number]);
              return (
                <div
                  key={item.number}
                  id={`q-input-${item.number}`}
                  onClick={() => onFocusQuestion(item.number)}
                  className={`p-4 sm:p-5 transition-colors ${
                    activeQuestion === item.number ? 'bg-slate-50/80 dark:bg-slate-800/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                        {item.number}
                      </span>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {item.question}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFlag(item.number);
                      }}
                      aria-label={isFlagged ? `Unflag question ${item.number}` : `Flag question ${item.number}`}
                      className={`p-1 rounded shrink-0 ${
                        isFlagged
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                      }`}
                    >
                      <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="space-y-2 pl-8">
                    {item.options.map((opt) => {
                      const active = selected === opt.key;
                      return (
                        <label
                          key={opt.key}
                          className={`flex items-center gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${item.number}`}
                            checked={active}
                            onChange={() => {
                              onFocusQuestion(item.number);
                              onAnswerChange(item.number, opt.key);
                            }}
                            className="accent-[#1e3a5f] dark:accent-sky-400"
                          />
                          <span className="font-semibold font-mono w-4">{opt.key}</span>
                          <span>{opt.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 text-center">
                Timetable for Isle of Man holiday
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-0.5">
                Write ONE WORD AND/OR A NUMBER for each answer.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-800/30">
                    <th className="py-2.5 px-4 border-r border-slate-200 dark:border-slate-700 w-24">Day</th>
                    <th className="py-2.5 px-4 border-r border-slate-200 dark:border-slate-700 w-56">Activity</th>
                    <th className="py-2.5 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-800 dark:text-slate-200">
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 1</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">Arrive</td>
                    <td className="py-3 px-4 align-top space-y-2">
                      <div>Introduction by manager</div>
                      <div>Hotel dining room has view of the {renderInlineInput(15)}</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 2</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">Tynwald Exhibition and Peel</td>
                    <td className="py-3 px-4 align-top">
                      Tynwald may have been founded in {renderInlineInput(16, 'Year')} not 979.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 3</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">Trip to Snaefell</td>
                    <td className="py-3 px-4 align-top">
                      Travel along promenade in a tram; train to Laxey; train to the {renderInlineInput(17)} of Snaefell
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 4</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">Free day</td>
                    <td className="py-3 px-4 align-top">
                      Company provides a {renderInlineInput(18)} for local transport and heritage sites.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 5</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">
                      Take the {renderInlineInput(19)} railway train from Douglas to Port Erin
                    </td>
                    <td className="py-3 px-4 align-top">
                      Free time, then coach to Castletown — former {renderInlineInput(20)} has old castle.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top font-medium">Day 6</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">Leave</td>
                    <td className="py-3 px-4 align-top">Leave the island by ferry or plane</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activePart === 3 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 3 · Questions 21–30
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Birth order and personality — match traits A–H for Q21–26, answer Q27–28, then choose TWO letters for Q29–30.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Personality Traits
              </h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                {TEST1_PERSONALITY_TRAITS.map((trait) => (
                  <li key={trait.key} className="flex items-center gap-3">
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 w-5">
                      {trait.key}
                    </span>
                    <span>{trait.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Questions 21–26 · Position in family
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Write the correct letter, A–H, next to each position.
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {TEST1_BIRTH_ORDER_ITEMS.map((item) => {
                  const isFocused = activeQuestion === item.number;
                  const isFlagged = Boolean(flagged[item.number]);
                  return (
                    <div
                      key={item.number}
                      id={`q-input-${item.number}`}
                      onClick={() => onFocusQuestion(item.number)}
                      className={`py-3 px-2 -mx-2 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer transition-colors ${
                        isFocused
                          ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded tabular-nums shrink-0 ${
                            isFocused
                              ? 'bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="text-slate-900 dark:text-slate-100 leading-snug">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pl-8 sm:pl-0 w-full sm:w-auto shrink-0">
                        <select
                          value={(answers[item.number] || '').toUpperCase()}
                          onFocus={() => onFocusQuestion(item.number)}
                          onChange={(e) => {
                            onFocusQuestion(item.number);
                            onAnswerChange(item.number, e.target.value);
                          }}
                          aria-label={`Question ${item.number}: ${item.label}`}
                          className="flex-1 min-w-0 w-full sm:w-auto min-h-[40px] sm:min-h-0 px-2.5 py-1.5 text-sm font-medium rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="">Select...</option>
                          {TEST1_PERSONALITY_TRAITS.map((t) => (
                            <option key={t.key} value={t.key}>
                              {t.key} — {t.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFlag(item.number);
                          }}
                          aria-label={`Flag question ${item.number}`}
                          className={`p-1 rounded shrink-0 ${
                            isFlagged
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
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

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
            {TEST1_PART3_MCQ.map((item) => {
              const selected = (answers[item.number] || '').toUpperCase();
              const isFlagged = Boolean(flagged[item.number]);
              return (
                <div
                  key={item.number}
                  id={`q-input-${item.number}`}
                  onClick={() => onFocusQuestion(item.number)}
                  className={`p-4 sm:p-5 transition-colors ${
                    activeQuestion === item.number ? 'bg-slate-50/80 dark:bg-slate-800/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                        {item.number}
                      </span>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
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
                        isFlagged
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                      }`}
                    >
                      <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="space-y-2 pl-8">
                    {item.options.map((opt) => {
                      const active = selected === opt.key;
                      return (
                        <label
                          key={opt.key}
                          className={`flex items-start gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${item.number}`}
                            checked={active}
                            onChange={() => {
                              onFocusQuestion(item.number);
                              onAnswerChange(item.number, opt.key);
                            }}
                            className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                          />
                          <span className="font-semibold font-mono w-4 shrink-0">{opt.key}</span>
                          <span>{opt.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {(() => {
            const [q1, q2] = TEST1_PART3_TWO.numbers;
            const selected = [answers[q1] || '', answers[q2] || '']
              .map((x) => x.toUpperCase())
              .filter(Boolean);
            const isFlagged = Boolean(flagged[q1] || flagged[q2]);
            return (
              <div
                id={`q-input-${q1}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#1e3a5f] dark:text-sky-400">
                      Questions {q1} and {q2} · Choose TWO ({selected.length}/2 selected)
                    </span>
                    <p className="font-medium text-slate-900 dark:text-slate-100 mt-1">
                      {TEST1_PART3_TWO.prompt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFlag(q1)}
                    aria-label={`Flag questions ${q1} and ${q2}`}
                    className={`p-1 rounded shrink-0 ${
                      isFlagged
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                    }`}
                  >
                    <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="space-y-2">
                  {TEST1_PART3_TWO.options.map((opt) => {
                    const active = selected.includes(opt.key);
                    return (
                      <label
                        key={opt.key}
                        className={`flex items-start gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => handleToggleTwoChoice(TEST1_PART3_TWO.numbers, opt.key)}
                          className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                        />
                        <span className="font-semibold font-mono w-4 shrink-0">{opt.key}</span>
                        <span>{opt.text}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {activePart === 4 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 4 · Questions 31–40
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete the notes below. Write{' '}
              <strong className="text-slate-900 dark:text-slate-100">ONE WORD ONLY</strong> for each answer.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-7 space-y-6 text-slate-800 dark:text-slate-200 leading-relaxed">
            <h3 className="text-lg font-semibold text-center text-slate-900 dark:text-slate-100">
              The Eucalyptus Tree in Australia
            </h3>

            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">Importance</h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>it provides {renderInlineInput(31)} and food for a wide range of species</li>
                <li>its leaves provide {renderInlineInput(32)} which is used to make a disinfectant</li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Reasons for present decline in number
              </h4>
              <div className="space-y-2">
                <p className="font-medium">A) Diseases</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>
                    <strong>&apos;Mundulla Yellows&apos;:</strong> Cause — lime used for making{' '}
                    {renderInlineInput(33)} was absorbed; trees were unable to take in necessary iron through their roots
                  </li>
                  <li>
                    <strong>&apos;Bell-miner Associated Die-back&apos;:</strong> Cause —{' '}
                    {renderInlineInput(34)} feed on eucalyptus leaves; they secrete a substance containing sugar; bell-miner birds are attracted and keep away other species
                  </li>
                </ul>
              </div>
              <div className="space-y-2 pt-3">
                <p className="font-medium">B) Bushfires — William Jackson&apos;s theory:</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>
                    high-frequency bushfires have impact on vegetation, resulting in the growth of{' '}
                    {renderInlineInput(35)}
                  </li>
                  <li>
                    mid-frequency bushfires result in the growth of eucalyptus forests, because they:
                    <ul className="space-y-2.5 mt-2 pl-5 list-none">
                      <li>– make more {renderInlineInput(36)} available to the trees</li>
                      <li>– maintain the quality of the {renderInlineInput(37)}</li>
                    </ul>
                  </li>
                  <li>
                    low-frequency bushfires result in the growth of {renderInlineInput(38)} &apos;rainforest&apos;, which is:
                    <ul className="space-y-2.5 mt-2 pl-5 list-none">
                      <li>– a {renderInlineInput(39)} ecosystem</li>
                      <li>– an ideal environment for the {renderInlineInput(40)} of the bell-miner</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div ref={contentRef} className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      <LocalAudioPlayer activePart={activePart} testLabel={testLabel} onPartChange={onPartChange} />
      {onSaveWord && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Tip: Select any word or phrase in the questions below to save it to your Vocabulary Builder.
        </p>
      )}

      {testId === 'test1' ? (
        renderTest1()
      ) : (
        <>
          {/* PART 1 */}
      {activePart === 1 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 1 · Questions 1–10
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete the table and notes below. Write <strong className="text-slate-900 dark:text-slate-100">ONE WORD ONLY</strong> for each answer.
            </p>
          </div>

          {/* Table Q1-4 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 text-center">
                Festival information
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-800/30">
                    <th className="py-2.5 px-4 border-r border-slate-200 dark:border-slate-700 w-36">Date</th>
                    <th className="py-2.5 px-4 border-r border-slate-200 dark:border-slate-700 w-56">Type of event</th>
                    <th className="py-2.5 px-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-800 dark:text-slate-200">
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">17th</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">a concert</td>
                    <td className="py-3 px-4 align-top">performers from Canada</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">18th</td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">a ballet</td>
                    <td className="py-3 px-4 align-top">
                      company called {renderInlineInput(1)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">
                      19th–20th (afternoon)
                    </td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">a play</td>
                    <td className="py-3 px-4 align-top space-y-2">
                      <div>
                        type of play: a comedy called <em>Jemima</em>
                      </div>
                      <div>has had a good {renderInlineInput(2)}</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">
                      20th (evening)
                    </td>
                    <td className="py-3 px-4 border-r border-slate-200 dark:border-slate-700 align-top">
                      a {renderInlineInput(3)} show
                    </td>
                    <td className="py-3 px-4 align-top">
                      show is called {renderInlineInput(4)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Notes Q5-10 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-6 space-y-5 text-slate-800 dark:text-slate-200">
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Workshops
              </h3>
              <ul className="space-y-3 list-disc pl-5">
                <li>Making {renderInlineInput(5)} food</li>
                <li>(children only) Making {renderInlineInput(6)}</li>
                <li>(adults only) Making toys from {renderInlineInput(7)} using various tools</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Outdoor activities
              </h3>
              <ul className="space-y-3 list-disc pl-5">
                <li>Swimming in the {renderInlineInput(8)}</li>
                <li>Walking in the woods, led by an expert on {renderInlineInput(9)}</li>
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              See the festival organiser&apos;s {renderInlineInput(10)} for more information
            </div>
          </div>
        </div>
      )}

      {/* PART 2 */}
      {activePart === 2 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 2 · Questions 11–20
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Minster Park — answer Questions 11–14 by choosing A, B or C, then label the map for Questions 15–20.
            </p>
          </div>

          {/* Q11-14 MCQ */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
            {PART2_MCQ.map((item) => {
              const selected = answers[item.number]?.toUpperCase() || '';
              const isFlagged = Boolean(flagged[item.number]);
              return (
                <div
                  key={item.number}
                  id={`q-input-${item.number}`}
                  onClick={() => onFocusQuestion(item.number)}
                  className={`p-4 sm:p-5 transition-colors ${
                    activeQuestion === item.number ? 'bg-slate-50/80 dark:bg-slate-800/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                        {item.number}
                      </span>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {item.question}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFlag(item.number);
                      }}
                      aria-label={isFlagged ? `Unflag question ${item.number}` : `Flag question ${item.number}`}
                      className={`p-1 rounded shrink-0 ${
                        isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                      }`}
                    >
                      <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="space-y-2 pl-8">
                    {item.options.map((opt) => {
                      const active = selected === opt.key;
                      return (
                        <label
                          key={opt.key}
                          className={`flex items-center gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${item.number}`}
                            checked={active}
                            onChange={() => {
                              onFocusQuestion(item.number);
                              onAnswerChange(item.number, opt.key);
                            }}
                            className="accent-[#1e3a5f] dark:accent-sky-400"
                          />
                          <span className="font-semibold font-mono w-4">{opt.key}</span>
                          <span>{opt.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Q15-20 Interactive Map Labeling */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7">
              <MinsterParkMap
                selectedQuestion={activeQuestion >= 15 && activeQuestion <= 20 ? activeQuestion : null}
                assignedLetters={answers}
                onSelectMarker={(letter) => {
                  const targetQ = activeQuestion >= 15 && activeQuestion <= 20 ? activeQuestion : 15;
                  onAnswerChange(targetQ, letter);
                  // Advance cleanly to next map question if < 20
                  if (targetQ < 20) onFocusQuestion(targetQ + 1);
                }}
              />
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Questions 15–20 · Label the map
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Choose the correct letter, A–I, next to each feature.
                </p>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {PART2_MAP_ITEMS.map((item) => {
                  const isFocused = activeQuestion === item.number;
                  const isFlagged = Boolean(flagged[item.number]);
                  return (
                    <div
                      key={item.number}
                      id={`q-input-${item.number}`}
                      onClick={() => onFocusQuestion(item.number)}
                      className={`py-2.5 px-2 -mx-2 rounded-md flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                        isFocused ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded tabular-nums shrink-0 mt-0.5 ${
                            isFocused
                              ? 'bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200 leading-snug">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <select
                          value={(answers[item.number] || '').toUpperCase()}
                          onFocus={() => onFocusQuestion(item.number)}
                          onChange={(e) => {
                            onFocusQuestion(item.number);
                            onAnswerChange(item.number, e.target.value);
                          }}
                          aria-label={`Question ${item.number}: ${item.label}`}
                          className="w-16 min-h-[38px] sm:min-h-0 px-2 py-1 text-sm font-mono font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="">—</option>
                          {MAP_LETTERS.map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFlag(item.number);
                          }}
                          aria-label={`Flag question ${item.number}`}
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
        </div>
      )}

      {/* PART 3 */}
      {activePart === 3 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 3 · Questions 21–30
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Display on Charles Dickens — choose TWO letters for Questions 21–24, then match each novel to a topic (A–H) for Questions 25–30.
            </p>
          </div>

          {/* Q21-24 Choose TWO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PART3_TWO_GROUPS.map((group) => {
              const [q1, q2] = group.numbers;
              const selected = [answers[q1] || '', answers[q2] || '']
                .map((x) => x.toUpperCase())
                .filter(Boolean);
              const isFlagged = Boolean(flagged[q1] || flagged[q2]);

              return (
                <div
                  key={q1}
                  id={`q-input-${q1}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-semibold text-[#1e3a5f] dark:text-sky-400">
                        Questions {q1} and {q2} · Choose TWO ({selected.length}/2 selected)
                      </span>
                      <p className="font-medium text-slate-900 dark:text-slate-100 mt-1">
                        {group.prompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFlag(q1)}
                      aria-label={`Flag questions ${q1} and ${q2}`}
                      className={`p-1 rounded shrink-0 ${
                        isFlagged ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                      }`}
                    >
                      <Flag className="w-4 h-4" fill={isFlagged ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {group.options.map((opt) => {
                      const active = selected.includes(opt.key);
                      return (
                        <label
                          key={opt.key}
                          className={`flex items-start gap-3 px-3 py-2 rounded-md border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => handleToggleTwoChoice(group.numbers, opt.key)}
                            className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                          />
                          <span className="font-semibold font-mono w-4 shrink-0">{opt.key}</span>
                          <span>{opt.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Q25-30 Matching Novels to Topics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Topics
              </h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                {PART3_TOPICS.map((topic) => (
                  <li key={topic.key} className="flex items-center gap-3">
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 w-5">
                      {topic.key}
                    </span>
                    <span>{topic.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Questions 25–30 · Novels by Dickens
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Choose the topic letter (A–H) Cathy and Graham select for each novel.
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {PART3_NOVELS.map((novel) => {
                  const isFocused = activeQuestion === novel.number;
                  const isFlagged = Boolean(flagged[novel.number]);
                  return (
                    <div
                      key={novel.number}
                      id={`q-input-${novel.number}`}
                      onClick={() => onFocusQuestion(novel.number)}
                      className={`py-3 px-2 -mx-2 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer transition-colors ${
                        isFocused ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded tabular-nums shrink-0 ${
                            isFocused
                              ? 'bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {novel.number}
                        </span>
                        <span className="italic font-serif text-base text-slate-900 dark:text-slate-100">
                          {novel.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pl-8 sm:pl-0 w-full sm:w-auto shrink-0">
                        <select
                          value={(answers[novel.number] || '').toUpperCase()}
                          onFocus={() => onFocusQuestion(novel.number)}
                          onChange={(e) => {
                            onFocusQuestion(novel.number);
                            onAnswerChange(novel.number, e.target.value);
                          }}
                          aria-label={`Question ${novel.number}: ${novel.title}`}
                          className="flex-1 min-w-0 w-full sm:w-auto min-h-[40px] sm:min-h-0 px-2.5 py-1.5 text-sm font-medium rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="">Select...</option>
                          {PART3_TOPICS.map((t) => (
                            <option key={t.key} value={t.key}>
                              {t.key} — {t.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFlag(novel.number);
                          }}
                          aria-label={`Flag question ${novel.number}`}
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
          </div>
        </div>
      )}

      {/* PART 4 */}
      {activePart === 4 && (
        <div className={`space-y-6 ${textSizeClass}`}>
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Part 4 · Questions 31–40
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete the notes below. Write <strong className="text-slate-900 dark:text-slate-100">ONE WORD ONLY</strong> for each answer.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-7 space-y-6 text-slate-800 dark:text-slate-200 leading-relaxed">
            <h3 className="text-lg font-semibold text-center text-slate-900 dark:text-slate-100">
              Agricultural programme in Mozambique
            </h3>

            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                How the programme was organised
              </h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  It focused on a dry and arid region in Chicualacuala district, near the Limpopo River.
                </li>
                <li>
                  People depended on the forest to provide charcoal as a source of income.
                </li>
                <li>
                  {renderInlineInput(31)} was seen as the main priority to ensure the supply of water.
                </li>
                <li>
                  Most of the work organised by farmers&apos; associations was done by {renderInlineInput(32)}.
                </li>
                <li>Fenced areas were created to keep animals away from crops.</li>
                <li>
                  The programme provided:
                  <ul className="space-y-2.5 mt-2 pl-5 list-none">
                    <li>– {renderInlineInput(33)} for the fences</li>
                    <li>– {renderInlineInput(34)} for suitable crops</li>
                    <li>– water pumps.</li>
                  </ul>
                </li>
                <li>
                  The farmers provided:
                  <ul className="space-y-2.5 mt-2 pl-5 list-none">
                    <li>– labour</li>
                    <li>– {renderInlineInput(35)} for the fences on their land.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Further developments
              </h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  The marketing of produce was sometimes difficult due to lack of {renderInlineInput(36)}.
                </li>
                <li>
                  Training was therefore provided in methods of food {renderInlineInput(37)}.
                </li>
                <li>
                  Farmers made special places where {renderInlineInput(38)} could be kept.
                </li>
                <li>
                  Local people later suggested keeping {renderInlineInput(39)}.
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Evaluation and lessons learned
              </h4>
              <ul className="space-y-3 list-disc pl-5">
                <li>Agricultural production increased, improving incomes and food security.</li>
                <li>
                  Enough time must be allowed, particularly for the {renderInlineInput(40)} phase of the programme.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
        </>
      )}
      <SelectionVocabBar
        containerRef={contentRef}
        testId={testId}
        sourceLabel={`${testLabel} · Listening Part ${activePart}`}
        onSaveWord={onSaveWord}
      />
    </div>
  );
};
