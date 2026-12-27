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


export const C14T1_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Nationality: ____', ['canadian'], 'Canadian', 'The complainant Louise Taylor is Canadian.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Reason for visit: business (to buy antique ____)', ['furniture'], 'furniture', 'She is visiting on business to purchase antique furniture.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Current address: ____ Apartments (No 15)', ['park'], 'Park', 'She is staying at Park Apartments, No 15.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'a wallet containing approximately £____', ['250', '250 sterling', '£250'], '250 (sterling)', 'Approximately 250 sterling was inside the stolen wallet.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'a ____', ['phone'], 'phone', 'Her phone was also stolen along with the wallet.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Date of theft: ____', ['10th september', '10 september', 'september 10', 'september 10th'], '10(th) September', 'The theft occurred on 10th September.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Location: outside the ____ at about 4 pm', ['museum'], 'museum', 'The incident happened outside the museum around 4 pm.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'some boys asked for the ____ then ran off', ['time'], 'time', 'One group of boys distracted her by asking for the time.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'he was about 12, slim build with ____ hair', ['blond', 'blonde'], 'blond(e)', 'Both spellings "blond" and "blonde" are accepted.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Crime reference number allocated: ____', ['87954 82361', '8795482361'], '87954 82361', 'Spoken digits are 87954 82361.'),

  lq(11, 2, 'Part 2', 'Choose Two', 'First-week advice for apprentices (choice 1)', ['a', 'c'], 'A or C', 'The manager recommends getting to know colleagues (A) and asking plenty of questions (C).', [11, 12]),
  lq(12, 2, 'Part 2', 'Choose Two', 'First-week advice for apprentices (choice 2)', ['a', 'c'], 'A or C', 'The manager recommends getting to know colleagues (A) and asking plenty of questions (C).', [11, 12]),
  lq(13, 2, 'Part 2', 'Choose Two', 'Ways mentors assist apprentices (choice 1)', ['b', 'e'], 'B or E', 'Mentors support making career plans (B) and reviewing progress (E).', [13, 14]),
  lq(14, 2, 'Part 2', 'Choose Two', 'Ways mentors assist apprentices (choice 2)', ['b', 'e'], 'B or E', 'Mentors support making career plans (B) and reviewing progress (E).', [13, 14]),
  lq(15, 2, 'Part 2', 'Matching', 'Using the internet', ['b'], 'B', 'There are some restrictions on internet use at work.'),
  lq(16, 2, 'Part 2', 'Matching', 'Flexible working', ['b'], 'B', 'Flexible working is permitted under certain restrictions.'),
  lq(17, 2, 'Part 2', 'Matching', 'Booking holidays', ['c'], 'C', 'The stated policy means this action is against the rules.'),
  lq(18, 2, 'Part 2', 'Matching', 'Working overtime', ['a'], 'A', 'Working overtime is encouraged.'),
  lq(19, 2, 'Part 2', 'Matching', 'Wearing trainers', ['a'], 'A', 'Wearing trainers is encouraged according to the talk.'),
  lq(20, 2, 'Part 2', 'Matching', 'Bringing food to work', ['c'], 'C', 'Bringing food to work is against the rules.'),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'What surprised Carla and Rob about coastal cities?', ['b'], 'B', 'They were surprised that coastal cities include most of the largest cities worldwide.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'Rob notes building coastal cities near rivers', ['a'], 'A', 'Rivers may carry pollution straight into those cities.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'Mistake with 1950s Miami drainage channels', ['c'], 'C', 'They failed to account for future climate change effects.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'Immediate step Miami authorities should take', ['b'], 'B', 'They should fund a new flood prevention system immediately.'),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'Priority for international action', ['a'], 'A', 'They agree greater coordination of activities is the top priority.'),
  lq(26, 3, 'Part 3', 'Matching', 'Historical background', ['b'], 'B', 'They decide to keep the historical background short (B).'),
  lq(27, 3, 'Part 3', 'Matching', 'Geographical factors', ['a'], 'A', 'They plan to use visuals for geographical factors (A).'),
  lq(28, 3, 'Part 3', 'Matching', 'Past mistakes', ['f'], 'F', 'They will focus on a single example of past mistakes (F).'),
  lq(29, 3, 'Part 3', 'Matching', 'Future risks', ['g'], 'G', 'They will conduct online research for future risks (G).'),
  lq(30, 3, 'Part 3', 'Matching', 'International implications', ['c'], 'C', 'They plan to involve other students in discussing international implications (C).'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Growth in population and ____', ['industry'], 'industry', 'Demand is rising alongside expanding population and industry.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Waves supply a ____ renewable source', ['constant'], 'constant', 'Unlike intermittent sources, waves offer a constant supply.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Waves can move in any ____', ['direction'], 'direction', 'Unpredictable wave direction complicates turbine design.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Movement of sand on the ____ of the ocean', ['floor'], 'floor', 'Sand shifting along the ocean floor can be disrupted.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Tides are more ____ than waves', ['predictable'], 'predictable', 'Tidal cycles are far more predictable than ocean waves.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Planned lagoon inside a ____ at Swansea', ['bay'], 'bay', 'The Swansea scheme would sit within a bay.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Stored water released through ____', ['gates'], 'gates', 'Opening gates lets trapped water drive turbines in reverse.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'No ____ is required to operate it', ['fuel'], 'fuel', 'Tidal lagoons require no fuel input.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Expected to create many ____', ['jobs'], 'jobs', 'The project is expected to generate numerous jobs.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Could harm wildlife by disrupting ____', ['migration'], 'migration', 'Lagoons may interfere with fish and bird migration.'),
];


