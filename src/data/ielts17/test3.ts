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

export const C17T3_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'There is very little shade on this walk.', ['e'], 'E', 'Brownwater Trail runs in the open and warns walkers to wear a sun hat.'),
  rq(2, 1, 'Section 1', 'Matching', 'This walk includes some steep sections.', ['d'], 'D', 'Bay Red Valley involves demanding uphill and downhill stretches.'),
  rq(3, 1, 'Section 1', 'Matching', 'This walk offers a choice of route.', ['a'], 'A', 'Grove Mill gives walkers either the yellow path or the blue path.'),
  rq(4, 1, 'Section 1', 'Matching', 'There is a special site for watching wildlife on this walk.', ['d'], 'D', 'Bay Red Valley features a raised viewing platform to spot deer.'),
  rq(5, 1, 'Section 1', 'Matching', 'Dogs must not be allowed to run freely on this walk.', ['e'], 'E', 'On Brownwater Trail, dogs must remain on a lead past the gardens.'),
  rq(6, 1, 'Section 1', 'Matching', 'You can sit down in several places on this walk.', ['c'], 'C', 'Fern Way is lined with benches along the route for resting.'),

  rq(7, 1, 'Section 1', 'True / False / Not Given', 'Sally Hanugoldi is still renting the property with Poppi Properties.', ['false'], 'FALSE', 'She describes herself as a former tenant warning others away.'),
  rq(8, 1, 'Section 1', 'True / False / Not Given', 'Sally was the first person to view the property.', ['not given'], 'NOT GIVEN', 'The text mentions an early morning viewing, not whether anyone looked earlier.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Sally made a quick decision to rent the property.', ['true'], 'TRUE', 'Impressed by the location, she paid a deposit and two months’ rent right away.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'The flat was on a lower level than Sally had expected.', ['false'], 'FALSE', 'She was surprised it was high up on the 12th floor, not lower down.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', "Lillee's behaviour towards Sally changed over time.", ['true'], 'TRUE', 'Friendly before signing, Lillee became distant and unreachable once Sally moved in.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'The flat was unfurnished when Sally moved in.', ['not given'], 'NOT GIVEN', 'An oven and carpets are mentioned, but full furnishing status is not stated.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Sally employed someone to clean the carpets.', ['false'], 'FALSE', 'No cleaner came, so Sally vacuumed the carpets herself.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'The landlord raised the rent while Sally was living in the flat.', ['not given'], 'NOT GIVEN', 'She complains about high rent and being denied landlord contact, not a rent hike.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Ask for an ____ meeting with your immediate manager', ['informal'], 'informal', 'Start by requesting an informal discussion with your direct manager.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Check Company Handbook, intranet or HR/Personnel ____', ['manual'], 'manual', 'Consult the HR/Personnel manual for written grievance rules.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Write a letter giving a practical ____ if possible', ['solution'], 'solution', 'Describe the complaint in writing and suggest a workable solution.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Bring a union representative or a ____ to the grievance meeting', ['colleague'], 'colleague', 'You have the right to bring a work colleague or union representative.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'If unhappy with decision, appeal for a meeting with a more ____ manager', ['senior'], 'senior', 'Ask for a second meeting chaired by a more senior manager.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Resolve dispute through internal or external ____', ['mediation'], 'mediation', 'Consider internal or independent external mediation.'),
  rq(21, 2, 'Section 2', 'Note Completion', 'Make a claim to an employment tribunal within ____ of the event', ['3 months', 'three months'], '3 months / three months', 'Claims must reach a tribunal within 3 / three months of the incident.'),

  rq(22, 2, 'Section 2', 'Sentence Completion', 'Private hire drivers carry only passengers pre-booked through their ____.', ['operator'], 'operator', 'Unlike street-hail taxis, private hire drivers work solely via their operator.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'Drivers assist passengers experiencing ____ mobility problems.', ['physical'], 'physical', 'Part of the job involves assisting travellers with physical mobility difficulties.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', 'The busiest working periods usually occur during the ____.', ['evenings'], 'evenings', 'Although hours are flexible, demand peaks in the evenings.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'Two-thirds of licensed UK drivers are ____.', ['self-employed', 'self employed'], 'self-employed', 'Around 66% of drivers work on a self-employed basis.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', 'Many councils test applicants on their knowledge of local ____.', ['geography'], 'geography', 'Licensing tests frequently assess knowledge of local geography.'),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'Training in basic ____ skills can help candidates find driving roles.', ['mechanical'], 'mechanical', 'Employers appreciate qualifications including basic mechanical skills.'),

  rq(28, 3, 'Section 3', 'Matching Headings', 'Paragraph A', ['vi'], 'vi', 'Describes David Westwood’s six-generation family rhubarb business spanning 62 years.'),
  rq(29, 3, 'Section 3', 'Matching Headings', 'Paragraph B', ['vii'], 'vii', 'Explains why Yorkshire’s Rhubarb Triangle had ideal soil, coal fuel, ash and soot.'),
  rq(30, 3, 'Section 3', 'Matching Headings', 'Paragraph C', ['ii'], 'ii', 'Contrasts coarse green rhubarb with sweet, tender forced pink stalks chefs prize.'),
  rq(31, 3, 'Section 3', 'Matching Headings', 'Paragraph D', ['i'], 'i', 'Shows how two slow outdoor summers plus frosty timing beat artificial hormone forcing.'),
  rq(32, 3, 'Section 3', 'Matching Headings', 'Paragraph E', ['iv'], 'iv', 'Depicts teams of pullers picking arm-length stems carefully by candlelight.'),
  rq(33, 3, 'Section 3', 'Matching Headings', 'Paragraph F', ['v'], 'v', 'Recounts the Victorian accident with warm stable manure that began forced growing.'),
  rq(34, 3, 'Section 3', 'Multiple Choice', 'According to Paragraph A, David Westwood stresses forced rhubarb’s', ['c'], 'C', 'Westwood insists no other region grows forced rhubarb better than Yorkshire.'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'In Paragraph C, consumers prefer forced rhubarb because it is', ['b'], 'B', 'Its slender pink stems have a delicate flavour and tender texture.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', 'Paragraph F suggests the forced rhubarb technique was discovered', ['a'], 'A', 'A discarded crown accidentally sprouted under a warm heap of manure.'),
  rq(37, 3, 'Section 3', 'Summary Completion', 'Shoots grow so quickly in dark sheds they make gentle ____ sounds', ['popping'], 'popping', 'Fast-expanding rhubarb buds emit faint popping noises inside silent sheds.'),
  rq(38, 3, 'Section 3', 'Summary Completion', 'Specialist harvesters called ____ work bent double in dark sheds', ['pullers'], 'pullers', 'Experienced teams known as pullers select and harvest the stems.'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Harvesting takes place by the light of a ____', ['candle'], 'candle', 'Pullers inspect rows by flickering candle light because bright lamps spoil colour.'),
  rq(40, 3, 'Section 3', 'Summary Completion', 'Only stems about the length of a human ____ are picked', ['arm'], 'arm', 'Pullers select stalks measuring roughly the length of an arm.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Local Countryside Walks & Poppi Properties',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–6 · Local countryside walks',
          boxTitle: 'Walks A–E',
          instruction: 'Look at the five descriptions of local walks, A–E. Which walk does each statement refer to?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Grove Mill' },
            { key: 'B', label: 'Blackhill Trail' },
            { key: 'C', label: 'Fern Way' },
            { key: 'D', label: 'Bay Red Valley' },
            { key: 'E', label: 'Brownwater Trail' },
          ],
          items: [
            { q: 1, label: 'There is very little shade on this walk.' },
            { q: 2, label: 'This walk includes some steep sections.' },
            { q: 3, label: 'This walk offers a choice of route.' },
            { q: 4, label: 'There is a special site for watching wildlife on this walk.' },
            { q: 5, label: 'Dogs must not be allowed to run freely on this walk.' },
            { q: 6, label: 'You can sit down in several places on this walk.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 7–14 · Poppi Properties',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 7, text: 'Sally Hanugoldi is still renting the property with Poppi Properties.' },
            { q: 8, text: 'Sally was the first person to view the property.' },
            { q: 9, text: 'Sally made a quick decision to rent the property.' },
            { q: 10, text: 'The flat was on a lower level than Sally had expected.' },
            { q: 11, text: "Lillee's behaviour towards Sally changed over time." },
            { q: 12, text: 'The flat was unfurnished when Sally moved in.' },
            { q: 13, text: 'Sally employed someone to clean the carpets.' },
            { q: 14, text: 'The landlord raised the rent while Sally was living in the flat.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Complaint Procedure & Taxi Driving',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'flowchart',
          title: 'Raising a grievance at work',
          instruction: 'Complete the flow chart below. Choose ONE WORD AND/OR A NUMBER from the text for each answer.',
          steps: [
            ['Ask to see your immediate manager on an ', { q: 15 }, ' basis to explain the problem.'],
            ['If not satisfied, check grievance details in the Company Handbook, intranet or HR/Personnel ', { q: 16 }, '.'],
            ['Write to your employer explaining the issue and offering a practical ', { q: 17 }, ' if possible.'],
            ['Attend a formal meeting accompanied by a union representative or a ', { q: 18 }, '.'],
            ['If dissatisfied with the written decision, appeal for a meeting chaired by a more ', { q: 19 }, ' manager.'],
            ['Try to settle remaining disputes using internal or external ', { q: 20 }, '.'],
            ['If unresolved, take your case to an employment tribunal within ', { q: 21 }, ' of the event date.'],
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 22–27 · Driving a taxi or private hire vehicle',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 22, segments: ['Private hire drivers only carry passengers who have pre-booked with their ', { q: 22 }, '.'] },
            { q: 23, segments: ['Drivers are expected to assist travellers who experience ', { q: 23 }, ' mobility difficulties.'] },
            { q: 24, segments: ['The busiest demand for drivers typically arises during the ', { q: 24 }, '.'] },
            { q: 25, segments: ['The majority of UK taxi and private hire drivers are ', { q: 25 }, '.'] },
            { q: 26, segments: ['Local councils often require applicants to pass a test on local ', { q: 26 }, '.'] },
            { q: 27, segments: ['Qualifications covering basic ', { q: 27 }, ' skills are valued by employers.'] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Forced Rhubarb',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–33',
          boxTitle: 'List of Headings',
          instruction: 'Choose the correct heading for each paragraph, A–F, from the list below.',
          options: [
            { key: 'i', label: 'The extra time is worth it' },
            { key: 'ii', label: 'The preferred rhubarb for consumers' },
            { key: 'iii', label: "Yorkshire's declining air quality" },
            { key: 'iv', label: 'Observing the selection process' },
            { key: 'v', label: 'Suggesting a possible beginning' },
            { key: 'vi', label: 'A long-standing family business' },
            { key: 'vii', label: 'The best region for forced rhubarb' },
          ],
          items: [
            { q: 28, label: 'Paragraph A' },
            { q: 29, label: 'Paragraph B' },
            { q: 30, label: 'Paragraph C' },
            { q: 31, label: 'Paragraph D' },
            { q: 32, label: 'Paragraph E' },
            { q: 33, label: 'Paragraph F' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 34–36',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 34,
              prompt: 'In Paragraph A, David Westwood emphasises forced rhubarb’s',
              options: [
                { key: 'A', label: 'popularity outside Yorkshire.' },
                { key: 'B', label: 'increasing difficulty to grow.' },
                { key: 'C', label: 'superiority over other types of rhubarb.' },
                { key: 'D', label: 'changing appearance in recent years.' },
              ],
            },
            {
              q: 35,
              prompt: 'Why is forced rhubarb appealing in Paragraph C?',
              options: [
                { key: 'A', label: 'It can be harvested throughout the summer.' },
                { key: 'B', label: 'Its slender stems look attractive and are pleasant to eat.' },
                { key: 'C', label: 'It reminds buyers of traditional school pies.' },
                { key: 'D', label: 'Over 200 Yorkshire farms now produce it.' },
              ],
            },
            {
              q: 36,
              prompt: 'According to Paragraph F, forced rhubarb growing began',
              options: [
                { key: 'A', label: 'by accident when a crown landed under warm manure.' },
                { key: 'B', label: 'as an intentional experiment by Victorian chefs.' },
                { key: 'C', label: 'after stable boys tried shielding plants from snow.' },
                { key: 'D', label: 'through techniques imported from Holland.' },
              ],
            },
          ],
        },
        {
          type: 'notes',
          title: 'Growing forced rhubarb',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Inside dark heated sheds, rapidly growing rhubarb buds make slight ', { q: 37 }, ' sounds before harvest.'],
                ['Specialist workers called ', { q: 38 }, ' move down 40-metre rows using light from a ', { q: 39 }, ' to avoid spoiling the pink colour.'],
                ['They pick only tender stalks measuring roughly the length of a human ', { q: 40 }, '.'],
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
