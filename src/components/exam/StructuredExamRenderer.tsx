import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Flag } from 'lucide-react';
import {
  AnswerMap,
  FontScale,
  HighlightRange,
  SaveVocabularyPayload,
  TestId,
} from '../../types/exam';
import {
  ChooseTwoBlock,
  FlowchartBlock,
  MapBlock,
  MatchBlock,
  McqBlock,
  NotesBlock,
  SentencesBlock,
  StructuredBlock,
  StructuredPart,
  StructuredTextSegment,
  SummaryBlock,
  TableBlock,
  TfngBlock,
} from '../../types/structuredExam';
import {
  BranleyCastleMap,
  CroftValleyParkMap,
  RecreationGroundMap,
  StevensonSiteMap,
} from '../maps/ParkAndSiteMaps';
import { LocalAudioPlayer } from './LocalAudioPlayer';
import { PassagePane } from './PassagePane';
import { SelectionVocabBar } from '../vocabulary/SelectionVocabBar';

interface SharedRendererProps {
  activeQuestion: number;
  answers: AnswerMap;
  flagged: Record<number, boolean>;
  onFocusQuestion: (num: number) => void;
  onAnswerChange: (num: number, value: string) => void;
  onToggleFlag: (num: number) => void;
  onBlurQuestion?: (num: number) => void;
  onSubmitQuestion?: (num: number) => void;
}

function getInputWidthClass(width?: 'sm' | 'md' | 'lg'): string {
  if (width === 'sm') return 'w-24 sm:w-28';
  if (width === 'lg') return 'w-44 sm:w-56';
  return 'w-32 sm:w-40';
}

export const StructuredBlocksView: React.FC<
  SharedRendererProps & {
    part: StructuredPart;
    fontScale: FontScale;
    hideHeader?: boolean;
  }