export const C14T1_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Crime Report Form',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Crime Report Form',
          instruction: 'Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Personal information',
              items: [
                ['Type of crime: theft · Name: Louise Taylor (Example)'],
                ['Nationality: ', { q: 1, placeholder: 'One word' }],
                ['Date of birth: 14 December 1977 · Occupation: interior designer'],
                ['Reason for visit: business (to buy antique ', { q: 2, placeholder: 'One word' }, ')'],
                ['Length of stay: two months'],
                ['Current address: ', { q: 3, placeholder: 'One word' }, ' Apartments (No 15)'],
              ],
            },
            {
              heading: 'Details of theft',
              items: [
                ['Items stolen: a wallet containing approximately £', { q: 4, placeholder: 'Number', width: 'sm' }],
                ['Also stolen: a ', { q: 5, placeholder: 'One word' }],
                ['Date of theft: ', { q: 6, placeholder: 'Date' }],
              ],
            },
            {
              heading: 'Possible time and place of theft',
              items: [
                ['Location: outside the ', { q: 7, placeholder: 'One word' }, ' at about 4 pm'],
                ['Some boys asked for the ', { q: 8, placeholder: 'One word' }, ' then ran off'],
                ['One wore a tiger T-shirt; about 12, slim build with ', { q: 9, placeholder: 'One word' }, ' hair'],
              ],
            },
            {
              heading: 'Crime reference number allocated',
              items: [['Reference number: ', { q: 10, placeholder: 'Number', width: 'lg' }]],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Induction talk for new apprentices',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'choose_two',
          qRange: [11, 12],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO pieces of first-week advice does the manager offer apprentices?',
          options: [
            { key: 'A', label: 'get to know colleagues' },
            { key: 'B', label: 'learn from any mistakes' },
            { key: 'C', label: 'ask lots of questions' },
            { key: 'D', label: 'react positively to feedback' },
            { key: 'E', label: 'enjoy new challenges' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [13, 14],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO areas does the manager say mentors help with?',
          options: [
            { key: 'A', label: 'confidence-building' },
            { key: 'B', label: 'making career plans' },
            { key: 'C', label: 'completing difficult tasks' },
            { key: 'D', label: 'making a weekly timetable' },
            { key: 'E', label: 'reviewing progress' },
          ],
        },
        {
          type: 'match',
          title: 'Company policy for apprentices',
          instruction: 'Write the correct letter, A, B or C, next to Questions 15–20.',
          options: [
            { key: 'A', label: 'It is encouraged.' },
            { key: 'B', label: 'There are some restrictions.' },
            { key: 'C', label: 'It is against the rules.' },
          ],
          items: [
            { q: 15, label: 'Using the internet' },
            { q: 16, label: 'Flexible working' },
            { q: 17, label: 'Booking holidays' },
            { q: 18, label: 'Working overtime' },
            { q: 19, label: 'Wearing trainers' },
            { q: 20, label: 'Bringing food to work' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Cities built by the sea',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'Carla and Rob were surprised to discover that coastal cities',
              options: [
                { key: 'A', label: "hold nearly half the world's population." },
                { key: 'B', label: "include most of the world's largest cities." },
                { key: 'C', label: 'expand twice as rapidly as inland cities.' },
              ],
            },
            {
              q: 22,
              prompt: 'According to Rob, locating coastal cities next to rivers',
              options: [
                { key: 'A', label: 'can carry pollution into those cities.' },
                { key: 'B', label: 'can shrink farmland available nearby.' },
                { key: 'C', label: 'can let industry spoil rural areas.' },
              ],
            },
            {
              q: 23,
              prompt: 'What flaw occurred in Miami’s 1950s drainage channels?',
              options: [
                { key: 'A', label: 'Too few channels were constructed.' },
                { key: 'B', label: 'Poor building materials were selected.' },
                { key: 'C', label: 'They did not factor in climate change impacts.' },
              ],
            },
            {
              q: 24,
              prompt: 'What immediate step do the students urge Miami authorities to take?',
              options: [
                { key: 'A', label: 'restore local ecosystems' },
                { key: 'B', label: 'fund a new flood prevention system' },
                { key: 'C', label: 'stop dumping waste into the sea' },
              ],
            },
            {
              q: 25,
              prompt: 'What priority do both students identify for international action?',
              options: [
                { key: 'A', label: 'stronger coordination of activities' },
                { key: 'B', label: 'wider sharing of information' },
                { key: 'C', label: 'agreeing on common policies' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Decisions about presentation sections',
          instruction: 'Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
          options: [
            { key: 'A', label: 'use visuals' },
            { key: 'B', label: 'keep it short' },
            { key: 'C', label: 'involve other students' },
            { key: 'D', label: 'check the information is accurate' },
            { key: 'E', label: 'provide a handout' },
            { key: 'F', label: 'focus on one example' },
            { key: 'G', label: 'do online research' },
          ],
          items: [
            { q: 26, label: 'Historical background' },
            { q: 27, label: 'Geographical factors' },
            { q: 28, label: 'Past mistakes' },
            { q: 29, label: 'Future risks' },
            { q: 30, label: 'International implications' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Marine renewable energy (ocean energy)',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Marine renewable energy (ocean energy)',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Introduction',
              items: [['Higher energy demand caused by population growth and ', { q: 31, placeholder: 'One word' }]],
            },
            {
              heading: 'Wave energy',
              items: [
                ['Advantage: waves offer a ', { q: 32, placeholder: 'One word' }, ' renewable energy source'],
                ['Problem: waves can travel in any ', { q: 33, placeholder: 'One word' }],
                ['Problem: shifting sand on the ', { q: 34, placeholder: 'One word' }, ' of the ocean may be disturbed'],
              ],
            },
            {
              heading: 'Tidal energy',
              items: [
                ['Tides are more ', { q: 35, placeholder: 'One word' }, ' than waves'],
                ['Swansea lagoon: constructed inside a ', { q: 36, placeholder: 'One word' }, ' with 16 turbines'],
                ['Trapped water escapes through ', { q: 37, placeholder: 'One word' }, ' to spin turbines in reverse'],
                ['Advantage: requires no ', { q: 38, placeholder: 'One word' }, ' to run'],
                ['Advantage: expected to generate many ', { q: 39, placeholder: 'One word' }],
                ['Problem: may disrupt bird/fish ', { q: 40, placeholder: 'One word' }, ' and trap silt'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 14 GT · Test 1',
    task1: {
      title: 'Writing Task 1',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You saw an advertisement in an Australian magazine seeking someone to live with a family for six months and care for their six-year-old child.',
      instructionLead: 'Write a letter to the parents. In your letter:',
      bullets: [
        'explain why you would like the job',
        'give details of why you would be a suitable person to employ',
        'say how you would spend your free time while you are in Australia',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder: 'Dear Sir or Madam,\n\nI am writing to apply for the live-in childcare position advertised in your recent magazine notice...',
    },
    task2: {
      title: 'Writing Task 2',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'The growth of online shopping will one day lead to all shops in towns and cities closing.\n\nDo you agree or disagree?',
      placeholder: 'As e-commerce expands rapidly, many wonder whether physical retail stores will eventually vanish from town centres...',
    },
  },
};
