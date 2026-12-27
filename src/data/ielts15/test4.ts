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


export const TEST4_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Occupation: ____', ['journalist'], 'journalist', 'Sophie states her occupation is a journalist.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Reason for travel today: ____', ['shopping'], 'shopping', 'Sophie explains she came into town on her day off to do some shopping.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Name of station returning to: ____', ['staunfirth'], 'Staunfirth', 'Spelled S-T-A-U-N-F-I-R-T-H.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Type of ticket purchased: standard ____ ticket', ['return'], 'return', 'Sophie bought a normal return ticket rather than a season ticket.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Cost of ticket: £ ____', ['23.70', '23.7'], '23.70', 'She paid £23.70 for the full-price return fare.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Where ticket was bought: ____', ['online'], 'online', 'Sophie bought an e-ticket online yesterday.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Least satisfied with: the ____ this morning', ['delay'], 'delay', 'Her train this morning suffered a 15-minute delay.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Most satisfied with: how much ____ was provided', ['information'], 'information', 'She praises the improved amount of train-time information displayed.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Least satisfied with: lack of seats, particularly on the ____', ['platform', 'platforms'], 'platform(s)', 'She complains there are too few places to sit down on the platforms.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Neither satisfied nor dissatisfied with: the ____ available', ['parking'], 'parking', 'Sophie never uses the station parking, so she has no opinion on it.'),

  lq(11, 2, 'Part 2', 'Map Labelling', 'café', ['d'], 'D', 'Still in the same place overlooking the lake next to the old museum (D).'),
  lq(12, 2, 'Part 2', 'Map Labelling', 'toilets', ['c'], 'C', 'Currently in the far corner near the adventure playground (C).'),
  lq(13, 2, 'Part 2', 'Map Labelling', 'formal gardens', ['g'], 'G', 'Moved to the space near the south gate between the boundary and lake path (G).'),
  lq(14, 2, 'Part 2', 'Map Labelling', 'outdoor gym', ['h'], 'H', 'By the glass houses right of the south gate path, hidden in the trees (H).'),
  lq(15, 2, 'Part 2', 'Map Labelling', 'skateboard ramp', ['a'], 'A', 'At the end of a little spur path off the main path near the old museum (A).'),
  lq(16, 2, 'Part 2', 'Map Labelling', 'wild flowers', ['e'], 'E', 'On the bend in the path going round the east side south of the playground (E).'),
  lq(17, 2, 'Part 2', 'Choose Two', 'What speaker says about adventure playground (choice 1)', ['a', 'd'], 'A or D', 'Adults must not leave children unsupervised (A) and entrance is completely free (D).', [17, 18]),
  lq(18, 2, 'Part 2', 'Choose Two', 'What speaker says about adventure playground (choice 2)', ['a', 'd'], 'A or D', 'Adults must not leave children unsupervised (A) and entrance is completely free (D).', [17, 18]),
  lq(19, 2, 'Part 2', 'Choose Two', 'What speaker says about glass houses (choice 1)', ['a', 'c'], 'A or C', 'Open Monday to Thursday only so closed weekends (A), and repaired after a fire (C).', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'What speaker says about glass houses (choice 2)', ['a', 'c'], 'A or C', 'Open Monday to Thursday only so closed weekends (A), and repaired after a fire (C).', [19, 20]),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'What did Annie discover from reading about icehouses?', ['b'], 'B', 'She did not previously realise insulating blocks with straw or sawdust kept them frozen for months.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'What point does Annie make about refrigeration in ancient Rome?', ['a'], 'A', 'Both ice and mountain snow were sold commercially in Rome.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'In connection with modern refrigerators, both Annie and Jack are worried about', ['b'], 'B', 'Some people dump old fridges irresponsibly in the countryside, harming the environment.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'What do Jack and Annie agree regarding domestic fridges?', ['a'], 'A', 'Lasting 11–20 years makes fridges inexpensive and good value compared with other appliances.'),
  lq(25, 3, 'Part 3', 'Matching', 'the goods that are refrigerated', ['a'], 'A', 'Annie offers to take the range of goods that are refrigerated nowadays.'),
  lq(26, 3, 'Part 3', 'Matching', 'the effects on health', ['a'], 'A', 'Although reluctant at first, Annie agrees to do Jack a favour and take health effects.'),
  lq(27, 3, 'Part 3', 'Matching', 'the impact on food producers', ['b'], 'B', 'Jack says he does not mind researching the impact on food producers.'),
  lq(28, 3, 'Part 3', 'Matching', 'the impact on cities', ['b'], 'B', 'Annie finds economics heavy going, so Jack volunteers to leave cities to him.'),
  lq(29, 3, 'Part 3', 'Matching', 'refrigerated transport', ['a'], 'A', 'Annie says she would not mind having a go at refrigerated transport.'),
  lq(30, 3, 'Part 3', 'Matching', 'domestic fridges', ['c'], 'C', 'They decide to split domestic fridges in half so both research part of it.'),

  lq(31, 4, 'Part 4', 'Note Completion', "people's possessions were used to measure Britain's ____", ['wealth'], 'wealth', 'In the 19th century, possessions began indicating the wealth of the country.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Developments in production of goods and in ____ greatly changed lives', ['technology'], 'technology', 'Advances in manufacturing and in technology transformed everyday life.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'without the new types of ____ that were used then', ['power'], 'power', 'Steam and coal provided vital new sources of power beyond wind and watermills.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'The leading industry was ____', ['textile', 'textiles'], 'textile(s)', 'The most advanced manufacturing sector was textiles.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'New ____ made factories necessary and so more people moved into towns', ['machines'], 'machines', 'Enormous new machines required large factories, pulling workers from villages.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'greater access to ____ made people more aware of what they could buy', ['newspapers'], 'newspapers', 'Faster transport distributed newspapers, informing readers what shops stocked.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'people were not limited to buying ____ goods', ['local'], 'local', 'Efficient rail distribution meant shoppers no longer relied solely on the local market.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'inside stores because of better ____', ['lighting'], 'lighting', 'Improved interior lighting made displayed merchandise far more visible.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'outside stores, because ____ were bigger', ['windows'], 'windows', 'Plate-glass technology enabled shops to install much larger display windows.'),
  lq(40, 4, 'Part 4', 'Note Completion', '____ that was persuasive became much more common', ['advertising'], 'Advertising', 'Advertising shifted from simple information to persuading customers to shop.'),
];


