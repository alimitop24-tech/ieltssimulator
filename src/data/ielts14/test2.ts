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
  explanation: string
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
});


export const C14T2_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Contact phone: ____', ['219 442 9785', '2194429785'], '219 442 9785', 'The patient gives 219 442 9785 as her contact number.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Date of birth: ____, 1992', ['10th october', '10 october', 'october 10', 'october 10th'], '10(th) October', 'Her date of birth is 10th October 1992.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Occupation: works as a ____', ['manager'], 'manager', 'She works as a manager.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Insurance company: ____ Life Insurance', ['cawley'], 'Cawley', 'The insurer is spelled C-A-W-L-E-Y.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Type of problem: pain in her left ____', ['knee'], 'knee', 'She complains of pain in her left knee.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'When it began: ____ ago', ['3 weeks', 'three weeks'], '3 weeks', 'The pain started roughly 3 weeks ago.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'belongs to a ____ club', ['tennis'], 'tennis', 'She belongs to a local tennis club.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'goes ____ regularly', ['running'], 'running', 'She also goes running regularly.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'injured her ____ last year', ['shoulder'], 'shoulder', 'Her prior injury was to her shoulder.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'no regular medication apart from ____', ['vitamins'], 'vitamins', 'She only takes vitamins regularly.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Before Queen Elizabeth I visited in 1576', ['b'], 'B', 'A new building was constructed specifically for her visit.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'In 1982, the castle was sold to', ['c'], 'C', 'An entertainment company purchased the castle in 1982.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'In some rooms, visitors can', ['c'], 'C', 'Moving and talking models of historical figures appear in several rooms.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'In the castle park, visitors can', ['b'], 'B', 'Visitors can view an art exhibition in the park.'),
  lq(15, 2, 'Part 2', 'Multiple Choice', 'At the end of the visit, the group will have', ['a'], 'A', 'Afternoon tea is arranged in the conservatory.'),
  lq(16, 2, 'Part 2', 'Map Labelling', 'Starting point for walking the walls', ['h'], 'H', 'Marker H sits right beside the South gate entry path.'),
  lq(17, 2, 'Part 2', 'Map Labelling', 'Bow and arrow display', ['d'], 'D', 'Marker D lies west of the castle walls inside the river bend.'),
  lq(18, 2, 'Part 2', 'Map Labelling', 'Hunting birds display', ['f'], 'F', 'Marker F is outside the east wall along the eastern path.'),
  lq(19, 2, 'Part 2', 'Map Labelling', 'Traditional dancing', ['a'], 'A', 'Marker A sits across the river in the north-east corner.'),
  lq(20, 2, 'Part 2', 'Map Labelling', 'Shop', ['e'], 'E', 'Marker E sits inside the south-west curve of the castle walls.'),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'How Rosie and Martin open their presentation', ['b'], 'B', 'They plan to start with a timeline showing when woolly mammoths lived.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'What surprised researchers about the mammoth tooth', ['c'], 'C', 'It proved younger than mammoth remains discovered elsewhere.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'What the animated diagram illustrates', ['a'], 'A', 'It demonstrates how mammoths became isolated on St Paul’s Island.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'What Martin calls unusual about the extinction date', ['a'], 'A', 'He highlights how remarkably exact the extinction date is.'),
  lq(25, 3, 'Part 3', 'Matching', 'Introduction', ['e'], 'E', 'They decide to make detailed notes (E).'),
  lq(26, 3, 'Part 3', 'Matching', 'Discovery of the mammoth tooth', ['d'], 'D', 'They will contact one of the researchers (D).'),
  lq(27, 3, 'Part 3', 'Matching', 'Initial questions asked by researchers', ['a'], 'A', 'They aim to make this section more interactive (A).'),
  lq(28, 3, 'Part 3', 'Matching', 'Further research on the island', ['h'], 'H', 'They need to organise the content more clearly (H).'),
  lq(29, 3, 'Part 3', 'Matching', 'Findings and possible explanations', ['g'], 'G', 'They will check the timing (G).'),
  lq(30, 3, 'Part 3', 'Matching', 'Relevance to the present day', ['c'], 'C', 'They plan to add personal opinions (C).'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Ancient cultures invented ____ and ceremonies', ['dances'], 'dances', 'Dances and ceremonies aimed to appease weather gods.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Observe the sky to ensure their ____', ['survival'], 'survival', 'Interpreting weather signs was vital for survival.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Babylonians forecast using phenomena such as ____', ['clouds'], 'clouds', 'Babylonian forecasts around 650 BC observed clouds.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Chinese calendar made up of weather-linked ____', ['festivals'], 'festivals', 'The calendar grouped the year around weather-related festivals.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Aristotle described haloes and ____', ['comets'], 'comets', 'He wrote about atmospheric haloes as well as comets.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Proverbs about the colour of the ____', ['sky'], 'sky', 'Traditional sayings interpreted the colour of the sky.'),
  lq(37, 4, 'Part 4', 'Note Completion', '15th-century scientists recognised value of ____', ['instruments'], 'instruments', 'Scientists began valuing measuring instruments.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Galileo invented the ____', ['thermometer'], 'thermometer', 'Galileo is credited with inventing the thermometer.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Franklin identified movement of ____', ['storms'], 'storms', 'Benjamin Franklin mapped how storms travel.'),
  lq(40, 4, 'Part 4', 'Note Completion', '19th-century weather data sent via ____', ['telegraph'], 'telegraph', 'The telegraph let stations pool data rapidly in one place.'),
];


