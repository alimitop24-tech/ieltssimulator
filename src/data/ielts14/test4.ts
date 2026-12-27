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


export const C14T4_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Adelphi Room seated capacity: ____', ['85', 'eighty-five', 'eighty five'], '85', 'The Adelphi Room seats 85 diners.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'see the ____ in pots on the terrace', ['roses'], 'roses', 'Potted roses decorate the outdoor terrace.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'view of a group of ____', ['trees'], 'trees', 'The terrace overlooks a cluster of trees.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Carlton Room has a ____', ['stage'], 'stage', 'The Carlton Room includes a stage.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Master of Ceremonies can give a ____', ['speech'], 'speech', 'He can deliver a speech while guests eat.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'will provide ____ if problems occur', ['support'], 'support', 'He provides practical support if issues arise.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Accommodation in hotel rooms or ____', ['cabins'], 'cabins', 'Guests can stay in rooms or separate cabins.'),
  lq(8, 1, 'Part 1', 'Matching', 'outdoor swimming pool', ['c'], 'C', 'The outdoor pool is not available (C).'),
  lq(9, 1, 'Part 1', 'Matching', 'gym', ['a'], 'A', 'Gym access is included in room hire cost (A).'),
  lq(10, 1, 'Part 1', 'Matching', 'tennis courts', ['b'], 'B', 'Tennis courts are available at an extra charge (B).'),

  lq(11, 2, 'Part 2', 'Matching', 'dolphin watching', ['g'], 'G', 'Dolphin watching is fully booked today (G).'),
  lq(12, 2, 'Part 2', 'Matching', 'forest walk', ['d'], 'D', 'Food is included on the forest walk (D).'),
  lq(13, 2, 'Part 2', 'Matching', 'cycle trip', ['a'], 'A', 'The cycle trip route is all downhill (A).'),
  lq(14, 2, 'Part 2', 'Matching', 'local craft tour', ['e'], 'E', 'There is no charge for the craft tour (E).'),
  lq(15, 2, 'Part 2', 'Matching', 'observatory trip', ['f'], 'F', 'Swimming is possible on that outing (F).'),
  lq(16, 2, 'Part 2', 'Matching', 'horse riding', ['b'], 'B', 'Horse riding is suitable for beginners (B).'),
  lq(17, 2, 'Part 2', 'Choose Two', 'Musical Favourites facts (choice 1)', ['b', 'd'], 'B or D', 'Advance booking is required (B) and guests can meet performers (D).', [17, 18]),
  lq(18, 2, 'Part 2', 'Choose Two', 'Musical Favourites facts (choice 2)', ['b', 'd'], 'B or D', 'Advance booking is required (B) and guests can meet performers (D).', [17, 18]),
  lq(19, 2, 'Part 2', 'Choose Two', 'Castle Feast facts (choice 1)', ['a', 'd'], 'A or D', 'Dancing follows the meal (A) and knives/forks are not used (D).', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'Castle Feast facts (choice 2)', ['a', 'd'], 'A or D', 'Dancing follows the meal (A) and knives/forks are not used (D).', [19, 20]),

  lq(21, 3, 'Part 3', 'Multiple Choice', "What interests Trevor about children's literature's purpose?", ['a'], 'A', 'Authors may not realise what values they pass on.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'Effect of the module on Trevor', ['c'], 'C', 'It prompted him to start writing children’s stories.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'Why Stephanie likes the Pictures module', ['a'], 'A', 'She aims to become an illustrator.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'Agreement about comics', ['b'], 'B', 'Both agree comics hold potential educational value.'),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'What surprised Trevor about gendered books', ['b'], 'B', 'He was surprised how few targeted both boys and girls.'),
  lq(26, 3, 'Part 3', 'Matching', "Perrault's fairy tales", ['f'], 'F', 'Started a new genre (F).'),
  lq(27, 3, 'Part 3', 'Matching', 'The Swiss Family Robinson', ['e'], 'E', 'Original title refers to another book (E).'),
  lq(28, 3, 'Part 3', 'Matching', 'The Nutcracker and The Mouse King', ['c'], 'C', 'Inspired a work in another art form (C).'),
  lq(29, 3, 'Part 3', 'Matching', 'The Lord of the Rings', ['b'], 'B', 'Described as hard to read (B).'),
  lq(30, 3, 'Part 3', 'Matching', 'War Horse', ['g'], 'G', 'Noted for its unlikely topic (G).'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Semicircle of stones around a ____', ['spring'], 'spring', 'Large stones encircled a fresh-water spring.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Research into structures, ____ and remains', ['tools'], 'tools', 'Teams examined buildings, tools, and human remains.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Used in oil industry to create ____', ['maps'], 'maps', 'Traditional AUVs helped produce seabed maps.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Problems: expensive and ____', ['heavy'], 'heavy', 'Older models were costly and heavy.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Architectural pieces carved from ____', ['marble'], 'marble', 'Wrecks carried marble architectural elements.'),
  lq(36, 4, 'Part 4', 'Note Completion', '____ used for short-range underwater comms', ['light'], 'light', 'Light transmits data short distances underwater.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Relay data to an AUV with better ____', ['camera', 'cameras'], 'camera(s)', 'Both singular and plural camera(s) are accepted.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Wreck carrying ____ supplies', ['medical'], 'medical', 'One vessel carried medical cargo.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Tablets possibly for cleaning ____', ['eyes'], 'eyes', 'Ancient tablets may have been used for treating eyes.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Containers of olive oil or ____', ['wine'], 'wine', 'Other vessels transported olive oil or wine.'),
];


export const C14T4_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Enquiry about booking hotel room for event',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Hotel Event Enquiry',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Rooms',
              items: [
                ['Adelphi Room — seated diners: ', { q: 1, placeholder: 'Number', width: 'sm' }],
                ['Gallery for musicians; potted ', { q: 2, placeholder: 'One word' }, ' on the terrace'],
                ['Terrace overlooks a group of ', { q: 3, placeholder: 'One word' }],
                ['Carlton Room — 110 diners; includes a ', { q: 4, placeholder: 'One word' }, ' and lake view'],
              ],
            },
            {
              heading: 'Options & accommodation',
              items: [
                ['Master of Ceremonies: delivers a ', { q: 5, placeholder: 'One word' }, ' during dinner'],
                ['Provides ', { q: 6, placeholder: 'One word' }, ' if problems occur'],
                ['Stay in hotel rooms or ', { q: 7, placeholder: 'One word' }],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Hotel facilities availability',
          instruction: 'Choose the correct letter, A, B or C, next to Questions 8–10.',
          options: [
            { key: 'A', label: 'included in cost of hiring room' },
            { key: 'B', label: 'available at extra charge' },
            { key: 'C', label: 'not available' },
          ],
          items: [
            { q: 8, label: 'outdoor swimming pool' },
            { q: 9, label: 'gym' },
            { q: 10, label: 'tennis courts' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Excursions and evening entertainment',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'match',
          title: 'Information about excursions',
          instruction: 'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 11–16.',
          options: [
            { key: 'A', label: 'all downhill' },
            { key: 'B', label: 'suitable for beginners' },
            { key: 'C', label: 'only in good weather' },
            { key: 'D', label: 'food included' },
            { key: 'E', label: 'no charge' },
            { key: 'F', label: 'swimming possible' },
            { key: 'G', label: 'fully booked today' },
            { key: 'H', label: 'transport not included' },
          ],
          items: [
            { q: 11, label: 'dolphin watching' },
            { q: 12, label: 'forest walk' },
            { q: 13, label: 'cycle trip' },
            { q: 14, label: 'local craft tour' },
            { q: 15, label: 'observatory trip' },
            { q: 16, label: 'horse riding' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [17, 18],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO details apply to Musical Favourites?',
          options: [
            { key: 'A', label: 'Drinks cost extra.' },
            { key: 'B', label: 'Advance booking is required.' },
            { key: 'C', label: 'Pair tickets get a discount.' },
            { key: 'D', label: 'You can meet the performers.' },
            { key: 'E', label: 'Audience members join the show.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO details apply to the Castle Feast?',
          options: [
            { key: 'A', label: 'Dancing follows dinner.' },
            { key: 'B', label: 'A menu choice is offered.' },
            { key: 'C', label: 'Guests wear historic costumes.' },
            { key: 'D', label: 'Cutlery is not used.' },
            { key: 'E', label: 'Horse races entertain guests.' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: "Children's literature course",
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: "What interests Trevor about children's literature's purpose?",
              options: [
                { key: 'A', label: 'authors may unintentionally teach values' },
                { key: 'B', label: 'stories entertain and educate simultaneously' },
                { key: 'C', label: 'adults expect imitation of characters' },
              ],
            },
            {
              q: 22,
              prompt: 'How did the module influence Trevor?',
              options: [
                { key: 'A', label: 'He reviewed stories read by his niece.' },
                { key: 'B', label: 'He questioned popularity vs quality.' },
                { key: 'C', label: "He began writing children's stories." },
              ],
            },
            {
              q: 23,
              prompt: 'Why does Stephanie like the Pictures module?',
              options: [
                { key: 'A', label: 'She plans to become an illustrator.' },
                { key: 'B', label: 'She recalls childhood illustrations fondly.' },
                { key: 'C', label: 'She ranks pictures above words.' },
              ],
            },
            {
              q: 24,
              prompt: 'What do both students agree about comics?',
              options: [
                { key: 'A', label: 'They are inferior to novels.' },
                { key: 'B', label: 'They can serve a useful purpose.' },
                { key: 'C', label: 'They stifle imagination.' },
              ],
            },
            {
              q: 25,
              prompt: 'What surprised Trevor about books aimed at boys or girls?',
              options: [
                { key: 'A', label: 'how long the divide went unquestioned' },
                { key: 'B', label: 'how few targeted both genders' },
                { key: 'C', label: 'how many crossed over in popularity' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Comments about classic stories',
          instruction: 'Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
          options: [
            { key: 'A', label: 'translated into many languages' },
            { key: 'B', label: 'hard to read' },
            { key: 'C', label: 'inspired another art form' },
            { key: 'D', label: "outsold the author's other books" },
            { key: 'E', label: 'original title references another book' },
            { key: 'F', label: 'started a new genre' },
            { key: 'G', label: 'unlikely topic' },
          ],
          items: [
            { q: 26, label: "Perrault's fairy tales" },
            { q: 27, label: 'The Swiss Family Robinson' },
            { q: 28, label: 'The Nutcracker and The Mouse King' },
            { q: 29, label: 'The Lord of the Rings' },
            { q: 30, label: 'War Horse' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'The hunt for sunken settlements and ancient shipwrecks',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Sunken settlements and ancient shipwrecks',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Atlit-Yam',
              items: [
                ['Semicircle of large stones around a ', { q: 31, placeholder: 'One word' }],
                ['Investigations examined structures, ', { q: 32, placeholder: 'One word' }, ', and human remains'],
              ],
            },
            {
              heading: 'Autonomous Underwater Vehicles (AUVs)',
              items: [
                ['Earlier oil-industry models created seabed ', { q: 33, placeholder: 'One word' }],
                ['Drawbacks: costly and ', { q: 34, placeholder: 'One word' }],
                ['Sicily test wrecks carried architectural parts made of ', { q: 35, placeholder: 'One word' }],
                ['Short-range underwater comms use ', { q: 36, placeholder: 'One word' }],
                ['Data relayed to units with superior ', { q: 37, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Gulf of Baratti planned study',
              items: [
                ['Ship carrying ', { q: 38, placeholder: 'One word' }, ' supplies; tablets perhaps cleaned ', { q: 39, placeholder: 'One word' }],
                ['Other ships transported olive oil or ', { q: 40, placeholder: 'One word' }],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 14 GT · Test 4',
    task1: {
      title: 'Writing Task 1',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You recently attended a concert and were impressed by one of the singers, and you would like to share your thoughts with him.',
      instructionLead: 'Write a letter to the singer. In your letter:',
      bullets: [
        'say how you feel about his performance',
        'give details of your musical activities',
        'explain how you would like him to help you with your musical activities',
      ],
      salutation: 'Dear ...,',
      placeholder: 'Dear ...,\n\nI attended your concert last weekend and wanted to let you know how much I enjoyed your performance...',
    },
    task2: {
      title: 'Writing Task 2',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'Many people work long hours, leaving very little time for leisure activities.\n\nDoes this situation have more advantages or more disadvantages?',
      placeholder: 'In many modern economies, long working hours have steadily squeezed the time available for rest and hobbies...',
    },
  },
};
