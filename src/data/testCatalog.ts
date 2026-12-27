import { QuestionMeta, TestCatalogItem, TestId } from '../types/exam';
import { WritingTasksPair } from '../types/structuredExam';
import {
  IELTS15_EXTRA_CONTENT,
  IELTS15_LISTENING_META,
  TEST1_WRITING_TASKS,
  isIelts15ExtraTestId,
  isIelts15TestId,
} from './ielts15';
import {
  IELTS14_CONTENT,
  IELTS14_LISTENING_META,
  isIelts14TestId,
} from './ielts14';
import {
  IELTS16_CONTENT,
  IELTS16_LISTENING_META,
  isIelts16TestId,
} from './ielts16';
import {
  IELTS17_CONTENT,
  IELTS17_LISTENING_META,
  isIelts17TestId,
} from './ielts17';
import { getReadingMetaFromPackage } from '../services/readingPackageService';

export const TEST_CATALOG: TestCatalogItem[] = [
  {
    id: 'test1',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 GT · Test 1',
    shortTitle: 'I15 T1',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Bankside Recruitment, Matthews Island Holidays, Birth Order, Eucalyptus Trees',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'test2',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 GT · Test 2',
    shortTitle: 'I15 T2',
    subtitle: 'Listening · Reading',
    hasReading: true,
    hasWriting: false,
    listeningTopics: 'Festival info, Minster Park map, Charles Dickens display, Mozambique agriculture',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'test3',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 GT · Test 3',
    shortTitle: 'I15 T3',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Employment agency jobs, Street Play Scheme, Newspaper analysis, Keeping clean',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'test4',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 GT · Test 4',
    shortTitle: 'I15 T4',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Travel survey, Croft Valley Park map, Refrigeration, Industrial Revolution',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c16t1',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 GT · Test 1',
    shortTitle: 'I16 T1',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: "Children's Engineering Workshops, Stevenson's site map, Art projects, Stoicism",
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c16t2',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 GT · Test 2',
    shortTitle: 'I16 T2',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Copying photos to digital, Dartfield House school, Bike-sharing, Sleeping on the job',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c16t3',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 GT · Test 3',
    shortTitle: 'I16 T3',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Junior Cycle Camp, Street Play Scheme, Diet and obesity, Hand knitting',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c16t4',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 GT · Test 4',
    shortTitle: 'I16 T4',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Holiday rental, Recreation ground map, Bike tyres, Extinction of the dodo bird',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c14t1',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 GT · Test 1',
    shortTitle: 'I14 T1',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Crime report form, Apprentice induction, Coastal cities, Marine renewable energy',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c14t2',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 GT · Test 2',
    shortTitle: 'I14 T2',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: "Total Health Clinic, Branley Castle map, Woolly mammoths, Weather forecasting",
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c14t3',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 GT · Test 3',
    shortTitle: 'I14 T3',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Flanders Conference Hotel, Volunteering, Marching band, Arts festival concerts',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c14t4',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 GT · Test 4',
    shortTitle: 'I14 T4',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: "Hotel event enquiry, Excursions, Children's literature, Sunken settlements & AUVs",
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c17t1',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 GT · Test 1',
    shortTitle: 'I17 T1',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Buckworth Conservation Group, Tasmania boat trip, Veterinary work experience, Labyrinths',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c17t2',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 GT · Test 2',
    shortTitle: 'I17 T2',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Southoe voluntary work, Oniton Hall, Romeo and Juliet review, Icelandic & digital tech',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c17t3',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 GT · Test 3',
    shortTitle: 'I17 T3',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Surfing holidays, School childcare service, Orion Stadium placement, Bird migration',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
  {
    id: 'c17t4',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 GT · Test 4',
    shortTitle: 'I17 T4',
    subtitle: 'Listening · Reading · Writing',
    hasReading: true,
    hasWriting: true,
    listeningTopics: 'Easy Life Cleaning, Hotel staff turnover, Sports equipment history, Maple syrup',
    readingTopics: 'Sections 1–3 (40 questions, static JSON)',
  },
];

const TEST1_WRITING_PAIR: WritingTasksPair = {
  bookLabel: 'Cambridge IELTS 15 GT · Test 1',
  task1: {
    ...TEST1_WRITING_TASKS.task1,
    instructionLead: 'Write a letter to your friend. In your letter:',
    placeholder:
      'Dear Alex,\n\nI was delighted to hear you are planning your first camping holiday this summer...',
  },
  task2: {
    ...TEST1_WRITING_TASKS.task2,
    placeholder:
      'Crime novels and television dramas have attracted remarkably large audiences in recent years...',
  },
};

export function getListeningMeta(testId: TestId): QuestionMeta[] {
  if (isIelts14TestId(testId)) return IELTS14_LISTENING_META[testId];
  if (isIelts16TestId(testId)) return IELTS16_LISTENING_META[testId];
  if (isIelts17TestId(testId)) return IELTS17_LISTENING_META[testId];
  if (isIelts15TestId(testId)) return IELTS15_LISTENING_META[testId];
  return IELTS15_LISTENING_META.test2;
}

export function getReadingMeta(testId: TestId): QuestionMeta[] {
  return getReadingMetaFromPackage(testId);
}

export function getWritingTasks(testId: TestId): WritingTasksPair {
  if (isIelts14TestId(testId)) return IELTS14_CONTENT[testId].writing;
  if (isIelts16TestId(testId)) return IELTS16_CONTENT[testId].writing;
  if (isIelts17TestId(testId)) return IELTS17_CONTENT[testId].writing;
  if (isIelts15ExtraTestId(testId)) return IELTS15_EXTRA_CONTENT[testId].writing;
  return TEST1_WRITING_PAIR;
}

export function getTestInfo(testId: TestId): TestCatalogItem {
  return TEST_CATALOG.find((t) => t.id === testId) ?? TEST_CATALOG[1];
}