> = ({
  part,
  fontScale,
  activeQuestion,
  answers,
  flagged,
  onFocusQuestion,
  onAnswerChange,
  onToggleFlag,
  onBlurQuestion,
  onSubmitQuestion,
  hideHeader = false,
}) => {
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
      onAnswerChange(q1, current[0]);
      onAnswerChange(q2, letter);
    }
    onFocusQuestion(q1);
  };

  const renderFlagBtn = (num: number, label = `Flag question ${num}`) => {
    const isFlagged = Boolean(flagged[num]);
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFlag(num);
        }}
        aria-label={isFlagged ? `Unflag question ${num}` : label}
        className={`p-1 rounded transition-colors shrink-0 ${
          isFlagged
            ? 'text-amber-600 dark:text-amber-400'
            : 'text-slate-300 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400'
        }`}
      >
        <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
      </button>
    );
  };

  const renderInlineInput = (num: number, placeholder = 'Answer', width?: 'sm' | 'md' | 'lg') => {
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
          onBlur={() => onBlurQuestion?.(num)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onSubmitQuestion?.(num);
            }
          }}
          onChange={(e) => onAnswerChange(num, e.target.value)}
          placeholder={placeholder}
          aria-label={`Question ${num} answer`}
          autoComplete="off"
          spellCheck={false}
          className={`${getInputWidthClass(width)} px-2.5 py-1 text-sm rounded border transition-colors bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 ${
            isFocused
              ? 'border-[#1e3a5f] ring-1 ring-[#1e3a5f]/30 dark:border-sky-400 dark:ring-sky-400/30'
              : isFlagged
              ? 'border-amber-400 dark:border-amber-500'
              : 'border-slate-300 dark:border-slate-600'
          }`}
        />
        {renderFlagBtn(num)}
      </span>
    );
  };

  const renderSegments = (segments: StructuredTextSegment[]) =>
    segments.map((seg, i) =>
      typeof seg === 'string' ? (
        <React.Fragment key={i}>
          {seg.includes('\n') ? (
            seg.split('\n').map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {line}
              </React.Fragment>
            ))
          ) : (
            seg
          )}
        </React.Fragment>
      ) : (
        <React.Fragment key={`q-${seg.q}`}>
          {renderInlineInput(seg.q, seg.placeholder, seg.width)}
        </React.Fragment>
      )
    );

  const renderNotes = (block: NotesBlock, idx: number) => (
    <div key={`notes-${idx}`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-6 space-y-5 text-slate-800 dark:text-slate-200 leading-relaxed">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
        {block.instruction && (
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
            {block.instruction}
          </p>
        )}
      </div>
      {block.sections.map((sec, sIdx) => (
        <div
          key={sIdx}
          className={sIdx > 0 ? 'space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800' : 'space-y-2.5'}
        >
          {sec.heading && (
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">{sec.heading}</h4>
          )}
          <ul className="space-y-2.5 list-disc pl-5">
            {sec.items.map((item, iIdx) => (
              <li key={iIdx}>{renderSegments(item)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const renderTable = (block: TableBlock, idx: number) => (
    <div key={`table-${idx}`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-xs">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 text-center">
          {block.title}
        </h3>
        {block.instruction && (
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-0.5">
            {block.instruction}
          </p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-800/30">
              {block.headers.map((header, hIdx) => (
                <th
                  key={hIdx}
                  className={`py-3 px-4 ${
                    hIdx < block.headers.length - 1
                      ? 'border-r border-slate-200 dark:border-slate-700'
                      : ''
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-800 dark:text-slate-200">
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/40 dark:hover:bg-slate-800/20 transition-colors">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-3.5 px-4 align-top leading-relaxed text-sm ${
                      cIdx < row.length - 1
                        ? 'border-r border-slate-200 dark:border-slate-700'
                        : ''
                    }`}
                  >
                    {renderSegments(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderFlowchart = (block: FlowchartBlock, idx: number) => (
    <div key={`flow-${idx}`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 sm:p-6 space-y-4">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-center text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
        {block.instruction && (
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
            {block.instruction}
          </p>
        )}
      </div>
      <div className="max-w-xl mx-auto space-y-2">
        {block.steps.map((step, sIdx) => (
          <React.Fragment key={sIdx}>
            <div className="p-3.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 leading-relaxed text-center">
              {renderSegments(step)}
            </div>
            {sIdx < block.steps.length - 1 && (
              <div className="flex justify-center py-0.5 text-slate-400 dark:text-slate-500">
                <ArrowDown className="w-4 h-4" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const renderSentences = (block: SentencesBlock, idx: number) => (
    <div key={`sent-${idx}`} className="space-y-3">
      {(block.title || block.instruction) && (
        <div className="space-y-0.5">
          {block.title && (
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          {block.instruction && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{block.instruction}</p>
          )}
        </div>
      )}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
        {block.items.map((item) => (
          <div
            key={item.q}
            onClick={() => onFocusQuestion(item.q)}
            className={`p-4 leading-relaxed text-slate-800 dark:text-slate-200 transition-colors ${
              activeQuestion === item.q ? 'bg-slate-50/80 dark:bg-slate-800/40' : ''
            }`}
          >
            {renderSegments(item.segments)}
          </div>
        ))}
      </div>
    </div>
  );

  const renderMcq = (block: McqBlock, idx: number) => (
    <div key={`mcq-${idx}`} className="space-y-3">
      {(block.title || block.instruction) && (
        <div className="space-y-0.5">
          {block.title && (
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          {block.instruction && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{block.instruction}</p>
          )}
        </div>
      )}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
        {block.questions.map((item) => {
          const selected = (answers[item.q] || '').toUpperCase();
          return (
            <div
              key={item.q}
              id={`q-input-${item.q}`}
              onClick={() => onFocusQuestion(item.q)}
              className={`p-4 sm:p-5 transition-colors ${
                activeQuestion === item.q ? 'bg-slate-50/80 dark:bg-slate-800/40' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 tabular-nums shrink-0 mt-0.5">
                    {item.q}
                  </span>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{item.prompt}</p>
                </div>
                {renderFlagBtn(item.q)}
              </div>
              <div className="space-y-2 pl-8">
                {item.options.map((opt) => {
                  const active = selected === opt.key.toUpperCase();
                  return (
                    <label
                      key={opt.key}
                      className={`btn-tactile flex items-start gap-3 px-3 py-2 rounded-md border cursor-pointer ${
                        active
                          ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`sq-${item.q}`}
                        checked={active}
                        onChange={() => {
                          onFocusQuestion(item.q);
                          onAnswerChange(item.q, opt.key);
                        }}
                        className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                      />
                      <span className="font-semibold font-mono w-4 shrink-0">{opt.key}</span>
                      <span className="flex-1">{opt.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="anim-check-pop w-2 h-2 rounded-full bg-[#1e3a5f] dark:bg-sky-400 mt-1.5 shrink-0"
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderChooseTwo = (block: ChooseTwoBlock, idx: number) => {
    const [q1, q2] = block.qRange;
    const selected = [answers[q1] || '', answers[q2] || '']
      .map((x) => x.toUpperCase())
      .filter(Boolean);
    const isFlagged = Boolean(flagged[q1] || flagged[q2]);
    return (
      <div
        key={`ct-${idx}`}
        id={`q-input-${q1}`}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-semibold text-[#1e3a5f] dark:text-sky-400">
              Questions {q1} and {q2} · Choose TWO ({selected.length}/2 selected)
            </span>
            {block.instruction && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {block.instruction}
              </p>
            )}
            <p className="font-medium text-slate-900 dark:text-slate-100 mt-1">{block.prompt}</p>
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
          {block.options.map((opt) => {
            const active = selected.includes(opt.key.toUpperCase());
            return (
              <label
                key={opt.key}
                className={`btn-tactile flex items-start gap-3 px-3 py-2 rounded-md border cursor-pointer ${
                  active
                    ? 'bg-[#1e3a5f]/5 border-[#1e3a5f] text-slate-900 dark:bg-sky-500/10 dark:border-sky-400 dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => handleToggleTwoChoice(block.qRange, opt.key)}
                  className="mt-0.5 accent-[#1e3a5f] dark:accent-sky-400"
                />
                <span className="font-semibold font-mono w-4 shrink-0">{opt.key}</span>
                <span className="flex-1">{opt.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="anim-check-pop w-2 h-2 rounded-full bg-[#1e3a5f] dark:bg-sky-400 mt-1.5 shrink-0"
                  />
                )}
              </label>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMatch = (block: MatchBlock, idx: number) => {
    const useCompactButtons =
      block.options.length <= 8 &&
      block.options.every((o) => o.key.length <= 2 && o.label === o.key);

    return (
      <div key={`match-${idx}`} className="space-y-3">
        {(block.title || block.instruction || block.note) && (
          <div className="space-y-0.5">
            {block.title && (
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {block.title}
              </h3>
            )}
            {block.instruction && (
              <p className="text-xs text-slate-600 dark:text-slate-400">{block.instruction}</p>
            )}
            {block.note && (
              <p className="text-xs italic text-slate-500 dark:text-slate-400">{block.note}</p>
            )}
          </div>
        )}

        {!useCompactButtons && block.options.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-2">
            {block.boxTitle && (
              <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {block.boxTitle}
              </h4>
            )}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
              {block.options.map((opt) => (
                <li key={opt.key} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#1e3a5f] dark:text-sky-400 shrink-0 min-w-[20px]">
                    {opt.key}
                  </span>
                  <span>{opt.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-100 dark:divide-slate-800">
          {block.items.map((item) => {
            const isFocused = activeQuestion === item.q;
            const selected = (answers[item.q] || '').toUpperCase();
            return (
              <div
                key={item.q}
                id={`q-input-${item.q}`}
                onClick={() => onFocusQuestion(item.q)}
                className={`p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors ${
                  isFocused
                    ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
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
                    {item.q}
                  </span>
                  <span className="text-slate-900 dark:text-slate-100 leading-snug">
                    {item.label}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 pl-8 sm:pl-0 w-full sm:w-auto shrink-0 flex-wrap">
                  {useCompactButtons ? (
                    block.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onFocusQuestion(item.q);
                          onAnswerChange(item.q, opt.key);
                        }}
                        className={`w-9 h-9 sm:w-8 sm:h-8 text-xs font-mono font-semibold rounded border transition-colors ${
                          selected === opt.key.toUpperCase()
                            ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt.key}
                      </button>
                    ))
                  ) : (
                    <select
                      value={answers[item.q] || ''}
                      onFocus={() => onFocusQuestion(item.q)}
                      onChange={(e) => {
                        onFocusQuestion(item.q);
                        onAnswerChange(item.q, e.target.value);
                      }}
                      aria-label={`Question ${item.q}: ${item.label}`}
                      className="flex-1 min-w-0 w-full sm:w-auto sm:max-w-[220px] min-h-[40px] sm:min-h-0 px-2.5 py-1.5 text-xs font-medium rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">{block.selectLabel ?? 'Select...'}</option>
                      {block.options.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.key} — {opt.label}
                        </option>
                      ))}
                    </select>
                  )}
                  {renderFlagBtn(item.q)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMap = (block: MapBlock, idx: number) => {
    const qNums = block.items.map((i) => i.q);
    const minQ = Math.min(...qNums);
    const maxQ = Math.max(...qNums);
    const selectedMapQ =
      activeQuestion >= minQ && activeQuestion <= maxQ ? activeQuestion : null;

    const handleSelectMarker = (letter: string) => {
      const targetQ = selectedMapQ ?? minQ;
      onAnswerChange(targetQ, letter);
      if (targetQ < maxQ) onFocusQuestion(targetQ + 1);
    };

    const MapComponent =
      block.variant === 'stevenson'
        ? StevensonSiteMap
        : block.variant === 'croftValley'
        ? CroftValleyParkMap
        : block.variant === 'branleyCastle'
        ? BranleyCastleMap
        : RecreationGroundMap;

    return (
      <div key={`map-${idx}`} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <MapComponent
            selectedQuestion={selectedMapQ}
            assignedLetters={answers}
            onSelectMarker={handleSelectMarker}
          />
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
            {block.instruction && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {block.instruction}
              </p>
            )}
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {block.items.map((item) => {
              const isFocused = activeQuestion === item.q;
              return (
                <div
                  key={item.q}
                  id={`q-input-${item.q}`}
                  onClick={() => onFocusQuestion(item.q)}
                  className={`py-2.5 px-2 -mx-2 rounded-md flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                    isFocused
                      ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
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
                      {item.q}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200 leading-snug">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <select
                      value={(answers[item.q] || '').toUpperCase()}
                      onFocus={() => onFocusQuestion(item.q)}
                      onChange={(e) => {
                        onFocusQuestion(item.q);
                        onAnswerChange(item.q, e.target.value);
                      }}
                      aria-label={`Question ${item.q}: ${item.label}`}
                      className="w-16 min-h-[38px] sm:min-h-0 px-2 py-1 text-sm font-mono font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">—</option>
                      {block.letters.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    {renderFlagBtn(item.q)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderTfng = (block: TfngBlock, idx: number) => (
    <div key={`tfng-${idx}`} className="space-y-3">
      {(block.title || block.instruction || block.note) && (
        <div className="space-y-0.5">
          {block.title && (
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          {block.instruction && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{block.instruction}</p>
          )}
          {block.note && (
            <p className="text-xs italic text-slate-500 dark:text-slate-400">{block.note}</p>
          )}
        </div>
      )}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
        {block.items.map((item) => {
          const selected = (answers[item.q] || '').toUpperCase();
          return (
            <div
              key={item.q}
              id={`q-input-${item.q}`}
              onClick={() => onFocusQuestion(item.q)}
              className={`p-4 space-y-2.5 transition-colors ${
                activeQuestion === item.q ? 'bg-slate-50/90 dark:bg-slate-800/40' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span
                    className={`inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded tabular-nums shrink-0 mt-0.5 ${
                      activeQuestion === item.q
                        ? 'bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                    }`}
                  >
                    {item.q}
                  </span>
                  <p className="text-slate-900 dark:text-slate-100 leading-snug">
                    {item.statement}
                  </p>
                </div>
                {renderFlagBtn(item.q)}
              </div>
              <div className="flex flex-wrap gap-2 pl-8">
                {(['TRUE', 'FALSE', 'NOT GIVEN'] as const).map((opt) => {
                  const active = selected === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFocusQuestion(item.q);
                        onAnswerChange(item.q, opt);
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
  );

  const renderSummary = (block: SummaryBlock, idx: number) => (
    <div key={`summary-${idx}`} className="space-y-3">
      {(block.title || block.instruction) && (
        <div className="space-y-0.5">
          {block.title && (
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          {block.instruction && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{block.instruction}</p>
          )}
        </div>
      )}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 space-y-4 leading-loose text-slate-800 dark:text-slate-200">
        {block.paragraphs.map((para, pIdx) => (
          <p key={pIdx}>{renderSegments(para)}</p>
        ))}
      </div>
    </div>
  );

  const renderBlock = (block: StructuredBlock, idx: number) => {
    switch (block.type) {
      case 'notes':
        return renderNotes(block, idx);
      case 'table':
        return renderTable(block, idx);
      case 'flowchart':
        return renderFlowchart(block, idx);
      case 'sentences':
        return renderSentences(block, idx);
      case 'mcq':
        return renderMcq(block, idx);
      case 'choose_two':
        return renderChooseTwo(block, idx);
      case 'match':
        return renderMatch(block, idx);
      case 'map':
        return renderMap(block, idx);
      case 'tfng':
        return renderTfng(block, idx);
      case 'summary':
        return renderSummary(block, idx);
    }
  };

  return (
    <div className={`space-y-6 ${textSizeClass}`}>
      {!hideHeader && (
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
              {part.label} · Questions {part.questionRange[0]}–{part.questionRange[1]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{part.title}</p>
        </div>
      )}

      {part.blocks.map((block, idx) => renderBlock(block, idx))}
    </div>
  );
};

interface StructuredListeningExamProps extends SharedRendererProps {
  testId?: TestId;
  testLabel: string;
  parts: StructuredPart[];
  activePart: number;
  fontScale: FontScale;
  onPartChange: (part: number) => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

export const StructuredListeningExam: React.FC<StructuredListeningExamProps> = ({
  testId = 'test3',
  testLabel,
  parts,
  activePart,
  fontScale,
  activeQuestion,
  answers,
  flagged,
  onPartChange,
  onFocusQuestion,
  onAnswerChange,
  onToggleFlag,
  onSaveWord,
}) => {
  const part = parts.find((p) => p.part === activePart) ?? parts[0];
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={contentRef} className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      <LocalAudioPlayer activePart={activePart} testLabel={testLabel} onPartChange={onPartChange} />
      {onSaveWord && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Tip: Select any word or phrase in the questions below to save it to your Vocabulary Builder.
        </p>
      )}
      {part && (
        <StructuredBlocksView
          part={part}
          fontScale={fontScale}
          activeQuestion={activeQuestion}
          answers={answers}
          flagged={flagged}
          onFocusQuestion={onFocusQuestion}
          onAnswerChange={onAnswerChange}
          onToggleFlag={onToggleFlag}
        />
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

interface StructuredReadingExamProps extends SharedRendererProps {
  testId: TestId;
  sections: StructuredPart[];
  activeSection: number;
  notes: string;
  highlights: HighlightRange[];
  fontScale: FontScale;
  onNotesChange: (val: string) => void;
  onAddHighlight: (h: HighlightRange) => void;
  onRemoveHighlight: (id: string) => void;
  onClearPassageHighlights: (passageId: string) => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

export const StructuredReadingExam: React.FC<StructuredReadingExamProps> = ({
  testId,
  sections,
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

  const currentSection = sections.find((s) => s.part === activeSection) ?? sections[0];
  const rangeLabel = currentSection
    ? `${currentSection.questionRange[0]}–${currentSection.questionRange[1]}`
    : activeSection === 1
    ? '1–14'
    : activeSection === 2
    ? '15–27'
    : '28–40';

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden">
      {/* Mobile pane switcher */}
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
          Questions ({rangeLabel})
        </button>
      </div>

      <div
        ref={containerRef}
        className={`flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden relative ${
          isDragging ? 'select-none' : ''
        }`}
      >
        {/* Left Pane: Reading Passage */}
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

        {/* Draggable Split Divider */}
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

        {/* Right Pane: Structured Questions */}
        <section
          ref={questionsScrollRef}
          data-split-right
          className={`${
            mobilePane === 'questions' ? 'flex' : 'hidden'
          } lg:flex flex-col flex-1 min-h-0 min-w-0 lg:h-full overflow-y-auto overscroll-contain exam-scroll bg-[#f6f7f9] dark:bg-slate-950/80 px-3.5 sm:px-6 py-4 sm:py-5`}
          aria-label="Reading questions"
        >
          {currentSection && (
            <div className="max-w-2xl pb-10">
              <div className="lg:hidden flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => setMobilePane('passage')}
                  className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Read passage
                </button>
              </div>
              <StructuredBlocksView
                part={currentSection}
                fontScale={fontScale}
                activeQuestion={activeQuestion}
                answers={answers}
                flagged={flagged}
                onFocusQuestion={onFocusQuestion}
                onAnswerChange={onAnswerChange}
                onToggleFlag={onToggleFlag}
              />
            </div>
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


