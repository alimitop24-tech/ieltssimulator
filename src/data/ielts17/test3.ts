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


export const C17T3_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Includes a visit to a ____ park', ['family'], 'family', 'The holiday package includes a trip to a family-friendly activity park.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Need to be fairly ____', ['fit'], 'fit', 'Surfing requires reasonable stamina, so guests need to be fairly fit.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Accommodation: good standard of ____', ['hotels'], 'hotels', 'West Coast tours arrange stays in good-standard local hotels.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Best beach: ____', ['carrowniskey'], 'Carrowniskey', 'Carrowniskey Beach is recommended as the best spot for surfing.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Surfboards can be hired per day or per ____', ['week'], 'week', 'Boards and wetsuits can be rented daily or by the week.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Good for beginners: sheltered ____', ['bay'], 'bay', 'A sheltered bay makes conditions much safer for first-time surfers.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Best month for warm water: ____', ['september'], 'September', 'Sea temperatures reach their warmest in September.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Price per day for board and wetsuit: €____', ['19', 'nineteen', '€19'], '19', 'Equipment hire costs €19 per day including wetsuit and board.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Group lesson lasts for ____ minutes', ['30', 'thirty'], '30', 'Introductory group briefings and safety sessions run 30 minutes.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Recommended to wear wetsuit ____', ['boots'], 'boots', 'Surfing boots are recommended to protect feet on stony areas.'),

  lq(11, 2, 'Part 2', 'Choose Two', 'Facts about the extended hours childcare service (choice 1)', ['b', 'e'], 'B or E', 'More children attend after school than before school (B), and capacity is capped at 70 children (E).', [11, 12]),
  lq(12, 2, 'Part 2', 'Choose Two', 'Facts about the extended hours childcare service (choice 2)', ['b', 'e'], 'B or E', 'More children attend after school than before school (B), and capacity is capped at 70 children (E).', [11, 12]),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Cost for a complete afternoon session', ['c'], 'C', 'From school finish until 6 p.m., the full afternoon session costs £7.20.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'What the manager says about food', ['c'], 'C', 'Children who stay past late afternoon are served a proper meal at 5 p.m.'),
  lq(15, 2, 'Part 2', 'Multiple Choice', 'What is different about arrangements in the school holidays?', ['a'], 'A', 'During school holidays, children from other local schools are welcome to attend.'),
  lq(16, 2, 'Part 2', 'Matching', 'Spanish', ['e'], 'E', 'Spanish club carries a small extra charge for the external tutor.'),
  lq(17, 2, 'Part 2', 'Matching', 'Music', ['d'], 'D', 'Music relies on parents coming in to help supervise practice.'),
  lq(18, 2, 'Part 2', 'Matching', 'Painting', ['g'], 'G', 'Painting sessions were introduced directly because children asked for them.'),
  lq(19, 2, 'Part 2', 'Matching', 'Yoga', ['f'], 'F', 'Yoga is a brand-new class added to this term’s timetable.'),
  lq(20, 2, 'Part 2', 'Matching', 'Cooking', ['c'], 'C', 'For safety around ovens, cooking is limited to children over eight.'),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'Holly chose Orion Stadium because', ['b'], 'B', 'Most of the stadium events take place outdoors, which Holly prefers.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'Aspect of safety Dr Green emphasises most', ['a'], 'A', 'Dr Green stresses preventing excited children from wandering outside the stadium.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'What Dr Green says about the spectators', ['a'], 'A', 'Parents and fans along the trackside can be surprisingly difficult to manage.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'What affected the schedule in the past?', ['b'], 'B', 'A runner suffered an injury mid-event, delaying the timetable.'),
  lq(25, 3, 'Part 3', 'Matching', 'Communication', ['c'], 'C', 'Dr Green notes wearing smart attire immediately strengthens first impressions.'),
  lq(26, 3, 'Part 3', 'Matching', 'Organisation', ['a'], 'A', 'Good organisers stay flexible when timetables shift unexpectedly.'),
  lq(27, 3, 'Part 3', 'Matching', 'Time management', ['d'], 'D', 'Staying calm and hiding stress or emotions keeps schedules running smoothly.'),
  lq(28, 3, 'Part 3', 'Matching', 'Creativity', ['b'], 'B', 'Creative thinking often shows up in carefully planned minor details.'),
  lq(29, 3, 'Part 3', 'Matching', 'Leadership', ['f'], 'F', 'Confident leaders trust their own judgement under pressure.'),
  lq(30, 3, 'Part 3', 'Matching', 'Networking', ['h'], 'H', 'Building contacts now helps open future career opportunities.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Thought swallows hibernated in ____ at the bottom of ponds', ['mud'], 'mud', 'Ancient writers believed swallows buried themselves in pond mud all winter.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Aristotle thought one bird transformed its ____ into another species', ['feathers'], 'feathers', 'Aristotle believed summer birds shed feathers and became winter species.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Birds changed colour or body ____ seasonally', ['shape'], 'shape', 'He claimed changes in plumage and overall shape explained vanishing species.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Morton suggested storks flew to the ____ for winter', ['moon'], 'moon', 'Charles Morton famously proposed migrating birds flew all the way to the moon.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'German arrow-stork had a spear lodged in its ____', ['neck'], 'neck', 'An African spear pierced through the stork’s neck proved long-distance migration.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Provided tangible ____ of seasonal travel', ['evidence'], 'evidence', 'The shot stork gave Europeans their first hard physical evidence.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Bird ringing helped track exact winter ____', ['destinations'], 'destinations', 'Leg rings revealed the exact winter destinations reached by migrating birds.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Tiny geolocators track journeys across vast ____', ['oceans'], 'oceans', 'Modern trackers record nonstop flights crossing entire oceans.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Data supports habitat conservation and population ____', ['recovery'], 'recovery', 'Tracking identifies vital stopover sites needed for species recovery.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Findings compiled into an international migration ____', ['atlas'], 'atlas', 'Researchers pooled European ringing data to publish a digital migration atlas.'),
];