export const C14T2_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Total Health Clinic',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Total Health Clinic — Patient Details',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Personal information',
              items: [
                ['Name: Julie Anne Garcia (Example)'],
                ['Contact phone: ', { q: 1, placeholder: 'Number', width: 'lg' }],
                ['Date of birth: ', { q: 2, placeholder: 'Day Month' }, ', 1992'],
                ['Occupation: works as a ', { q: 3, placeholder: 'One word' }],
                ['Insurance company: ', { q: 4, placeholder: 'One word' }, ' Life Insurance'],
              ],
            },
            {
              heading: 'Details of the problem',
              items: [
                ['Type of problem: pain in her left ', { q: 5, placeholder: 'One word' }],
                ['When it began: ', { q: 6, placeholder: 'Duration' }, ' ago'],
                ['Action taken: painkillers and ice'],
              ],
            },
            {
              heading: 'Other information',
              items: [
                ['Sports: belongs to a ', { q: 7, placeholder: 'One word' }, ' club'],
                ['Goes ', { q: 8, placeholder: 'One word' }, ' regularly'],
                ['Medical history: injured her ', { q: 9, placeholder: 'One word' }, ' last year; no allergies'],
                ['No regular medication apart from ', { q: 10, placeholder: 'One word' }],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Visit to Branley Castle',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'Before Queen Elizabeth I visited the castle in 1576,',
              options: [
                { key: 'A', label: 'guest rooms were repaired.' },
                { key: 'B', label: 'a new building was put up for her.' },
                { key: 'C', label: 'fire damage in the main hall was fixed.' },
              ],
            },
            {
              q: 12,
              prompt: 'In 1982, the castle was purchased by',
              options: [
                { key: 'A', label: 'the government.' },
                { key: 'B', label: 'the Fenys family.' },
                { key: 'C', label: 'an entertainment company.' },
              ],
            },
            {
              q: 13,
              prompt: 'Inside certain rooms, visitors can',
              options: [
                { key: 'A', label: 'talk to historians.' },
                { key: 'B', label: 'meet costumed actors.' },
                { key: 'C', label: 'watch moving, speaking historical models.' },
              ],
            },
            {
              q: 14,
              prompt: 'Within the castle park, visitors can',
              options: [
                { key: 'A', label: 'view an 800-year-old tree.' },
                { key: 'B', label: 'attend an art exhibition.' },
                { key: 'C', label: 'explore a small zoo.' },
              ],
            },
            {
              q: 15,
              prompt: 'To finish the trip, the group will have',
              options: [
                { key: 'A', label: 'afternoon tea in the conservatory.' },
                { key: 'B', label: 'a meeting with the owners.' },
                { key: 'C', label: 'a photo on the Great Staircase.' },
              ],
            },
          ],
        },
        {
          type: 'map',
          title: 'Questions 16–20 · Branley Castle Plan',
          instruction: 'Label the plan below. Write the correct letter, A–H, next to Questions 16–20.',
          variant: 'branleyCastle',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          items: [
            { q: 16, label: 'Starting point for walking the walls' },
            { q: 17, label: 'Bow and arrow display' },
            { q: 18, label: 'Hunting birds display' },
            { q: 19, label: 'Traditional dancing' },
            { q: 20, label: 'Shop' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: "Woolly mammoths on St Paul's Island",
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'How will Rosie and Martin open their presentation?',
              options: [
                { key: 'A', label: 'a drawing showing mammoths in their habitat' },
                { key: 'B', label: 'a timeline showing when mammoths lived' },
                { key: 'C', label: 'a short video clip on mammoths' },
              ],
            },
            {
              q: 22,
              prompt: "What surprised researchers about Graham's mammoth tooth?",
              options: [
                { key: 'A', label: 'It remained fixed inside a jawbone.' },
                { key: 'B', label: 'It belonged to an unknown species.' },
                { key: 'C', label: 'It was younger than remains found elsewhere.' },
              ],
            },
            {
              q: 23,
              prompt: 'The animated diagram will show how the mammoths',
              options: [
                { key: 'A', label: 'became cut off on the island.' },
                { key: 'B', label: 'spread outward to other regions.' },
                { key: 'C', label: 'lived alongside other species.' },
              ],
            },
            {
              q: 24,
              prompt: 'What does Martin find unusual about the island extinction date?',
              options: [
                { key: 'A', label: 'how exact it is' },
                { key: 'B', label: 'how early it is' },
                { key: 'C', label: 'how it was calculated' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Actions for each presentation section',
          instruction: 'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.',
          options: [
            { key: 'A', label: 'make it more interactive' },
            { key: 'B', label: 'reduce visual input' },
            { key: 'C', label: 'add personal opinions' },
            { key: 'D', label: 'contact one of the researchers' },
            { key: 'E', label: 'make detailed notes' },
            { key: 'F', label: 'find information online' },
            { key: 'G', label: 'check timing' },
            { key: 'H', label: 'organise the content more clearly' },
          ],
          items: [
            { q: 25, label: 'Introduction' },
            { q: 26, label: 'Discovery of the mammoth tooth' },
            { q: 27, label: 'Initial questions asked by the researchers' },
            { q: 28, label: 'Further research carried out on the island' },
            { q: 29, label: 'Findings and possible explanations' },
            { q: 30, label: 'Relevance to the present day' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'The history of weather forecasting',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'The history of weather forecasting',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Ancient cultures',
              items: [
                ['Invented ', { q: 31, placeholder: 'One word' }, ' and ceremonies to appease weather gods'],
                ['Observed the sky to ensure their ', { q: 32, placeholder: 'One word' }],
                ['Babylonians (~650 BC) used signs such as ', { q: 33, placeholder: 'One word' }],
                ['Chinese (~300 BC) linked calendars to weather ', { q: 34, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Ancient Greeks & Middle Ages',
              items: [
                ['Aristotle described haloes and ', { q: 35, placeholder: 'One word' }],
                ['Proverbs interpreted the colour of the ', { q: 36, placeholder: 'One word' }],
              ],
            },
            {
              heading: '15th–19th centuries',
              items: [
                ['15th c.: value of measuring ', { q: 37, placeholder: 'One word' }, ' recognised'],
                ['Galileo invented the ', { q: 38, placeholder: 'One word' }],
                ['18th c.: Franklin tracked movement of ', { q: 39, placeholder: 'One word' }],
                ['19th c.: reports pooled using the ', { q: 40, placeholder: 'One word' }],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 14 GT · Test 2',
    task1: {
      title: 'Writing Task 1',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You recently read an international travel magazine article that included inaccurate facts about your town.',
      instructionLead: 'Write a letter to the editor. In your letter:',
      bullets: [
        'correct the information in the article',
        'explain why it is important for the magazine to give correct information',
        'suggest what the magazine should do about this situation',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder: 'Dear Sir or Madam,\n\nI am writing regarding the article about my town published in your latest issue...',
    },
    task2: {
      title: 'Writing Task 2',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        "Some people think it's better to choose friends who always have the same opinions as them. Other people believe it's good to have friends who sometimes disagree with them.\n\nDiscuss both these views and give your own opinion.",
      placeholder: 'Friendships play a vital role in life, yet people differ on whether sharing identical views makes relationships stronger...',
    },
  },
};