export const TEST4_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Customer Satisfaction Survey',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Customer Satisfaction Survey',
          instruction: 'Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Customer details',
              items: [
                ['Name: Sophie Bird'],
                ['Occupation: ', { q: 1 }],
                ['Reason for travel today: ', { q: 2 }],
              ],
            },
            {
              heading: 'Journey information',
              items: [
                ['Name of station returning to: ', { q: 3 }],
                ['Type of ticket purchased: standard ', { q: 4 }, ' ticket'],
                ['Cost of ticket: £ ', { q: 5, width: 'sm' }],
                ['When ticket was purchased: yesterday'],
                ['Where ticket was bought: ', { q: 6 }],
              ],
            },
            {
              heading: 'Satisfaction with journey',
              items: [
                ['Most satisfied with: the wifi'],
                ['Least satisfied with: the ', { q: 7 }, ' this morning'],
              ],
            },
            {
              heading: 'Satisfaction with station facilities',
              items: [
                ['Most satisfied with: how much ', { q: 8 }, ' was provided'],
                ['Least satisfied with: lack of seats, particularly on the ', { q: 9 }],
                ['Neither satisfied nor dissatisfied with: the ', { q: 10 }, ' available'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Croft Valley Park',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'map',
          title: 'Questions 11–16 · Croft Valley Park',
          instruction: 'Label the map below. Choose the correct letter, A–H, next to Questions 11–16.',
          variant: 'croftValley',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          items: [
            { q: 11, label: 'café' },
            { q: 12, label: 'toilets' },
            { q: 13, label: 'formal gardens' },
            { q: 14, label: 'outdoor gym' },
            { q: 15, label: 'skateboard ramp' },
            { q: 16, label: 'wild flowers' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [17, 18],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'What does the speaker say about the adventure playground?',
          options: [
            { key: 'A', label: 'Children must be supervised.' },
            { key: 'B', label: 'It costs more in winter.' },
            { key: 'C', label: 'Some activities are only for younger children.' },
            { key: 'D', label: 'No payment is required.' },
            { key: 'E', label: 'It was recently expanded.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'What does the speaker say about the glass houses?',
          options: [
            { key: 'A', label: 'They are closed at weekends.' },
            { key: 'B', label: 'Volunteers are needed to work there.' },
            { key: 'C', label: 'They were badly damaged by fire.' },
            { key: 'D', label: 'More money is needed to repair some of the glass.' },
            { key: 'E', label: 'Visitors can see palm trees from tropical regions.' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Presentation About Refrigeration',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 21–24',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'What did Annie discover from reading about icehouses?',
              options: [
                { key: 'A', label: 'why they were first created' },
                { key: 'B', label: 'how the ice was kept frozen' },
                { key: 'C', label: 'where they were located' },
              ],
            },
            {
              q: 22,
              prompt: 'What point does Annie make about refrigeration in ancient Rome?',
              options: [
                { key: 'A', label: 'It became a commercial business.' },
                { key: 'B', label: 'It used snow from nearby.' },
                { key: 'C', label: 'It took a long time to become popular.' },
              ],
            },
            {
              q: 23,
              prompt: 'In connection with modern refrigerators, both Annie and Jack are worried about',
              options: [
                { key: 'A', label: 'the complexity of the technology.' },
                { key: 'B', label: 'the fact that some are disposed of irresponsibly.' },
                { key: 'C', label: 'the large number that quickly break down.' },
              ],
            },
            {
              q: 24,
              prompt: 'What do Jack and Annie agree regarding domestic fridges?',
              options: [
                { key: 'A', label: 'They are generally good value for money.' },
                { key: 'B', label: 'There are plenty of useful variations.' },
                { key: 'C', label: 'They are more useful than other domestic appliances.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 25–30 · Research Topics',
          instruction: 'Who is going to do research into each topic? Choose A, B or C.',
          boxTitle: 'People',
          options: [
            { key: 'A', label: 'Annie' },
            { key: 'B', label: 'Jack' },
            { key: 'C', label: 'both Annie and Jack' },
          ],
          items: [
            { q: 25, label: 'the goods that are refrigerated' },
            { q: 26, label: 'the effects on health' },
            { q: 27, label: 'the impact on food producers' },
            { q: 28, label: 'the impact on cities' },
            { q: 29, label: 'refrigerated transport' },
            { q: 30, label: 'domestic fridges' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'How the Industrial Revolution Affected Life in Britain',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'How the Industrial Revolution affected life in Britain',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: '19th century',
              items: [
                ["For the first time, people's possessions were used to measure Britain's ", { q: 31 }, '.'],
                ['Developments in production of goods and in ', { q: 32 }, ' greatly changed lives.'],
              ],
            },
            {
              heading: 'MAIN AREAS OF CHANGE · Manufacturing',
              items: [
                ['The Industrial Revolution would not have happened without the new types of ', { q: 33 }, ' that were used then.'],
                ['The leading industry was ', { q: 34 }, ' (its products became widely available).'],
                ['New ', { q: 35 }, ' made factories necessary and so more people moved into towns.'],
              ],
            },
            {
              heading: 'Transport',
              items: [
                ['The railways took the place of canals.'],
                ['Because of the new transport: greater access to ', { q: 36 }, ' made people more aware of what they could buy in shops.'],
                ['When shopping, people were not limited to buying ', { q: 37 }, ' goods.'],
              ],
            },
            {
              heading: 'Retailing',
              items: [
                ['The first department stores were opened.'],
                ['The displays of goods were more visible inside stores because of better ', { q: 38 }, '.'],
                ['The displays of goods were more visible outside stores, because ', { q: 39 }, ' were bigger.'],
                [{ q: 40 }, ' that was persuasive became much more common.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 15 GT · Test 4',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You have seen an advertisement from a couple, who live in Australia, for someone to teach their two children your language for a year.',
      instructionLead: 'Write a letter to the couple. In your letter:',
      bullets: [
        'explain why you think you would be suitable for the job',
        'say what else you could do for the family',
        'give your reasons for wanting the job',
      ],
      salutation: 'Dear ... ,',
      placeholder:
        'Dear Mr and Mrs Taylor,\n\nI am writing in response to your advertisement seeking a native speaker to teach your children for a year in Australia...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'In many countries, paying for things using mobile phone (cellphone) apps is becoming increasingly common.',
      questions: ['Does this development have more advantages or more disadvantages?'],
      placeholder:
        'Mobile payment applications have transformed everyday retail transactions across much of the world...',
    },
  },
};
