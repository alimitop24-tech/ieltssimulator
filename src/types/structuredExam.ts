export type StructuredTextSegment = string | { q: number; placeholder?: string; width?: 'sm' | 'md' | 'lg' };

export interface NotesBlock {
  type: 'notes';
  title: string;
  instruction?: string;
  sections: Array<{
    heading?: string;
    items: StructuredTextSegment[][];
  }>;
}

export interface TableBlock {
  type: 'table';
  title: string;
  instruction?: string;
  headers: string[];
  rows: StructuredTextSegment[][][];
}

export interface FlowchartBlock {
  type: 'flowchart';
  title: string;
  instruction?: string;
  steps: StructuredTextSegment[][];
}

export interface SentencesBlock {
  type: 'sentences';
  title?: string;
  instruction?: string;
  items: Array<{
    q: number;
    segments: StructuredTextSegment[];
  }>;
}

export interface McqBlock {
  type: 'mcq';
  title?: string;
  instruction?: string;
  questions: Array<{
    q: number;
    prompt: string;
    options: Array<{ key: string; label: string }>;
  }>;
}

export interface ChooseTwoBlock {
  type: 'choose_two';
  qRange: [number, number];
  instruction?: string;
  prompt: string;
  options: Array<{ key: string; label: string }>;
}

export interface MatchBlock {
  type: 'match';
  title?: string;
  instruction?: string;
  note?: string;
  boxTitle?: string;
  options: Array<{ key: string; label: string }>;
  items: Array<{ q: number; label: string }>;
  selectLabel?: string;
}

export interface MapBlock {
  type: 'map';
  title: string;
  instruction?: string;
  variant: 'stevenson' | 'recreation' | 'croftValley' | 'branleyCastle';
  letters: string[];
  items: Array<{ q: number; label: string }>;
}

export interface TfngBlock {
  type: 'tfng';
  title?: string;
  instruction?: string;
  note?: string;
  items: Array<{ q: number; statement: string }>;
}

export interface SummaryBlock {
  type: 'summary';
  title?: string;
  instruction?: string;
  paragraphs: StructuredTextSegment[][];
}

export type StructuredBlock =
  | NotesBlock
  | TableBlock
  | FlowchartBlock
  | SentencesBlock
  | McqBlock
  | ChooseTwoBlock
  | MatchBlock
  | MapBlock
  | TfngBlock
  | SummaryBlock;

export interface StructuredPart {
  part: number;
  label: string;
  title: string;
  questionRange: [number, number];
  blocks: StructuredBlock[];
}

interface WritingTaskDef {
  title: string;
  timeMinutes: number;
  minWords: number;
  prompt: string;
  bullets?: string[];
  instructionLead?: string;
  salutation?: string;
  questions?: string[];
  placeholder: string;
}

export interface WritingTasksPair {
  bookLabel: string;
  task1: WritingTaskDef;
  task2: WritingTaskDef;
}

export interface StructuredTestContent {
  listeningParts: StructuredPart[];
  readingSections?: StructuredPart[];
  writing: WritingTasksPair;
}
