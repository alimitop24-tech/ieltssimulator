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

export const C17T4_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'involves running in the evening', ['e'], 'E', 'Shelford Family Wild Outing holds an evening jog along the River Wale.'),
  rq(2, 1, 'Section 1', 'Matching', 'offers a chance to see newborn animals', ['b'], 'B', 'At Pugsley Beach Nature Reserve, hundreds of grey seals birth their pups ashore.'),
  rq(3, 1, 'Section 1', 'Matching', 'allows parents and children to take part in different activities', ['d'], 'D', 'Craven Discovery Centre lets children feed animals while adults try woodland crafts.'),
  rq(4, 1, 'Section 1', 'Matching', 'lets participants choose from alternative routes', ['a'], 'A', 'Perry Forest offers either an easy level stroll or a steep hill climb.'),
  rq(5, 1, 'Section 1', 'Matching', 'teaches visitors how other people help animals', ['c'], 'C', 'At Marston Hall rangers demonstrate wildlife conservation work such as pond-building.'),
  rq(6, 1, 'Section 1', 'Matching', 'is held at only a certain time of year', ['b'], 'B', 'Grey seal pupping attracts peak autumn visits at Pugsley Beach.'),
  rq(7, 1, 'Section 1', 'Matching', 'includes identifying where animals have been', ['c'], 'C', 'Marston Hall’s pine-forest walks teach families to spot animal tracks and signs.'),

  rq(8, 1, 'Section 1', 'True / False / Not Given', 'Some Hinchingbrooke Sixth Form students intend to start work immediately after leaving school.', ['true'], 'TRUE', 'The sixth form advises students planning to enter the workplace directly.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'An increasing number of students are accepted at medical school.', ['true'], 'TRUE', 'Rising numbers of sixth-formers are winning places to study medicine.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Most sixth-formers come from other schools.', ['false'], 'FALSE', 'The majority progress internally from Hinchingbrooke’s own lower school.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'External applicants must have an interview before being accepted.', ['not given'], 'NOT GIVEN', 'Entry grades and a web application form are mentioned, not interviews.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Applications can only be made via MyChoice16.', ['false'], 'FALSE', 'External applicants whose schools lack MyChoice16 apply via the school’s website form.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Visitors can talk to current students at the Open Evening.', ['not given'], 'NOT GIVEN', 'Open Evening lets visitors view facilities and ask questions, without naming students.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Students meet their tutor whenever the student requests a meeting.', ['false'], 'FALSE', 'Tutor meetings happen at a scheduled fortnightly appointment.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Load safety gear and ____ onto lorry', ['tools'], 'tools', 'Before setting out, the tree crew packs saws, safety kit and all other tools.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Briefly review the ____ at the timber yard', ['procedure'], 'procedure', 'On arrival at the yard they go over the day’s felling procedure.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Choose high branch anchor with sufficient ____', ['strength'], 'strength', 'Gary anchors his harness to a bough with enough strength to hold his weight.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Attach pulley and heavy ____ to upper limbs', ['rope'], 'rope', 'A pulley and thick rope control upper branches overhanging the fence.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'Position warning signs near the ____', ['footpath'], 'footpath', 'Warning notices are placed beside the public footpath beyond the fence.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Watch climber above and passing ____ below', ['pedestrians'], 'pedestrians', 'Supervisor Ivars monitors both Gary in the canopy and pedestrians below.'),
  rq(21, 2, 'Section 2', 'Note Completion', 'Feed cut branches into machine to create wood ____', ['chippings'], 'chippings', 'Mikael processes felled branches through a chipper into wood chippings.'),

  rq(22, 2, 'Section 2', 'Table Completion', 'Residential: Working underfloor in a ____', ['narrow area'], 'narrow area', 'Residential plumbers work under floors in a narrow area roughly 35 cm deep.'),
  rq(23, 2, 'Section 2', 'Table Completion', 'Always use the appropriate ____ for each tool', ['cutting chart'], 'cutting chart', 'Strict drilling limits require checking the cutting chart for every tool.'),
  rq(24, 2, 'Section 2', 'Table Completion', 'Consider how different ____ will be affected', ['tradespeople'], 'tradespeople', 'Plumbers must take care not to disrupt electricians and other tradespeople.'),
  rq(25, 2, 'Section 2', 'Table Completion', 'Take images to locate important materials like ____', ['reinforcing steel', 'steel'], '(reinforcing) steel', 'Commercial teams X-ray slabs so drills avoid hidden reinforcing steel.'),
  rq(26, 2, 'Section 2', 'Table Completion', 'Service: Providing quick, ____ solutions', ['cost-effective', 'cost effective'], 'cost-effective', 'Service plumbers diagnose faults rapidly and deliver cost-effective repairs.'),
  rq(27, 2, 'Section 2', 'Table Completion', 'Deal well with people experiencing ____ or disruption', ['inconvenience'], 'inconvenience', 'Strong customer skills soothe clients facing disruption and inconvenience.'),

  rq(28, 3, 'Section 3', 'Summary Completion', 'Quarantined dormice were examined by ____', ['vets'], 'vets', 'Before release in Wensleydale, specialists and vets checked the quarantined dormice.'),
  rq(29, 3, 'Section 3', 'Summary Completion', 'Dormice were placed in wooden boxes in ____', ['pairs'], 'pairs', 'The 40 dormice were paired into 20 breeding pairs inside mesh-enclosed boxes.'),
  rq(30, 3, 'Section 3', 'Summary Completion', 'Delivered regular supplies of ____ inside protective cages', ['food'], 'food', 'Keepers delivered fresh food into the wire cages for 10 days before opening exits.'),
  rq(31, 3, 'Section 3', 'Summary Completion', 'Cages removed ahead of winter ____', ['hibernation'], 'hibernation', 'Enclosures were cleared in October before the dormice began hibernation.'),
  rq(32, 3, 'Section 3', 'Multiple Choice', 'Ian White hopes the Wensleydale dormouse group will', ['d'], 'D', 'He wants them to spread and connect with a second group released three miles away.'),
  rq(33, 3, 'Section 3', 'Multiple Choice', 'What aspect of woodland history does White explain?', ['a'], 'A', 'Traditional coppicing helped dormice, while modern roads and lost hedges broke habitats.'),
  rq(34, 3, 'Section 3', 'Multiple Choice', 'Why is dormouse woodland conservation valuable more broadly?', ['b'], 'B', 'Protecting suitable woods for dormice safeguards dozens of other woodland species too.'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'Helen Meech sees public enthusiasm for dormice as helpful because', ['b'], 'B', 'It helps people grow comfortable sharing British landscapes with wildlife again.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', 'What point does Meech make about larger native species overall?', ['d'], 'D', 'Reintroducing missing species could help restore damaged ecosystems.'),
  rq(37, 3, 'Section 3', 'Matching', 'has already begun to settle in Britain without human assistance', ['e'], 'E', 'Wild boars have naturally re-established themselves across several British woods.'),
  rq(38, 3, 'Section 3', 'Matching', 'would be unlikely to try to come into contact with people', ['a'], 'A', 'Naturally shy, the lynx stays deep inside woodland away from humans and livestock.'),
  rq(39, 3, 'Section 3', 'Matching', 'could bring considerable financial benefits to one area', ['c'], 'C', 'Reintroducing wolves in the Scottish Highlands could generate millions in tourism.'),
  rq(40, 3, 'Section 3', 'Matching', 'is part of a scheme that repays farmers if it kills any of their animals', ['d'], 'D', 'Mainland European sea-eagle schemes compensate farmers for occasional livestock losses.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Outdoor Activities & Hinchingbrooke School Sixth Form',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–7 · Outdoor activities for all the family',
          boxTitle: 'Activities A–F',
          instruction: 'Look at the six activity descriptions, A–F. Which activity does each statement describe?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Perry Forest' },
            { key: 'B', label: 'Pugsley Beach Nature Reserve' },
            { key: 'C', label: 'Marston Hall' },
            { key: 'D', label: 'Craven Discovery Centre' },
            { key: 'E', label: 'Shelford Family Wild Outing' },
            { key: 'F', label: 'Garston Park' },
          ],
          items: [
            { q: 1, label: 'involves running in the evening' },
            { q: 2, label: 'offers a chance to see newborn animals' },
            { q: 3, label: 'allows parents and children to take part in different activities' },
            { q: 4, label: 'lets participants choose from alternative routes' },
            { q: 5, label: 'teaches visitors how other people help animals' },
            { q: 6, label: 'is held at only a certain time of year' },
            { q: 7, label: 'includes identifying where animals have been' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 8–14 · Hinchingbrooke School Sixth Form',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 8, text: 'Some Hinchingbrooke Sixth Form students intend to start work immediately after leaving school.' },
            { q: 9, text: 'An increasing number of students are accepted at medical school.' },
            { q: 10, text: 'Most sixth-formers come from other schools.' },
            { q: 11, text: 'External applicants must have an interview before being accepted.' },
            { q: 12, text: 'Applications can only be made via MyChoice16.' },
            { q: 13, text: 'Visitors can talk to current students at the Open Evening.' },
            { q: 14, text: 'Students meet their tutor whenever the student requests a meeting.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Tree Cutters at Work & Plumbing Skills',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'flowchart',
          title: 'Cutting down a big tree',
          instruction: 'Complete the flow chart below. Choose ONE WORD ONLY from the text for each answer.',
          steps: [
            ['Complete safety checks, then load protective clothing and ', { q: 15 }, ' onto the lorry.'],
            ['Arrive at the timber yard and briefly go over the day’s ', { q: 16 }, '.'],
            ['Climb up to fix a high anchor branch with sufficient ', { q: 17 }, ' to hold the climber’s weight.'],
            ['Cut lower branches inside the yard, then lower overhanging upper limbs using a pulley and thick ', { q: 18 }, '.'],
            ['Set up clear warning signs beside the grass verge and public ', { q: 19 }, '.'],
            ['Keep close watch on both the climber overhead and passing ', { q: 20 }, ' below.'],
            ['Pass felled branches back over the fence into the wood chipper to make ', { q: 21 }, '.'],
          ],
        },
        {
          type: 'table',
          title: 'The work of plumbers',
          instruction: 'Complete the table below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          headers: ['Type of plumber', 'Work-related issues', 'Skills / Actions needed'],
          rows: [
            [
              ['Residential'],
              ['Working underfloor in a ', { q: 22 }, '; Dealing with a wood product'],
              ['Plan carefully; Always use the appropriate ', { q: 23 }, ' for each tool; Consider how different ', { q: 24 }, ' will be affected'],
            ],
            [
              ['Commercial'],
              ['Working with advanced equipment designed for integrated systems'],
              ['Fully comprehend instructions; Take images of structures to locate important materials like ', { q: 25 }],
            ],
            [
              ['Service'],
              ['Diagnosing problems; Working with unfamiliar fittings like a shower unit; Providing quick, ', { q: 26 }, ' solutions'],
              ['Deal well with people who have a lot of ', { q: 27 }, ' or disruption'],
            ],
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Why It Is Important to Save Species Like the Dormouse',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'notes',
          title: 'The procedure for the dormouse reintroduction in Wensleydale',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Before release in Wensleydale, quarantined dormice were examined by ', { q: 28 }, ' and divided into ', { q: 29 }, ' inside wooden tree-boxes surrounded by wire cages.'],
                ['After 10 days of receiving ', { q: 30 }, ', small exits were opened for safe foraging, and all cages were cleared in October ahead of winter ', { q: 31 }, '.'],
              ],
            },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 32–36',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 32,
              prompt: 'Ian White hopes the Wensleydale dormouse colony will',
              options: [
                { key: 'A', label: 'adapt easily to surviving outside woodland areas.' },
                { key: 'B', label: 'expand faster than any earlier UK release.' },
                { key: 'C', label: 'replace lost hedgerows with coppiced trees.' },
                { key: 'D', label: 'mix with another dormouse group released nearby.' },
              ],
            },
            {
              q: 33,
              prompt: 'What does Ian White explain about UK woodland changes?',
              options: [
                { key: 'A', label: 'Modern roads and lost hedgerows broke up natural dormouse habitats.' },
                { key: 'B', label: 'Traditional coppicing forced dormice out of northern valleys.' },
                { key: 'C', label: 'Climatic shifts ruined winter hibernation sites a century ago.' },
                { key: 'D', label: 'Predators wiped out dormice once farms expanded.' },
              ],
            },
            {
              q: 34,
              prompt: 'White argues that protecting woods for dormice is worthwhile because',
              options: [
                { key: 'A', label: 'dormice attract vital funding for rural landowners.' },
                { key: 'B', label: 'steps taken will also benefit many other animals.' },
                { key: 'C', label: 'dormice can quickly rebuild damaged timber farms.' },
                { key: 'D', label: 'few other mammals require dense hedgerows.' },
              ],
            },
            {
              q: 35,
              prompt: 'According to Helen Meech, public support for dormice shows that',
              options: [
                { key: 'A', label: 'people prefer small harmless animals over predators.' },
                { key: 'B', label: 'the public can grow comfortable sharing the landscape with wildlife.' },
                { key: 'C', label: 'tourism revenue matters more than ecological goals.' },
                { key: 'D', label: 'rewilding schemes should avoid urban parks.' },
              ],
            },
            {
              q: 36,
              prompt: 'What general point does Meech make about reintroducing large lost species?',
              options: [
                { key: 'A', label: 'Farmers should receive subsidies before releases begin.' },
                { key: 'B', label: 'Public consultation guarantees zero livestock losses.' },
                { key: 'C', label: 'Unlicensed releases work best when kept secret.' },
                { key: 'D', label: 'Their presence could revive some damaged environments.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 37–40 · Large native species',
          boxTitle: 'List of Animals',
          instruction: 'Match each statement with the correct animal, A–E.',
          options: [
            { key: 'A', label: 'The lynx' },
            { key: 'B', label: 'The beaver' },
            { key: 'C', label: 'The wolf' },
            { key: 'D', label: 'The sea eagle' },
            { key: 'E', label: 'The wild boar' },
          ],
          items: [
            { q: 37, label: 'It has already begun to settle in Britain without human assistance.' },
            { q: 38, label: 'It would be unlikely to try to come into contact with people.' },
            { q: 39, label: 'It could bring considerable financial benefits to one area.' },
            { q: 40, label: 'There is a scheme to repay farmers if it kills any of their animals.' },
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
