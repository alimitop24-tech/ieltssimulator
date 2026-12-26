import React, { useEffect, useRef, useState } from 'react';
import { Headphones, Upload, X } from 'lucide-react';

interface LocalAudioPlayerProps {
  activePart: number;
  testLabel: string;
  onPartChange?: (part: number) => void;
}

/**
 * Clean optional local MP3/WAV player — NO simulated voice synthesis.
 * Users can optionally load their own official Cambridge audio track directly in-browser.
 */
export const LocalAudioPlayer: React.FC<LocalAudioPlayerProps> = ({
  activePart,
  testLabel,
  onPartChange,
}) => {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(URL.createObjectURL(file));
    setFileName(file.name);
  };

  const handleClear = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setFileName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Headphones className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {fileName ? fileName : `${testLabel} · Listening Answer Sheet`}
            </p>
            {!fileName && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Play your own MP3/audio file alongside the questions, or use the official recording on another device.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap w-full sm:w-auto justify-between sm:justify-end">
          {onPartChange ? (
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md overflow-x-auto no-scrollbar">
              {[1, 2, 3, 4].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPartChange(p)}
                  className={`min-h-[34px] px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    p === activePart
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span className="sm:hidden">P{p}</span>
                  <span className="hidden sm:inline">Part {p}</span>
                </button>
              ))}
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 px-1.5 whitespace-nowrap">
              Part {activePart}
            </span>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="hidden"
            id="local-audio-upload"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{fileName ? 'Change Audio' : 'Load Audio'}</span>
          </button>

          {fileName && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Remove loaded audio file"
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {audioUrl && (
        <audio
          src={audioUrl}
          controls
          className="w-full h-9"
          aria-label="Loaded Listening audio track"
        />
      )}
    </div>
  );
};
