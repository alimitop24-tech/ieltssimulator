import { QuestionMeta, QuestionTypeCategory } from '../../types/exam';
import { StructuredTestContent } from '../../types/structuredExam';

const lq = (
  number: number,
  part: number,
  sectionLabel: string,
  type: QuestionTypeCategory,
  prompt: string,
  acceptedAnswers: string[],
  displayAnswer: string,
  explanation: string,
  pairGroup?: number[]
): QuestionMeta => ({
  number,
  module: 'listening',
  part,
  sectionLabel,
  type,
  prompt,
  acceptedAnswers,
  displayAnswer,
  explanation,
  ...(pairGroup ? { pairGroup } : {}),
});


export const C16T3_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Taken to practise in a ____', ['park'], 'park', 'First they are taken to ride in the park away from traffic.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Instructors wear ____ shirts', ['blue'], 'blue', 'Supervisors wear red; instructors themselves wear blue shirts.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'A ____ is required and training is given', ['reference'], 'reference', 'Instructors must submit a reference from someone who saw them work with children.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Quiet times for a ____ or a game', ['story'], 'story', 'During quiet times the instructor may tell a story or play a game.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Classes are held even if there is ____', ['rain'], 'rain', 'Even if it rains, they put on waterproofs and keep cycling.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'What to bring: a ____', ['snack'], 'snack', 'Bring a snack for break time (drinks are provided).'),
  lq(7, 1, 'Part 1', 'Note Completion', "Charlie's ____", ['medication'], 'medication', 'Mother will bring Charlie’s medication with instructions.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'His ____ will be checked', ['helmet'], 'helmet', 'Staff check that every child’s helmet fits properly.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Go to the ____ to meet instructor', ['tent'], 'tent', 'Instructors meet their classes up in the tent.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Course costs $____ per week', ['199', '$199'], '199', 'One hundred ninety-nine dollars per week.'),

  lq(11, 2, 'Part 2', 'Choose Two', 'Advantage of agriculture/horticulture (choice 1)', ['a', 'c'], 'A or C', 'Active lifestyle/health benefits (A) and flexible working (C).', [11, 12]),
  lq(12, 2, 'Part 2', 'Choose Two', 'Advantage of agriculture/horticulture (choice 2)', ['a', 'c'], 'A or C', 'Active lifestyle/health benefits (A) and flexible working (C).', [11, 12]),
  lq(13, 2, 'Part 2', 'Choose Two', 'Disadvantage of working outdoors (choice 1)', ['b', 'c'], 'B or C', 'Quiet/remote location (B) and difficult cold/windy weather (C).', [13, 14]),
  lq(14, 2, 'Part 2', 'Choose Two', 'Disadvantage of working outdoors (choice 2)', ['b', 'c'], 'B or C', 'Quiet/remote location (B) and difficult cold/windy weather (C).', [13, 14]),
  lq(15, 2, 'Part 2', 'Matching', 'Fresh food commercial manager', ['d'], 'D', 'Work hard, play hard — fast-paced and sociable environment.'),
  lq(16, 2, 'Part 2', 'Matching', 'Agronomist', ['f'], 'F', 'Good opportunities to move quickly up the career ladder.'),
  lq(17, 2, 'Part 2', 'Matching', 'Fresh produce buyer', ['a'], 'A', '12-month maternity cover contract (temporary).'),
  lq(18, 2, 'Part 2', 'Matching', 'Garden centre sales manager', ['h'], 'H', 'Visiting centres in the region (local travel).'),
  lq(19, 2, 'Part 2', 'Matching', 'Tree technician', ['c'], 'C', 'Might accept someone straight from a training course (experience not essential).'),
  lq(20, 2, 'Part 2', 'Matching', 'Farm worker', ['g'], 'G', 'Possibility of renting a small cottage on the estate.'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Experiment on sweeteners (choice 1)', ['c', 'd'], 'C or D', 'Large sample of people (C) and subjects unaware of which drink they had (D).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Experiment on sweeteners (choice 2)', ['c', 'd'], 'C or D', 'Large sample of people (C) and subjects unaware of which drink they had (D).', [21, 22]),
  lq(23, 3, 'Part 3', 'Choose Two', 'Problem measuring fat in nuts (choice 1)', ['c', 'e'], 'C or E', 'Should have ground nuts more finely (C) and scales may have been inaccurate (E).', [23, 24]),
  lq(24, 3, 'Part 3', 'Choose Two', 'Problem measuring fat in nuts (choice 2)', ['c', 'e'], 'C or E', 'Should have ground nuts more finely (C) and scales may have been inaccurate (E).', [23, 24]),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'Restaurants could reduce obesity if menus', ['c'], 'C', 'Put low-calorie items at the start and end of the menu.'),
  lq(26, 3, 'Part 3', 'Multiple Choice', 'Food manufacturers deliberately', ['a'], 'A', 'Make calorie counts on labels confusing.'),
  lq(27, 3, 'Part 3', 'Multiple Choice', 'Rosie says about exercise in England', ['b'], 'B', 'Most people report doing far more than motion sensors actually record.'),
  lq(28, 3, 'Part 3', 'Multiple Choice', 'Stairs in train station illustrate', ['a'], 'A', 'Minor environmental changes that influence behaviour.'),
  lq(29, 3, 'Part 3', 'Multiple Choice', 'Reference to exercise in presentation', ['a'], 'A', 'Leave it out to keep a narrow focus on nutrition.'),
  lq(30, 3, 'Part 3', 'Multiple Choice', 'What students will do next', ['c'], 'C', 'Decide what to include and its order before making slides.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Imagine someone like a ____ knitting', ['grandmother'], 'grandmother', 'We often picture an elderly person like a grandmother.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'A ____ ago knitting was expected to disappear', ['decade'], 'decade', 'During the previous decade it was predicted to vanish.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Buying more ____ for knitting', ['equipment'], 'equipment', 'Sales figures for knitting equipment are rising.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Support in times of ____ difficulty', ['economic'], 'economic', 'Helpful during economic hardship.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Requires only ____ skills', ['basic'], 'basic', 'The skills needed to start are quite basic.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Early knitted items were ____ in shape', ['round'], 'round', 'Most early garments produced were round rather than flat.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Needles made from wood and ____', ['bone'], 'bone', 'Hand-carved from wood and natural materials like bone.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Early yarns felt ____ to touch', ['rough'], 'rough', 'Early yarns were often very rough on the skin.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Own ____ of knitting', ['style'], 'style', 'Regional differences in style developed.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Looking after ____ while knitting', ['sheep'], 'sheep', 'People knitted while watching over sheep.'),
];


export const C16T3_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Junior Cycle Camp',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'JUNIOR CYCLE CAMP',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              items: [
                ['Charlie would be placed in Level 5.'],
                ['First of all, children at this level are taken to practise in a ', { q: 1 }, '.'],
              ],
            },
            {
              heading: 'Instructors & Classes',
              items: [
                ['Instructors wear ', { q: 2 }, ' shirts.'],
                ['A ', { q: 3 }, ' is required and training is given.'],
                ['Quiet times during the morning for a ', { q: 4 }, ' or a game.'],
                ['Classes are held even if there is ', { q: 5 }, '.'],
              ],
            },
            {
              heading: 'What to bring',
              items: [
                ['A change of clothing, a ', { q: 6 }, ', shoes (not sandals), and Charlie’s ', { q: 7 }, '.'],
              ],
            },
            {
              heading: 'Day 1 & Cost',
              items: [
                ['Arrive at 9.20 am. Before class, his ', { q: 8 }, ' will be checked.'],
                ['Then go to the ', { q: 9 }, ' to meet his class instructor.'],
                ['Cost: $', { q: 10 }, ' per week.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Agriculture & Horticulture Careers',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'choose_two',
          qRange: [11, 12],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO main advantages of working in agriculture and horticulture does Megan mention?',
          options: [
            { key: 'A', label: 'the active lifestyle' },
            { key: 'B', label: 'the above-average salaries' },
            { key: 'C', label: 'the flexible working opportunities' },
            { key: 'D', label: 'the opportunities for overseas travel' },
            { key: 'E', label: 'the chance to be in a natural environment' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [13, 14],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO disadvantages are likely for people working outdoors?',
          options: [
            { key: 'A', label: 'the increasing risk of accidents' },
            { key: 'B', label: 'being in a very quiet location' },
            { key: 'C', label: 'difficult weather conditions at times' },
            { key: 'D', label: 'the cost of housing' },
            { key: 'E', label: 'the level of physical fitness required' },
          ],
        },
        {
          type: 'match',
          title: 'Job opportunities',
          boxTitle: 'Information',
          instruction: 'Choose SIX answers from the box, A–H, next to Questions 15–20.',
          options: [
            { key: 'A', label: 'not a permanent job' },
            { key: 'B', label: 'involves leading a team' },
            { key: 'C', label: 'experience not essential' },
            { key: 'D', label: 'intensive work but also fun' },
            { key: 'E', label: 'chance to earn more through overtime' },
            { key: 'F', label: 'chance for rapid promotion' },
            { key: 'G', label: 'accommodation available' },
            { key: 'H', label: 'local travel involved' },
          ],
          items: [
            { q: 15, label: 'Fresh food commercial manager' },
            { q: 16, label: 'Agronomist' },
            { q: 17, label: 'Fresh produce buyer' },
            { q: 18, label: 'Garden centre sales manager' },
            { q: 19, label: 'Tree technician' },
            { q: 20, label: 'Farm worker' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Diet & Obesity Presentation (Adam & Rosie)',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO points does Adam make about his experiment on artificial sweeteners?',
          options: [
            { key: 'A', label: 'The results were what he had predicted.' },
            { key: 'B', label: 'The experiment was simple to set up.' },
            { key: 'C', label: 'A large sample of people was tested.' },
            { key: 'D', label: 'The subjects were unaware of what they were drinking.' },
            { key: 'E', label: 'The test was repeated several times for each person.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [23, 24],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO problems did Rosie have when measuring the fat content of nuts?',
          options: [
            { key: 'A', label: 'She used the wrong sort of nuts.' },
            { key: 'B', label: 'She used an unsuitable chemical.' },
            { key: 'C', label: 'She did not grind the nuts finely enough.' },
            { key: 'D', label: 'The information on the nut package was incorrect.' },
            { key: 'E', label: 'The weighing scales may have been unsuitable.' },
          ],
        },
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 25,
              prompt: 'Adam suggests that restaurants could reduce obesity if their menus',
              options: [
                { key: 'A', label: 'offered fewer options.' },
                { key: 'B', label: 'had more low-calorie foods.' },
                { key: 'C', label: 'were organised in a particular way.' },
              ],
            },
            {
              q: 26,
              prompt: 'The students agree that food manufacturers deliberately',
              options: [
                { key: 'A', label: 'make calorie counts hard to understand.' },
                { key: 'B', label: 'fail to provide accurate calorie counts.' },
                { key: 'C', label: 'use ineffective methods to reduce calories.' },
              ],
            },
            {
              q: 27,
              prompt: 'What does Rosie say about levels of exercise in England?',
              options: [
                { key: 'A', label: 'The amount recommended is much too low.' },
                { key: 'B', label: 'Most people overestimate how much they do.' },
                { key: 'C', label: 'Women now exercise more than they used to.' },
              ],
            },
            {
              q: 28,
              prompt: 'Adam refers to stairs in a train station to illustrate',
              options: [
                { key: 'A', label: "practical changes that can influence people's behaviour." },
                { key: 'B', label: 'methods of helping people with mobility problems.' },
                { key: 'C', label: 'ways of preventing accidents by controlling crowds.' },
              ],
            },
            {
              q: 29,
              prompt: 'What do they agree about including exercise in their presentation?',
              options: [
                { key: 'A', label: 'They should probably leave it out.' },
                { key: 'B', label: 'They need to do more research on it.' },
                { key: 'C', label: 'They should discuss this with their tutor.' },
              ],
            },
            {
              q: 30,
              prompt: 'What are the students going to do next?',
              options: [
                { key: 'A', label: 'prepare some slides for it' },
                { key: 'B', label: 'find out how long they have for it' },
                { key: 'C', label: 'decide on its content and organisation' },
              ],
            },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Hand Knitting',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Hand knitting',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Interest in knitting',
              items: [
                ['We imagine someone like a ', { q: 31 }, ' knitting.'],
                ['A ', { q: 32 }, ' ago, knitting was expected to disappear.'],
                ['People are buying more ', { q: 33 }, ' for knitting nowadays.'],
              ],
            },
            {
              heading: 'Benefits of knitting',
              items: [
                ['Gives support in times of ', { q: 34 }, ' difficulty.'],
                ['Requires only ', { q: 35 }, ' skills and little money to start.'],
              ],
            },
            {
              heading: 'Early knitting',
              items: [
                ['Findings show early knitted items to be ', { q: 36 }, ' in shape.'],
                ['First needles made of natural materials like wood and ', { q: 37 }, '.'],
                ['Early yarns felt ', { q: 38 }, ' to touch.'],
                ['Geographical areas had their own ', { q: 39 }, ' of knitting.'],
                ['Everyday tasks like looking after ', { q: 40 }, ' were done while knitting.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 16 GT · Test 3',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        "A magazine wants to include contributions from its readers for an article called 'The book that influenced me most'.",
      instructionLead: 'Write a letter to the editor of the magazine. In your letter:',
      bullets: [
        'describe what this book was about',
        'explain how this book influenced you',
        'say whether this book would be likely to influence other people',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder:
        "Dear Sir or Madam,\n\nI am writing to contribute to your upcoming article 'The book that influenced me most'...",
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt: 'Some people spend most of their lives living close to where they were born.',
      questions: ['What might be the reasons for this?', 'What are the advantages and disadvantages?'],
      placeholder:
        'Many people choose to remain near their hometown throughout their adult lives for family, financial, or cultural reasons...',
    },
  },
};
