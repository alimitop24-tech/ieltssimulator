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


export const C17T4_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Cleaning every ____ in the house', ['floor', 'floors'], 'floor(s)', 'Standard domestic visits cover vacuuming and mopping the floor(s).'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Cleaning the ____ inside and out', ['fridge'], 'fridge', 'An optional deep clean of the kitchen fridge can be added.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Ironing ____ as requested', ['shirts'], 'shirts', 'Cleaners can iron shirts if the client requests extra time.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Cleaning the ____ every two months', ['windows'], 'windows', 'Inside windows are cleaned on a bi-monthly rotation.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Sweeping and washing the ____', ['balcony'], 'balcony', 'Flat cleans include sweeping down the balcony when accessible.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Client has booked an ____ so cleaner must wait inside', ['electrician'], 'electrician', 'An electrician is visiting next week to check sockets.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Client prefers low-____ products due to allergies', ['dust'], 'dust', 'Staff use damp cloths to prevent stirring up dust.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Cleaners are vetted by the ____', ['police'], 'police', 'Every employee undergoes a police background check before starting.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'All staff receive extensive ____', ['training'], 'training', 'Cleaners complete full safety and surface-care training.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Progress checked through a regular client ____', ['review'], 'review', 'Supervisors follow up after early visits with a satisfaction review.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Main reason staff leave hotel jobs according to speaker', ['a'], 'A', 'Lack of proper onboarding and ongoing training drives early departures.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'What does the speaker say about hotel working hours?', ['a'], 'A', 'Staff shortages have created increased workload and unpredictable shifts.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Most common complaint about hotel managers', ['a'], 'A', 'Employees resent managers failing to treat staff equally.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'Positive financial impact when staff turnover drops', ['c'], 'C', 'Better service leads to a noticeable rise in spending per customer.'),
  lq(15, 2, 'Part 2', 'Matching', 'The Sun Club', ['a'], 'A', 'The Sun Club focused on improving relationships and teamwork across departments.'),
  lq(16, 2, 'Part 2', 'Matching', 'The Portland', ['c'], 'C', 'The Portland retained employees by providing structured career opportunities.'),
  lq(17, 2, 'Part 2', 'Matching', 'Bluewater Hotels', ['b'], 'B', 'Bluewater introduced loyalty bonuses and improved financial incentives.'),
  lq(18, 2, 'Part 2', 'Matching', 'Pentlow Hotels', ['c'], 'C', 'Pentlow launched cross-department apprenticeships for career progression.'),
  lq(19, 2, 'Part 2', 'Matching', 'Green Planet', ['b'], 'B', 'Green Planet offered competitive profit-sharing incentives and perks.'),
  lq(20, 2, 'Part 2', 'Matching', 'The Amesbury', ['a'], 'A', 'The Amesbury ran team-building workshops to strengthen collegiality.'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Points agreed about Thomas’s university years (choice 1)', ['c', 'e'], 'C or E', 'He admits he could have worked harder at them (C) and fellow students admired his speed (E).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Points agreed about Thomas’s university years (choice 2)', ['c', 'e'], 'C or E', 'He admits he could have worked harder at them (C) and fellow students admired his speed (E).', [21, 22]),
  lq(23, 3, 'Part 3', 'Choose Two', 'Feelings Jeanne had during her work placement (choice 1)', ['a', 'd'], 'A or D', 'She experienced initial disbelief at getting the role (A) and strong gratitude toward mentors (D).', [23, 24]),
  lq(24, 3, 'Part 3', 'Choose Two', 'Feelings Jeanne had during her work placement (choice 2)', ['a', 'd'], 'A or D', 'She experienced initial disbelief at getting the role (A) and strong gratitude toward mentors (D).', [23, 24]),
  lq(25, 3, 'Part 3', 'Matching', 'table tennis bat', ['b'], 'B', 'Cellular sponge rubber was already mass produced for packaging before being put on bats.'),
  lq(26, 3, 'Part 3', 'Matching', 'cricket helmet', ['f'], 'F', 'Many early spectators disapproved of batsmen wearing face-shielding helmets.'),
  lq(27, 3, 'Part 3', 'Matching', 'cycle helmet', ['a'], 'A', 'Early solid cycling helmets lacked vents and caused excessive sweating.'),
  lq(28, 3, 'Part 3', 'Matching', 'golf club', ['d'], 'D', 'Wooden-shafted clubs frequently snapped and had to be replaced.'),
  lq(29, 3, 'Part 3', 'Matching', 'hockey stick', ['c'], 'C', 'Players often carved or customized their own sticks from ash wood.'),
  lq(30, 3, 'Part 3', 'Matching', 'football', ['g'], 'G', 'Waterlogged leather balls grew heavy and caused head and neck injuries.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Maple syrup colour varies from ____ to dark amber', ['golden'], 'golden', 'Pure maple syrup ranges in hue from pale golden to dark brown.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Trees must be mature and ____ to tap safely', ['healthy'], 'healthy', 'Harvesters tap only mature, healthy sugar maples.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Sap flow depends strongly on spring ____', ['climate'], 'climate', 'Night freezes followed by warm daytime climate trigger sap pressure.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Indigenous North Americans boiled sap using hot ____', ['rock', 'rocks'], 'rock(s)', 'Early Indigenous makers dropped fire-heated rocks into wooden troughs.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Tap holes depend on trunk ____', ['diameter'], 'diameter', 'A tree’s trunk diameter determines whether one or two taps are safe.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Sap flows down plastic tubing or metal ____', ['tube'], 'tube', 'Modern groves connect spouts through a plastic collection tube.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Boiled slowly over an open ____ in sugar shacks', ['fire'], 'fire', 'Evaporators are traditionally stoked by a wood fire.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Evaporating water escapes as dense ____', ['steam'], 'steam', 'Long chimneys vent huge plumes of steam during boiling.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Finished syrup is filtered so it isn’t ____', ['cloudy'], 'cloudy', 'Filtering removes sugar sand crystals so the syrup doesn’t turn cloudy.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Takes roughly 40 litres of sap to make one ____ of syrup', ['litre', 'liter'], 'litre / liter', 'Producers boil around 40 litres of raw sap for each litre of syrup.'),
];


