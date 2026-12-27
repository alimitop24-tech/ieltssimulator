import React from 'react';

export type SkeletonVariant =
  | 'listening'
  | 'reading'
  | 'writing'
  | 'results'
  | 'examiner'
  | 'vocabulary'
  | 'plan';

const Bone: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeleton-shimmer rounded-lg ${className}`} aria-hidden="true" />
);

export const ViewSkeleton: React.FC<{ variant: SkeletonVariant }> = ({ variant }) => {
  if (variant === 'reading') {
    return (
      <div
        className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0 h-full overflow-hidden anim-fade-in"
        role="status"
        aria-label="Loading reading exam"
      >
        <div className="p-5 sm:p-6 lg:border-r border-slate-200 dark:border-slate-800 space-y-4 overflow-hidden">
          <Bone className="h-4 w-28" />
          <Bone className="h-7 w-3/4" />
          <div className="space-y-2.5 pt-2">
            <Bone className="h-3.5 w-full" />
            <Bone className="h-3.5 w-11/12" />
            <Bone className="h-3.5 w-full" />
            <Bone className="h-3.5 w-5/6" />
          </div>
          <div className="space-y-2.5 pt-3">
            <Bone className="h-3.5 w-full" />
            <Bone className="h-3.5 w-10/12" />
            <Bone className="h-3.5 w-full" />
            <Bone className="h-3.5 w-4/5" />
          </div>
          <div className="space-y-2.5 pt-3 hidden sm:block">
            <Bone className="h-3.5 w-full" />
            <Bone className="h-3.5 w-9/12" />
            <Bone className="h-3.5 w-11/12" />
          </div>
        </div>
        <div className="p-5 sm:p-6 space-y-4 overflow-hidden hidden lg:block">
          <Bone className="h-5 w-48" />
          <Bone className="h-3.5 w-2/3" />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
            >
              <Bone className="h-4 w-1/2" />
              <Bone className="h-9 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'writing') {
    return (
      <div
        className="flex-1 flex flex-col min-h-0 overflow-hidden anim-fade-in"
        role="status"
        aria-label="Loading writing exam"
      >
        <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <Bone className="h-9 w-36 rounded-md" />
          <Bone className="h-9 w-36 rounded-md" />
        </div>
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0 overflow-hidden">
          <div className="p-5 sm:p-6 lg:border-r border-slate-200 dark:border-slate-800 space-y-4">
            <Bone className="h-5 w-44" />
            <div className="space-y-2.5">
              <Bone className="h-3.5 w-full" />
              <Bone className="h-3.5 w-11/12" />
              <Bone className="h-3.5 w-4/5" />
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <Bone className="h-3.5 w-5/6" />
              <Bone className="h-3.5 w-3/4" />
              <Bone className="h-3.5 w-2/3" />
            </div>
          </div>
          <div className="p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Bone className="h-4 w-28" />
              <Bone className="h-4 w-24" />
            </div>
            <Bone className="flex-1 min-h-[240px] w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'listening') {
    return (
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5 anim-fade-in"
        role="status"
        aria-label="Loading listening exam"
      >
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3">
          <Bone className="h-10 w-10 rounded-full shrink-0" />
          <div className="flex-1 space-y-2">
            <Bone className="h-3.5 w-40" />
            <Bone className="h-2.5 w-full rounded-full" />
          </div>
          <Bone className="h-8 w-24 shrink-0" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <Bone key={i} className="h-9 w-24 shrink-0 rounded-md" />
          ))}
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3.5"
          >
            <Bone className="h-5 w-48" />
            <Bone className="h-3.5 w-3/4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Bone className="h-10 w-full" />
              <Bone className="h-10 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'results') {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 anim-fade-in"
        role="status"
        aria-label="Loading results"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <Bone className="h-4 w-28" />
            <Bone className="h-8 w-64 max-w-full" />
          </div>
          <Bone className="h-9 w-28 shrink-0" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3"
            >
              <Bone className="h-3.5 w-24" />
              <Bone className="h-10 w-20" />
              <Bone className="h-3 w-36" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-3"
            >
              <Bone className="h-5 w-40" />
              <Bone className="h-3.5 w-full" />
              <Bone className="h-3.5 w-5/6" />
              <Bone className="h-10 w-full mt-2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'vocabulary') {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 anim-fade-in"
        role="status"
        aria-label="Loading vocabulary builder"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <Bone className="h-7 w-52" />
            <Bone className="h-3.5 w-72 max-w-full" />
          </div>
          <Bone className="h-9 w-28 shrink-0" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <Bone className="h-3 w-16" />
              <Bone className="h-7 w-12" />
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 flex flex-col items-center gap-4">
          <Bone className="h-3.5 w-24" />
          <Bone className="h-10 w-56 max-w-full" />
          <Bone className="h-4 w-72 max-w-full" />
          <Bone className="h-10 w-36 mt-2" />
        </div>
      </div>
    );
  }

  if (variant === 'plan') {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 anim-fade-in"
        role="status"
        aria-label="Loading study plan"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Bone className="h-7 w-56" />
            <Bone className="h-3.5 w-80 max-w-full" />
          </div>
          <Bone className="h-10 w-48 rounded-lg" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Bone key={i} className="h-12 w-16 shrink-0 rounded-xl" />
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <Bone className="h-6 w-52" />
          <Bone className="h-3 w-full rounded-full" />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 py-1">
              <Bone className="h-5 w-5 rounded shrink-0" />
              <Bone className="h-4 flex-1" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // examiner
  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6 anim-fade-in"
      role="status"
      aria-label="Loading examiner desk"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <Bone className="h-7 w-48" />
          <Bone className="h-3.5 w-64" />
        </div>
        <Bone className="h-9 w-28 shrink-0" />
      </div>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <Bone key={i} className="h-9 w-28 rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <Bone className="h-4 w-32" />
              <Bone className="h-5 w-20 rounded-md" />
            </div>
            <Bone className="h-3.5 w-3/4" />
            <Bone className="h-9 w-full mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ModalSkeleton: React.FC = () => (
  <div
    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
    role="status"
    aria-label="Loading dialog"
  >
    <div className="w-full max-w-lg bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 space-y-4 anim-sheet-up sm:anim-modal-in">
      <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mt-2" aria-hidden="true" />
      <div className="space-y-2">
        <Bone className="h-3.5 w-28" />
        <Bone className="h-6 w-56 max-w-full" />
      </div>
      <div className="space-y-2.5 pt-2">
        <Bone className="h-12 w-full rounded-xl" />
        <Bone className="h-12 w-full rounded-xl" />
      </div>
      <Bone className="h-10 w-full rounded-lg mt-2" />
    </div>
  </div>
);
