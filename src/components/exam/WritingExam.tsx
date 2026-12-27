import React, { useEffect, useState } from 'react';
import { Clock, FileText } from 'lucide-react';
import { getWritingTasks } from '../../data/testCatalog';
import { FontScale, TestId } from '../../types/exam';
import { countWords } from '../../utils/scoring';

interface WritingExamProps {
  testId: TestId;
  task1Text: string;
  task2Text: string;
  fontScale: FontScale;
  onTask1Change: (value: string) => void;
  onTask2Change: (value: string) => void;
}

export const WritingExam: React.FC<WritingExamProps> = ({
  testId,
  task1Text,
  task2Text,
  fontScale,
  onTask1Change,
  onTask2Change,
}) => {
  const [activeTask, setActiveTask] = useState<1 | 2>(1);
  const [mobilePane, setMobilePane] = useState<'prompt' | 'write'>('prompt');

  useEffect(() => {
    setActiveTask(1);
    setMobilePane('prompt');
  }, [testId]);

  const tasks = getWritingTasks(testId);
  const task1Words = countWords(task1Text);
  const task2Words = countWords(task2Text);
  const isTask1 = activeTask === 1;
  const activeDef = isTask1 ? tasks.task1 : tasks.task2;
  const activeText = isTask1 ? task1Text : task2Text;
  const activeWords = isTask1 ? task1Words : task2Words;
  const minWords = activeDef.minWords;
  const meetsMin = activeWords >= minWords;

  const proseClass =
    fontScale === 'lg' ? 'text-base leading-7' : fontScale === 'sm' ? 'text-xs leading-5' : 'text-sm leading-6';

  return (
    <div className="flex flex-col h-full bg-[#f6f7f9] dark:bg-slate-950">
      {/* Task Switcher Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 shrink-0">
        <div className="inline-flex items-center p-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTask(1)}
            className={`min-h-[36px] px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 sm:gap-2 ${
              activeTask === 1
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <span>Task 1 · Letter</span>
            <span className="font-mono tabular-nums text-[11px] opacity-80">{task1Words}w</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTask(2)}
            className={`min-h-[36px] px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 sm:gap-2 ${
              activeTask === 2
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <span>Task 2 · Essay</span>
            <span className="font-mono tabular-nums text-[11px] opacity-80">{task2Words}w</span>
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Suggested: {activeDef.timeMinutes} min</span>
          </span>
          <span
            key={meetsMin ? `met-${activeTask}` : `unmet-${activeTask}`}
            className={`font-mono font-semibold tabular-nums transition-colors duration-200 ${
              meetsMin
                ? 'text-emerald-700 dark:text-emerald-400 anim-check-pop'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {activeWords} / {minWords}+w
          </span>
        </div>
      </div>

      {/* Mobile Prompt / Write Pane Toggle */}
      <div className="lg:hidden flex items-center gap-1 p-1.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <button
          type="button"
          onClick={() => setMobilePane('prompt')}
          className={`flex-1 min-h-[40px] py-2 text-xs font-semibold rounded-md transition-colors ${
            mobilePane === 'prompt'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Prompt · Task {activeTask}
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('write')}
          className={`flex-1 min-h-[40px] py-2 text-xs font-semibold rounded-md transition-colors ${
            mobilePane === 'write'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Write Essay ({activeWords}w)
        </button>
      </div>

      {/* Split Workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
        {/* Left: Task Prompt */}
        <section
          aria-label="Writing prompt"
          className={`${
            mobilePane === 'prompt' ? 'flex flex-1 lg:flex-none' : 'hidden'
          } lg:flex flex-col lg:col-span-5 min-h-0 overflow-y-auto overscroll-contain exam-scroll bg-white dark:bg-slate-900 lg:border-r border-slate-200 dark:border-slate-800 p-4 sm:p-8 space-y-5 safe-pb`}
        >
          <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
              <FileText className="w-3.5 h-3.5" />
              <span>{tasks.bookLabel}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeDef.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              You should spend about {activeDef.timeMinutes} minutes on this task. Write at least{' '}
              {minWords} words.
            </p>
          </div>

          {isTask1 ? (
            <div className={`space-y-4 font-serif text-slate-800 dark:text-slate-200 ${proseClass}`}>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {tasks.task1.prompt}
              </p>
              {tasks.task1.bullets && tasks.task1.bullets.length > 0 && (
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <p className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {tasks.task1.instructionLead ?? 'Write a letter. In your letter:'}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 font-sans text-sm">
                    {tasks.task1.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}
              {tasks.task1.salutation && (
                <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                  You do NOT need to write any addresses. Begin your letter as follows:{' '}
                  <strong className="font-serif italic text-slate-800 dark:text-slate-200">
                    {tasks.task1.salutation}
                  </strong>
                </p>
              )}
            </div>
          ) : (
            <div className={`space-y-4 font-serif text-slate-800 dark:text-slate-200 ${proseClass}`}>
              <p className="text-xs font-sans text-slate-500 dark:text-slate-400">
                Write about the following topic:
              </p>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {tasks.task2.prompt}
                </p>
                {tasks.task2.questions && tasks.task2.questions.length > 0 && (
                  <ul className="space-y-1.5 font-sans text-sm font-medium text-slate-800 dark:text-slate-200">
                    {tasks.task2.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                Give reasons for your answer and include any relevant examples from your own knowledge or experience.
              </p>
            </div>
          )}

          <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
            Drafts save automatically to your account and are attached to your report when submitted.
          </p>

          <button
            type="button"
            onClick={() => setMobilePane('write')}
            className="lg:hidden w-full min-h-[44px] py-2.5 px-4 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
          >
            {activeWords > 0 ? `Continue Writing (${activeWords} words)` : `Start Writing Task ${activeTask}`}
          </button>
        </section>

        {/* Right: Editor */}
        <section
          aria-label="Writing response editor"
          className={`${
            mobilePane === 'write' ? 'flex flex-1 lg:flex-none' : 'hidden'
          } lg:flex flex-col lg:col-span-7 min-h-0 p-3.5 sm:p-6 bg-[#f6f7f9] dark:bg-slate-950 safe-pb`}
        >
          <textarea
            value={activeText}
            onChange={(e) =>
              isTask1 ? onTask1Change(e.target.value) : onTask2Change(e.target.value)
            }
            placeholder={activeDef.placeholder}
            aria-label={isTask1 ? 'Writing Task 1 response' : 'Writing Task 2 response'}
            className={`flex-1 w-full resize-none rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 font-serif text-slate-900 dark:text-slate-100 focus:border-[#1e3a5f] dark:focus:border-sky-400 transition-colors ${proseClass}`}
          />
          <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 shrink-0">
            <span>
              Word count:{' '}
              <strong
                className={`font-mono tabular-nums ${
                  meetsMin
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {activeWords}
              </strong>{' '}
              <span className="hidden sm:inline">
                ({meetsMin ? 'Minimum reached' : `${minWords - activeWords} more words recommended`})
              </span>
              <span className="sm:hidden">/ {minWords}+</span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobilePane('prompt')}
                className="lg:hidden text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
              >
                View prompt
              </button>
              <span className="hidden sm:inline font-mono tabular-nums">
                Total saved: Task 1 ({task1Words}w) · Task 2 ({task2Words}w)
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