export const C17T4_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Easy Life Cleaning Services',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Easy Life Cleaning Services',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Basic cleaning package offered',
              items: [
                ['Cleaning all surfaces'],
                ['Cleaning the ', { q: 1 }, ' throughout the apartment'],
                ['Cleaning shower, sinks, toilet etc.'],
              ],
            },
            {
              heading: 'Additional services agreed',
              items: [
                ['Every week: cleaning the ', { q: 2 }, ' inside and out'],
                ['Ironing — only ', { q: 3 }, ' (paid extra)'],
                ['Every month: cleaning all the ', { q: 4 }, ' from the inside'],
                ['Washing down the ', { q: 5 }],
              ],
            },
            {
              heading: 'Other possibilities',
              items: [
                ['They can organise a plumber or an ', { q: 6 }, ' if necessary.'],
                ['A special cleaning service is available for customers who are allergic to ', { q: 7 }, '.'],
              ],
            },
            {
              heading: 'Information on the cleaners',
              items: [
                ['Before being hired, all cleaners have a background check carried out by the ', { q: 8 }, '.'],
                ['References are required and all cleaners are given ', { q: 9 }, ' for two weeks.'],
                ['Customers send a ', { q: 10 }, ' after each visit.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Reducing Hotel Staff Turnover',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 11–14',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'Many hotel managers are unaware that their staff often leave because of',
              options: [
                { key: 'A', label: 'a lack of training.' },
                { key: 'B', label: 'long hours.' },
                { key: 'C', label: 'low pay.' },
              ],
            },
            {
              q: 12,
              prompt: 'What is the impact of high staff turnover on the hotel managers themselves?',
              options: [
                { key: 'A', label: 'an increased workload' },
                { key: 'B', label: 'low morale' },
                { key: 'C', label: 'an inability to meet targets' },
              ],
            },
            {
              q: 13,
              prompt: 'What mistake should managers always avoid?',
              options: [
                { key: 'A', label: 'failing to treat staff equally' },
                { key: 'B', label: 'giving negative feedback to staff' },
                { key: 'C', label: 'failing to take an interest in staff outside work' },
              ],
            },
            {
              q: 14,
              prompt: 'What unexpected benefit did a drop in staff turnover produce for one hotel group?',
              options: [
                { key: 'A', label: 'a fall in absenteeism' },
                { key: 'B', label: 'a rise in repeat bookings' },
                { key: 'C', label: 'a rise in spending per customer' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 15–20 · Ways of reducing staff turnover',
          boxTitle: 'Strategies',
          instruction: 'Which strategy was used by each of the following hotels? Choose SIX answers, A–C. You may use any letter more than once.',
          options: [
            { key: 'A', label: 'improving relationships and teamwork' },
            { key: 'B', label: 'offering incentives and financial benefits' },
            { key: 'C', label: 'providing career opportunities' },
          ],
          items: [
            { q: 15, label: 'The Sun Club' },
            { q: 16, label: 'The Portland' },
            { q: 17, label: 'Bluewater Hotels' },
            { q: 18, label: 'Pentlow Hotels' },
            { q: 19, label: 'Green Planet' },
            { q: 20, label: 'The Amesbury' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Sports Science & Sporting Equipment (Thomas & Jeanne)',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: "Which TWO points do Thomas and Jeanne make about Thomas's sporting activities at school?",
          options: [
            { key: 'A', label: 'He should have felt more positive about them.' },
            { key: 'B', label: 'The training was too challenging for him.' },
            { key: 'C', label: 'He could have worked harder at them.' },
            { key: 'D', label: 'His parents were disappointed in him.' },
            { key: 'E', label: 'His fellow students admired him.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [23, 24],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO feelings did Jeanne experience when she did her work placement at the sports clinic?',
          options: [
            { key: 'A', label: 'disbelief' },
            { key: 'B', label: 'relief' },
            { key: 'C', label: 'stress' },
            { key: 'D', label: 'gratitude' },
            { key: 'E', label: 'homesickness' },
          ],
        },
        {
          type: 'match',
          title: 'Questions 25–30 · Items of sporting equipment',
          boxTitle: 'Comments',
          instruction: 'What comment do the students make about each of the following items of sporting equipment? Choose SIX answers, A–H.',
          options: [
            { key: 'A', label: 'It could cause excessive sweating.' },
            { key: 'B', label: 'The material was being mass produced for another purpose.' },
            { key: 'C', label: 'People often needed to make their own.' },
            { key: 'D', label: 'It often had to be replaced.' },
            { key: 'E', label: 'The material was expensive.' },
            { key: 'F', label: 'It was unpopular among spectators.' },
            { key: 'G', label: 'It caused injuries.' },
            { key: 'H', label: 'No one using it liked it at first.' },
          ],
          items: [
            { q: 25, label: 'table tennis bat' },
            { q: 26, label: 'cricket helmet' },
            { q: 27, label: 'cycle helmet' },
            { q: 28, label: 'golf club' },
            { q: 29, label: 'hockey stick' },
            { q: 30, label: 'football' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Maple Syrup',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Maple syrup',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'What is maple syrup?',
              items: [
                ['Made from sap collected in spring from sugar maple trees'],
                ['Colour ranges from light ', { q: 31 }, ' to dark amber'],
                ['Trees must be mature and ', { q: 32 }, ' before tapping'],
                ['Best sap flow requires freezing nights and warm spring ', { q: 33 }],
              ],
            },
            {
              heading: 'Early & modern production',
              items: [
                ['Indigenous North Americans boiled sap by dropping heated ', { q: 34 }, ' into wooden containers.'],
                ['Number of taps depends on the trunk ', { q: 35 }, '.'],
                ['Sap travels along a plastic collection ', { q: 36 }, ' to storage tanks.'],
                ['Sap is boiled over an open ', { q: 37 }, ' inside a sugar shack, creating clouds of ', { q: 38 }, '.'],
                ['Hot syrup is filtered so the finished product does not look ', { q: 39 }, '.'],
                ['Around 40 litres of sap yield just one ', { q: 40 }, ' of pure maple syrup.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 17 GT · Test 4',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You recently bought an item of clothing from an online shop. You are not satisfied with it and need a replacement urgently.',
      instructionLead: 'Write a letter to the company. In your letter:',
      bullets: [
        'give details of the item you bought',
        'explain what is wrong with the item',
        'say why you need a replacement urgently.',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder:
        'Dear Sir or Madam,\n\nI am writing regarding order #48219 for a navy tailored jacket that arrived yesterday...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        "Some people think that it's a good idea to socialise with work colleagues during evenings and weekends. Other people think it's important to keep working life completely separate from social life.",
      questions: ['Discuss both these views and give your own opinion.'],
      placeholder:
        'Whether employees should spend leisure time with coworkers outside office hours or preserve strict boundaries between work and personal life is widely debated...',
    },
  },
};
