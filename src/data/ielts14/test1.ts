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

export const C14T1_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'True / False / Not Given', 'Transition care is accessible solely after hospital care.', ['true'], 'TRUE', 'The text states entry is permitted exclusively directly from a hospital.'),
  rq(2, 1, 'Section 1', 'True / False / Not Given', 'Transition care can be either short term or long term.', ['false'], 'FALSE', 'The programme is strictly time-limited rather than permanent.'),
  rq(3, 1, 'Section 1', 'True / False / Not Given', 'All transition care users are required to pay toward costs.', ['false'], 'FALSE', 'Patients contribute only if their financial circumstances allow.'),
  rq(4, 1, 'Section 1', 'True / False / Not Given', 'Home-based transition care is restricted to people living alone.', ['not given'], 'NOT GIVEN', 'Living alone is never mentioned in the summary.'),
  rq(5, 1, 'Section 1', 'True / False / Not Given', 'Care can sometimes be delivered on hospital grounds.', ['true'], 'TRUE', 'It lists a dedicated hospital wing as a live-in option.'),
  rq(6, 1, 'Section 1', 'True / False / Not Given', 'Leaving a care home temporarily could forfeit your place.', ['false'], 'FALSE', 'Your subsidised residential place is reserved until you return.'),

  rq(7, 1, 'Section 1', 'Matching Information', 'Zips on this bag can be awkward to pull.', ['c'], 'C', 'Foxton zips snag at corners and need firm pulling when full.'),
  rq(8, 1, 'Section 1', 'Matching Information', 'Dropping this bag may cause severe damage.', ['e'], 'E', 'Impact testing tore a corner of the Travelsure 35 severely.'),
  rq(9, 1, 'Section 1', 'Matching Information', 'Several handle issues affect this bag.', ['a'], 'A', 'Flyer B3 has flimsy pull, rigid top, and awkward side handles.'),
  rq(10, 1, 'Section 1', 'Matching Information', 'Offers strong protection against rain and water.', ['b'], 'B', 'Lightglide contents remained dry even near zips during rain testing.'),
  rq(11, 1, 'Section 1', 'Matching Information', 'Comes in many decorative fabric patterns.', ['e'], 'E', 'Travelsure 35 is offered in diverse patterned fabrics.'),
  rq(12, 1, 'Section 1', 'Matching Information', 'Somewhat awkward to manoeuvre or pull.', ['d'], 'D', 'Skybag felt heavy and awkward to steer on rougher floors.'),
  rq(13, 1, 'Section 1', 'Matching Information', 'Contains exactly one zipped interior pocket.', ['d'], 'D', 'Skybag includes a single zipped pocket inside the lid.'),
  rq(14, 1, 'Section 1', 'Matching Information', 'Features an adjustable-height trolley handle.', ['b'], 'B', 'Lightglide lets users set the pull handle to two heights.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'Where can staff purchase campus parking permits?', ['hospitality department', 'the hospitality department'], 'Hospitality Department', 'Annual permits are sold by the Hospitality Department.'),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'Which publication specifies the dates of term time?', ['academic calendar', 'the academic calendar'], 'academic calendar', 'Term dates are listed in the academic calendar.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'When do annual permits begin to be valid?', ['1st october', '1 october', 'october 1', 'october 1st'], '1(st) October', 'Annual permits cover the year starting 1st October.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'Who issues parking fines for breaches?', ['nominated contractor', 'the nominated contractor'], 'nominated contractor', 'The nominated contractor issues Penalty Charge Notices.'),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'What must guests display while parked?', ['permits', 'pre-arranged permits'], 'permits', 'Visitors must display pre-arranged permits in their vehicles.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'Which building are nursery drop-off bays outside?', ['concorde building', 'outside concorde building'], 'Concorde Building', 'The ten-minute bays sit outside Concorde Building.'),

  rq(21, 2, 'Section 2', 'Sentence Completion', 'Minimum service with one employer for SMP?', ['26 weeks', 'twenty-six weeks'], '26 weeks', 'Employees need at least 26 weeks with the same employer.'),
  rq(22, 2, 'Section 2', 'Sentence Completion', 'Duration of percentage-based SMP payment?', ['six weeks', '6 weeks'], 'six weeks', '90% of average earnings is paid for six weeks.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'Weekly rate for the second stage of SMP?', ['£112.75', '112.75'], '£112.75', 'The remaining 33 weeks pay £112.75 per week.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', 'Maximum period Maternity Allowance is paid?', ['39 weeks'], '39 weeks', 'MA runs for up to 39 weeks.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'Where can applicants collect MA forms?', ['antenatal clinics'], 'antenatal clinics', 'Forms are stocked in antenatal clinics nationwide.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', 'What besides income shapes Child Tax Credit amounts?', ['personal circumstances'], 'personal circumstances', 'Amounts depend on income and personal circumstances.'),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'What form do Sure Start Maternity Payments take?', ['grants', 'individual grants'], 'grants', 'They are one-off grants towards baby costs.'),

  rq(28, 3, 'Section 3', 'Matching Headings', 'Section A', ['ii'], 'ii', 'Discusses the importance of written records and early writing surfaces.'),
  rq(29, 3, 'Section 3', 'Matching Headings', 'Section B', ['viii'], 'viii', 'Describes step-by-step how papyrus sheets were manufactured.'),
  rq(30, 3, 'Section 3', 'Matching Headings', 'Section C', ['vii'], 'vii', 'Covers both preservation (tomb, ash, sand) and destruction (burning libraries).'),
  rq(31, 3, 'Section 3', 'Matching Headings', 'Section D', ['iii'], 'iii', 'Lists diverse practical and ecological uses beyond writing.'),
  rq(32, 3, 'Section 3', 'Matching Headings', 'Section E', ['vi'], 'vi', 'Explains how mulberry paper displaced papyrus.'),
  rq(33, 3, 'Section 3', 'Multiple Choice', 'Main drawback of animal skins and wood strips?', ['a'], 'A', 'They were less permanent and wore out quickly.'),
  rq(34, 3, 'Section 3', 'Multiple Choice', 'Why were wet papyrus strips hammered?', ['b'], 'B', 'Hammering bonded the two perpendicular pith layers together.'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'Point implied by burning libraries and texts?', ['d'], 'D', 'Rulers sought to erase unwelcome ideas and keep populations uninformed.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', 'Why is Thor Heyerdahl mentioned?', ['c'], 'C', 'His papyrus vessel Ra showed boats made from it could cross oceans.'),
  rq(37, 3, 'Section 3', 'Multiple Choice', 'Writer’s conclusion regarding papyrus today?', ['b'], 'B', 'Its lasting importance lies in its historical role rather than modern use.'),
  rq(38, 3, 'Section 3', 'Summary Completion', 'Damaged by mould or eaten by ____', ['insects'], 'insects', 'Moist settings caused mould and holes chewed by insects.'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Discovered inside a 5,000-year-old ____ in Egypt', ['tomb'], 'tomb', 'The oldest known scroll came from an Egyptian tomb near Memphis.'),
  rq(40, 3, 'Section 3', 'Summary Completion', 'Saved at Herculaneum by a major ____ in 79 CE', ['eruption'], 'eruption', 'Ash from Mount Vesuvius’s eruption protected the scrolls.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Transition care & Cabin bags',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'tfng',
          title: 'Questions 1–6 · Transition care for the elderly',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            { q: 1, text: 'Only patients coming straight from hospital can access transition care.' },
            { q: 2, text: 'Transition care can be either long term or short term.' },
            { q: 3, text: 'Every recipient of transition care must pay towards the cost.' },
            { q: 4, text: 'Home-based transition care is solely for older people living alone.' },
            { q: 5, text: 'Transition care can sometimes be delivered on a hospital site.' },
            { q: 6, text: 'Temporarily leaving a care home for transition care risks losing your place.' },
          ],
        },
        {
          type: 'match',
          title: 'Questions 7–14 · Cabin bags for air travel',
          instruction: 'Which review (A–E) mentions each point? Letters may be used more than once.',
          options: [
            { key: 'A', label: 'Flyer B3' },
            { key: 'B', label: 'Lightglide' },
            { key: 'C', label: 'Foxton' },
            { key: 'D', label: 'Skybag' },
            { key: 'E', label: 'Travelsure 35' },
          ],
          items: [
            { q: 7, label: 'The zips on this carry-on can be difficult to pull.' },
            { q: 8, label: 'This bag may suffer heavy damage if dropped.' },
            { q: 9, label: 'Several distinct problems affect the handles.' },
            { q: 10, label: 'This suitcase provides strong water resistance.' },
            { q: 11, label: 'There is a wide choice of fabric patterns.' },
            { q: 12, label: 'This model is not easy to manoeuvre around.' },
            { q: 13, label: 'It has just a single zipped pocket inside.' },
            { q: 14, label: 'The height of the pull handle can be adjusted.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Parking policy & Maternity benefits',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · College car parking policy – staff',
          instruction: 'Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the text.',
          items: [
            { q: 15, segments: ['Where can you purchase campus parking permits? ', { q: 15, placeholder: 'Up to 3 words', width: 'lg' }] },
            { q: 16, segments: ['Which document lists term-time dates? ', { q: 16, placeholder: 'Up to 3 words', width: 'lg' }] },
            { q: 17, segments: ['When do annual permits start taking effect? ', { q: 17, placeholder: 'Date' }] },
            { q: 18, segments: ['Who issues fines for incorrect parking? ', { q: 18, placeholder: 'Up to 3 words', width: 'lg' }] },
            { q: 19, segments: ['What must visitors display in their cars? ', { q: 19, placeholder: 'Word' }] },
            { q: 20, segments: ['Where is the nursery pick-up area located? ', { q: 20, placeholder: 'Building name', width: 'lg' }] },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 21–27 · Maternity benefits',
          instruction: 'Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text.',
          items: [
            { q: 21, segments: ['Minimum time employed by one company for SMP? ', { q: 21, placeholder: 'Time period' }] },
            { q: 22, segments: ['How long is SMP paid as a share of earnings? ', { q: 22, placeholder: 'Time period' }] },
            { q: 23, segments: ['Weekly amount paid in the second stage of SMP? ', { q: 23, placeholder: 'Amount', width: 'sm' }] },
            { q: 24, segments: ['Maximum duration Maternity Allowance is paid? ', { q: 24, placeholder: 'Time period' }] },
            { q: 25, segments: ['Where can Maternity Allowance forms be picked up? ', { q: 25, placeholder: 'Up to 2 words', width: 'lg' }] },
            { q: 26, segments: ['Besides income, what else shapes Child Tax Credit? ', { q: 26, placeholder: 'Up to 2 words', width: 'lg' }] },
            { q: 27, segments: ['What are Sure Start Maternity Payments? ', { q: 27, placeholder: 'One word' }] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Papyrus',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–32 · Matching Headings',
          instruction: 'Choose the correct heading (i–viii) for Sections A–E.',
          options: [
            { key: 'i', label: 'Solving the puzzle of a papyrus document' },
            { key: 'ii', label: 'The importance of written records and ways of recording them' },
            { key: 'iii', label: 'Using papyrus for varied purposes' },
            { key: 'iv', label: 'Ideas for future uses of papyrus' },
            { key: 'v', label: 'Cultivating papyrus and alternate methods' },
            { key: 'vi', label: 'The decline of papyrus use' },
            { key: 'vii', label: 'Preservation and destruction of papyrus records' },
            { key: 'viii', label: 'How papyrus sheets were produced' },
          ],
          items: [
            { q: 28, label: 'Section A' },
            { q: 29, label: 'Section B' },
            { q: 30, label: 'Section C' },
            { q: 31, label: 'Section D' },
            { q: 32, label: 'Section E' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 33–37',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 33,
              prompt: 'What drawback applied to animal skins and wooden strips?',
              options: [
                { key: 'A', label: 'They did not last long.' },
                { key: 'B', label: 'They were hard to store.' },
                { key: 'C', label: 'They lacked flexibility.' },
                { key: 'D', label: 'Fire destroyed them easily.' },
              ],
            },
            {
              q: 34,
              prompt: 'Why were papyrus strips hammered during production?',
              options: [
                { key: 'A', label: 'to squeeze out moisture' },
                { key: 'B', label: 'to bond the two layers together' },
                { key: 'C', label: 'to make cutting easier' },
                { key: 'D', label: 'to align strips at right angles' },
              ],
            },
            {
              q: 35,
              prompt: 'Mentioning burnt libraries implies that',
              options: [
                { key: 'A', label: 'knowledge causes both harm and good.' },
                { key: 'B', label: 'better storage methods are needed.' },
                { key: 'C', label: 'culture depends on more than writing.' },
                { key: 'D', label: 'rulers may try to keep people uninformed.' },
              ],
            },
            {
              q: 36,
              prompt: 'Why does the text mention Thor Heyerdahl?',
              options: [
                { key: 'A', label: 'Papyrus served as voyage food.' },
                { key: 'B', label: 'Ancient Egyptians navigated skilfully.' },
                { key: 'C', label: 'Papyrus boats could survive ocean voyages.' },
                { key: 'D', label: 'Egyptians understood ecological value.' },
              ],
            },
            {
              q: 37,
              prompt: 'What does the writer conclude about papyrus nowadays?',
              options: [
                { key: 'A', label: 'It is greener than standard paper.' },
                { key: 'B', label: 'Its significance lies in the past.' },
                { key: 'C', label: 'It remains ideal for certain documents.' },
                { key: 'D', label: 'Its use should be actively revived.' },
              ],
            },
          ],
        },
        {
          type: 'notes',
          title: 'Questions 38–40 · How papyrus documents survived',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                [
                  'Cellulose-rich papyrus decays in damp settings through mould or damage by ',
                  { q: 38, placeholder: 'One word' },
                  '.',
                ],
                [
                  'Dry climates preserve it well: an ancient roll came from a 5,000-year-old ',
                  { q: 39, placeholder: 'One word' },
                  ' in Egypt.',
                ],
                [
                  'At Herculaneum, ash from a major ',
                  { q: 40, placeholder: 'One word' },
                  ' in 79 CE protected nearly 2,000 scrolls.',
                ],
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