export const C17T3_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Advice on Surfing Holidays',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Advice on surfing holidays',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Jack’s advice',
              items: [
                ['Recommends surfing for ', { q: 1 }, ' holidays in the summer'],
                ['Need to be quite ', { q: 2 }],
              ],
            },
            {
              heading: 'Irish surfing locations',
              items: [
                ['County Clare — Lahinch has some good quality ', { q: 3 }, ' and surf schools'],
                ['There are famous cliffs nearby'],
                ['County Mayo — good surf school at ', { q: 4 }, ' beach'],
                ['Surf camp lasts for one ', { q: 5 }],
                ['Can also explore the local ', { q: 6 }, ' by kayak'],
              ],
            },
            {
              heading: 'Weather & Cost',
              items: [
                ['Best month to go: ', { q: 7 }],
                ['Average temperature in summer: approx. ', { q: 8 }, '°C'],
                ['Wetsuit and surfboard: ', { q: 9 }, ' euros per day'],
                ['Also advisable to hire ', { q: 10 }, ' for warmth'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: "School's Extended Hours Childcare Service",
      questionRange: [11, 20],
      blocks: [
        {
          type: 'choose_two',
          qRange: [11, 12],
          instruction: 'Choose TWO letters, A–E.',
          prompt: "Which TWO facts are given about the school's extended hours childcare service?",
          options: [
            { key: 'A', label: 'It started recently.' },
            { key: 'B', label: 'More children attend after school than before school.' },
            { key: 'C', label: 'An average of 50 children attend in the mornings.' },
            { key: 'D', label: 'A child cannot attend both the before and after school sessions.' },
            { key: 'E', label: 'The maximum number of children who can attend is 70.' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 13–15',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 13,
              prompt: 'How much does childcare cost for a complete afternoon session per child?',
              options: [
                { key: 'A', label: '£3.50' },
                { key: 'B', label: '£5.70' },
                { key: 'C', label: '£7.20' },
              ],
            },
            {
              q: 14,
              prompt: 'What does the manager say about food?',
              options: [
                { key: 'A', label: 'Children with allergies are given special meals.' },
                { key: 'B', label: 'Children may bring their own food from home.' },
                { key: 'C', label: 'Children are given a proper meal at 5 p.m.' },
              ],
            },
            {
              q: 15,
              prompt: 'What is different about arrangements in the school holidays?',
              options: [
                { key: 'A', label: 'Children from other schools can attend.' },
                { key: 'B', label: 'Older children can attend.' },
                { key: 'C', label: 'A greater variety of activities is offered.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 16–20 · Club activities',
          boxTitle: 'Information',
          instruction: 'What information is given about each of the following activities on offer? Choose FIVE answers from the box, A–G.',
          options: [
            { key: 'A', label: 'has limited availability' },
            { key: 'B', label: 'is no longer available' },
            { key: 'C', label: 'is for over 8s only' },
            { key: 'D', label: 'requires help from parents' },
            { key: 'E', label: 'involves an additional fee' },
            { key: 'F', label: 'is a new activity' },
            { key: 'G', label: 'was requested by the children' },
          ],
          items: [
            { q: 16, label: 'Spanish' },
            { q: 17, label: 'Music' },
            { q: 18, label: 'Painting' },
            { q: 19, label: 'Yoga' },
            { q: 20, label: 'Cooking' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: "Holly's Work Placement Tutorial",
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 21–24',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'Holly has chosen the Orion Stadium placement because',
              options: [
                { key: 'A', label: 'it involves children.' },
                { key: 'B', label: 'it is outdoors.' },
                { key: 'C', label: 'it sounds like fun.' },
              ],
            },
            {
              q: 22,
              prompt: 'Which aspect of safety does Dr Green emphasise most?',
              options: [
                { key: 'A', label: 'ensuring children stay in the stadium' },
                { key: 'B', label: 'checking the equipment children will use' },
                { key: 'C', label: 'removing obstacles in changing rooms' },
              ],
            },
            {
              q: 23,
              prompt: 'What does Dr Green say about the spectators?',
              options: [
                { key: 'A', label: 'They can be hard to manage.' },
                { key: 'B', label: 'They make useful volunteers.' },
                { key: 'C', label: 'They shouldn’t take photographs.' },
              ],
            },
            {
              q: 24,
              prompt: 'What has affected the schedule in the past?',
              options: [
                { key: 'A', label: 'bad weather' },
                { key: 'B', label: 'an injury' },
                { key: 'C', label: 'extra time' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 25–30 · Events management skills',
          boxTitle: 'Important aspects',
          instruction: 'What do Holly and her tutor agree is an important aspect of each of the following events management skills? Choose SIX answers, A–H.',
          options: [
            { key: 'A', label: 'being flexible' },
            { key: 'B', label: 'focusing on details' },
            { key: 'C', label: 'having a smart appearance' },
            { key: 'D', label: 'hiding your emotions' },
            { key: 'E', label: 'relying on experts' },
            { key: 'F', label: 'trusting your own views' },
            { key: 'G', label: 'doing one thing at a time' },
            { key: 'H', label: 'thinking of the future' },
          ],
          items: [
            { q: 25, label: 'Communication' },
            { q: 26, label: 'Organisation' },
            { q: 27, label: 'Time management' },
            { q: 28, label: 'Creativity' },
            { q: 29, label: 'Leadership' },
            { q: 30, label: 'Networking' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Bird Migration Theory',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Bird Migration Theory',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Early theories',
              items: [
                ['People once believed swallows hibernated in ', { q: 31 }, ' at the bottom of lakes or ponds.'],
                ['Aristotle thought one species changed its ', { q: 32 }, ' or overall ', { q: 33 }, ' to become another bird for winter.'],
                ['Charles Morton suggested storks flew to the ', { q: 34 }, ' for the winter season.'],
              ],
            },
            {
              heading: 'The arrow-stork & Scientific tracking',
              items: [
                ['A white stork spotted in Germany had an African spear lodged in its ', { q: 35 }, '.'],
                ['This provided the first clear physical ', { q: 36 }, ' of long-distance bird migration.'],
                ['Ringing birds helped pinpoint exact winter ', { q: 37 }, ' for different populations.'],
                ['Tiny geolocators now reveal nonstop journeys crossing wide ', { q: 38 }, '.'],
                ['Tracking helps plan habitat conservation and population ', { q: 39 }, '.'],
                ['Data across countries has been compiled into a migration ', { q: 40 }, '.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 17 GT · Test 3',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You had booked a place on a part-time course at a college, but you now have to cancel it.',
      instructionLead: 'Write a letter to the course administrator. In your letter:',
      bullets: [
        'give details of the course you had booked',
        'explain why you now have to cancel your booking',
        'say whether you would like to take the course at a later date.',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder:
        'Dear Sir or Madam,\n\nI am writing to cancel my booking for the evening Digital Photography course scheduled to begin next month...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'It is better to buy just a few expensive clothes, rather than lots of cheaper clothes.',
      questions: ['Do you agree or disagree?'],
      placeholder:
        'Consumer habits around clothing often fall between purchasing occasional high-end pieces and buying larger volumes of affordable garments...',
    },
  },
};
