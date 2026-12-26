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

const rq = (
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
  module: 'reading',
  part,
  sectionLabel,
  type,
  prompt,
  acceptedAnswers,
  displayAnswer,
  explanation,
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

export const TEST4_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching Information', 'what still needs to be done', ['e'], 'E', 'Section E details ongoing work on signage and planting hedges and trees.'),
  rq(2, 1, 'Section 1', 'Matching Information', 'the original suggestion for creating the path', ['c'], 'C', 'Section C notes Cycle Atherton originally proposed the path.'),
  rq(3, 1, 'Section 1', 'Matching Information', 'a reason why the path opened early', ['b'], 'B', 'Section B explains perfect building weather helped contractors finish ahead of schedule.'),
  rq(4, 1, 'Section 1', 'Matching Information', 'people who no longer need to get to the park by car', ['d'], 'D', 'Section D highlights wheelchair, scooter and buggy users who previously needed cars.'),
  rq(5, 1, 'Section 1', 'Matching Information', 'the route of the path', ['a'], 'A', 'Section A describes its course from Atherton bus station along quiet roads and countryside.'),
  rq(6, 1, 'Section 1', 'Matching Information', 'the length of the path', ['c'], 'C', 'Section C states the cycle path is 12 kilometres long.'),
  rq(7, 1, 'Section 1', 'Matching Information', 'who paid for the path', ['b'], 'B', 'Section B details council funding and public crowdfunding.'),

  rq(8, 1, 'Section 1', 'True / False / Not Given', 'The college has introduced new courses since it opened.', ['not given'], 'NOT GIVEN', 'The text gives no information on whether courses changed over 50 years.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'The college provides training for work in the film industry.', ['true'], 'TRUE', 'Thornley prepares students for specialised roles in TV, film and radio.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Students have the chance to work with relevant professionals.', ['true'], 'TRUE', 'Tutors and visiting directors, writers and actors collaborate with students.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Many more people apply to study at the college than are accepted.', ['true'], 'TRUE', 'There are 2,000 applications each year for just 100 degree places.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Theatre 500 was created by students.', ['false'], 'FALSE', 'Theatre 500 was written by two staff members, though students perform in it.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'The new building and the council building were designed by the same architects.', ['not given'], 'NOT GIVEN', 'Miller Furbank Architects designed the new building, with no mention of who designed the council offices.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Local groups will be charged for using college premises.', ['false'], 'FALSE', 'Adaptable spaces will provide cost-free benefits to local community groups.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'Bringing a personal ____ to work will make the place feel more homely.', ['photo'], 'photo', 'Adding plants or a family photo helps make your desk feel like yours.'),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'It is important to check the position of all ____ before use to avoid pulling any muscles.', ['screens'], 'screens', 'Ensure screens sit at a suitable height to prevent neck and shoulder strain.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'Leaving the office in the middle of the day may help to raise ____ later on.', ['productivity'], 'productivity', 'A change of scene such as a lunchtime walk helps improve productivity.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'It is advisable to avoid checking a ____ during breaks.', ['mobile'], 'mobile', 'Leave your mobile alone at break time rather than staring at another screen.'),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'Getting involved in ____ at work may have negative results.', ['gossip'], 'gossip', 'Staying out of office gossip avoids unexpected trouble.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'Having a few ____ available can help people concentrate better at work.', ['snacks'], 'snacks', 'Keeping healthy snacks on hand helps prevent hunger and improves focus.'),

  rq(21, 2, 'Section 2', 'Note Completion', 'examine past successes and any ____ that would help gain promotion', ['skills'], 'skills', 'Honest self-reflection includes examining achievements and transferable skills.'),
  rq(22, 2, 'Section 2', 'Note Completion', 'how best to use your high level of ____ in future', ['commitment'], 'commitment', 'Discuss your serious commitment to the organisation with a supportive manager.'),
  rq(23, 2, 'Section 2', 'Note Completion', 'or how much extra ____ you already bring to the company', ['value'], 'value', 'Highlight your daily contributions and the added value you deliver.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'find out which ones will be members of the ____ who decide on the promotion', ['panel'], 'panel', 'Identify who will serve on the interview panel and whose input they rely on.'),
  rq(25, 2, 'Section 2', 'Note Completion', 'consider how much they are aware of your ____ for the future', ['potential'], 'potential', 'Check whether decision-makers genuinely know your work and future potential.'),
  rq(26, 2, 'Section 2', 'Note Completion', 'participating in the ____ of events for customers', ['organisation', 'organization'], 'organisation / organization', 'Get involved in the organisation of regular client events to raise visibility.'),
  rq(27, 2, 'Section 2', 'Note Completion', 'take any ____ that fill in gaps in knowledge', ['courses'], 'courses', 'Enrol on relevant courses around your job to address management theory gaps.'),

  rq(28, 3, 'Section 3', 'Summary Completion', 'there are a number of ____ concerning their behaviour', ['rules'], 'rules', 'Wolves live in tightly structured groups governed by strict rules.'),
  rq(29, 3, 'Section 3', 'Summary Completion', 'exhibit a sense of ____', ['fairness'], 'fairness', 'During play, wolves demonstrate fairness and role-switching.'),
  rq(30, 3, 'Section 3', 'Summary Completion', 'act as if they are ____ to the juniors', ['submissive'], 'submissive', 'Dominant wolves pretend to be submissive to lower-ranking companions.'),
  rq(31, 3, 'Section 3', 'Summary Completion', 'and even permit some gentle ____', ['biting'], 'biting', 'Senior wolves even allow gentle biting from junior playmates.'),
  rq(32, 3, 'Section 3', 'Summary Completion', 'bends down begging for ____', ['forgiveness'], 'forgiveness', 'An overly aggressive pup performs a play bow to ask forgiveness before resuming.'),
  rq(33, 3, 'Section 3', 'Matching', 'coyotes', ['e'], 'E', 'Aggressive coyote pups are shunned and often end up leaving the pack.'),
  rq(34, 3, 'Section 3', 'Matching', 'domestic dogs', ['c'], 'C', 'Experiments showed domestic dogs shared treats with companions given none.'),
  rq(35, 3, 'Section 3', 'Matching', 'elephants', ['g'], 'G', 'In KwaZulu-Natal, elephants unlatched a gate to free trapped antelopes.'),
  rq(36, 3, 'Section 3', 'Matching', 'Diana monkeys', ['d'], 'D', 'A skilled male inserted tokens into the slot for an elderly female unable to do it.'),
  rq(37, 3, 'Section 3', 'Matching', 'rats', ['f'], 'F', 'Lab rats stopped eating food when doing so delivered an electric shock to neighbouring rats.'),
  rq(38, 3, 'Section 3', 'Multiple Choice', 'What view is expressed by Professor de Waal?', ['c'], 'C', 'De Waal argues human morality grew out of older primate tendencies such as empathy.'),
  rq(39, 3, 'Section 3', 'Multiple Choice', 'Why does Professor Bekoff mention the experiment on Diana monkeys?', ['d'], 'D', 'He cites the token-sharing example as evidence of internal moral behaviour across species.'),
  rq(40, 3, 'Section 3', 'Multiple Choice', 'What does the writer find most surprising about chimpanzees?', ['b'], 'B', 'Scientists observed chimps treating Knuckles (with cerebral palsy) gently instead of aggressively.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Marshbrook Cycle Path & Thornley Dramatic Arts',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–7 · New cycle path to Marshbrook Country Park',
          instruction: 'Which paragraph, A–F, mentions the following?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'A' },
            { key: 'B', label: 'B' },
            { key: 'C', label: 'C' },
            { key: 'D', label: 'D' },
            { key: 'E', label: 'E' },
            { key: 'F', label: 'F' },
          ],
          items: [
            { q: 1, label: 'what still needs to be done' },
            { q: 2, label: 'the original suggestion for creating the path' },
            { q: 3, label: 'a reason why the path opened early' },
            { q: 4, label: 'people who no longer need to get to the park by car' },
            { q: 5, label: 'the route of the path' },
            { q: 6, label: 'the length of the path' },
            { q: 7, label: 'who paid for the path' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 8–14 · Study dramatic arts at Thornley',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 8, text: 'The college has introduced new courses since it opened.' },
            { q: 9, text: 'The college provides training for work in the film industry.' },
            { q: 10, text: 'Students have the chance to work with relevant professionals.' },
            { q: 11, text: 'Many more people apply to study at the college than are accepted.' },
            { q: 12, text: 'Theatre 500 was created by students.' },
            { q: 13, text: 'The new building and the council building were designed by the same architects.' },
            { q: 14, text: 'Local groups will be charged for using college premises.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Working Day Wellbeing & Getting Promoted',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · How to make your working day more enjoyable',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 15, segments: ['Bringing a personal ', { q: 15 }, ' to work will make the place feel more homely.'] },
            { q: 16, segments: ['It is important to check the position of all ', { q: 16 }, ' before use to avoid pulling any muscles.'] },
            { q: 17, segments: ['Leaving the office in the middle of the day may help to raise ', { q: 17 }, ' later on.'] },
            { q: 18, segments: ['It is advisable to avoid checking a ', { q: 18 }, ' during breaks.'] },
            { q: 19, segments: ['Getting involved in ', { q: 19 }, ' at work may have negative results.'] },
            { q: 20, segments: ['Having a few ', { q: 20 }, ' available can help people concentrate better at work.'] },
          ],
        },
        {
          type: 'notes',
          title: 'Steps to take to achieve a promotion',
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['First step: examine past successes and any ', { q: 21 }, ' that would help gain promotion'],
                ['Set up a meeting with your boss to talk about how best to use your high level of ', { q: 22 }, ' in future'],
                ['... or how much extra ', { q: 23 }, ' you already bring to the company'],
                ['Focus on the important people in the company: find out which ones will be members of the ', { q: 24 }, ' who decide on the promotion'],
                ['... consider how much they are aware of your ', { q: 25 }, ' for the future'],
                ['Take steps to raise your profile by offering to create a feature for a company publication, or participating in the ', { q: 26 }, ' of events for customers'],
                ['Work on self-development: take any ', { q: 27 }, ' that fill in gaps in knowledge'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Animals Can Tell Right from Wrong',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Complex social behaviour in wolf packs',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Wolves live in packs and it is clear that there are a number of ', { q: 28 }, ' concerning their behaviour. Some observers believe they exhibit a sense of ', { q: 29 }, '.'],
                ['The stronger, more senior wolves seem to adopt the roles of the junior wolves when they are playing together. They act as if they are ', { q: 30 }, ' to the juniors and even permit some gentle ', { q: 31 }, '.'],
                ['What is even more surprising is that when one of the juniors gets too forceful, it bends down begging for ', { q: 32 }, '. Only when that has been granted will the wolves continue playing.'],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 33–37',
          boxTitle: 'List of Descriptions',
          instruction: 'Match each animal with the correct description, A–G.',
          options: [
            { key: 'A', label: 'often attack peers who fail to follow the moral code' },
            { key: 'B', label: 'appear to enjoy playing with members of a different species' },
            { key: 'C', label: 'sometimes share treats with a peer' },
            { key: 'D', label: 'may assist a peer who is failing to complete a task' },
            { key: 'E', label: 'may be driven away by their peers if they do not obey the moral code' },
            { key: 'F', label: 'seem unwilling to benefit from something that hurts their peers' },
            { key: 'G', label: 'may help a different type of animal which is in difficulty' },
          ],
          items: [
            { q: 33, label: 'coyotes' },
            { q: 34, label: 'domestic dogs' },
            { q: 35, label: 'elephants' },
            { q: 36, label: 'Diana monkeys' },
            { q: 37, label: 'rats' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 38–40',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 38,
              prompt: 'What view is expressed by Professor de Waal?',
              options: [
                { key: 'A', label: 'Apes have advanced ideas about the difference between good and evil.' },
                { key: 'B', label: 'The social manners of some animals prove that they are highly moral.' },
                { key: 'C', label: 'Some human moral beliefs developed from our animal ancestors.' },
                { key: 'D', label: 'The desire to live in peace with others is a purely human quality.' },
              ],
            },
            {
              q: 39,
              prompt: 'Why does Professor Bekoff mention the experiment on Diana monkeys?',
              options: [
                { key: 'A', label: 'It shows that this species of monkey is not very easy to train.' },
                { key: 'B', label: 'It confirms his view on the value of research into certain monkeys.' },
                { key: 'C', label: 'It proves that female monkeys are generally less intelligent than males.' },
                { key: 'D', label: 'It illustrates a point he wants to make about monkeys and other creatures.' },
              ],
            },
            {
              q: 40,
              prompt: 'What does the writer find most surprising about chimpanzees?',
              options: [
                { key: 'A', label: 'They can suffer from some of the same illnesses as humans.' },
                { key: 'B', label: 'They appear to treat disabled peers with consideration.' },
                { key: 'C', label: 'They have sets of social conventions that they follow.' },
                { key: 'D', label: 'The males can be quite destructive at times.' },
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
