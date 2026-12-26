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

export const C14T2_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching Information', 'Enjoying the view from the bedroom window', ['c'], 'C', 'Review C describes watching swimmers and surfers in the sea.'),
  rq(2, 1, 'Section 1', 'Matching Information', 'Finding reception staff welcoming', ['a'], 'A', 'Review A says check-in staff treat them warmly like old friends.'),
  rq(3, 1, 'Section 1', 'Matching Information', 'Being pleased with the bedroom', ['b'], 'B', 'Review B praises the spacious, very comfortable bedroom.'),
  rq(4, 1, 'Section 1', 'Matching Information', 'Confusion when booking a room', ['e'], 'E', 'Review E was unsure whether the online deposit went through.'),
  rq(5, 1, 'Section 1', 'Matching Information', 'Impressed by the variety of food', ['d'], 'D', 'Review D notes breakfast offered an extensive selection.'),
  rq(6, 1, 'Section 1', 'Matching Information', 'Staying at the hotel repeatedly', ['a'], 'A', 'Review A mentions returning annually for years.'),
  rq(7, 1, 'Section 1', 'Matching Information', 'Inconvenienced by crowds in the hotel', ['b'], 'B', 'Review B reports waiting for breakfast tables and full lounge seats.'),

  rq(8, 1, 'Section 1', 'True / False / Not Given', 'Walking football gained fame through a TV programme about it.', ['false'], 'FALSE', 'It grew famous via a bank television advertisement, not a programme about the sport.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Most walking netball participants are men.', ['false'], 'FALSE', 'Teams currently consist entirely of women.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Most clubs host social events for members.', ['not given'], 'NOT GIVEN', 'Club-organised social events are never stated.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Players undergo regular fitness testing.', ['not given'], 'NOT GIVEN', 'Fitness testing is not mentioned in the text.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'People new to football are encouraged to join.', ['true'], 'TRUE', 'Complete beginners with no prior experience are welcomed.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Participants may attend Active Lifestyles sessions flexibly.', ['true'], 'TRUE', 'No commitment to weekly or identical days is required.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Active Lifestyles plans to create formal clubs later.', ['true'], 'TRUE', 'They intend to form clubs once enough regulars join.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'Staff unsure about workwear rules should request ____', ['clarification'], 'clarification', 'Ask employers for clarification of what "smart" means.'),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'Some firms provide a ____ on work clothing', ['discount'], 'discount', 'Employers may offer uniforms or a clothing discount.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'Refusing safety gear may trigger ____ procedures', ['disciplinary'], 'disciplinary', 'Failing to wear PPE can result in disciplinary measures.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'Protective items must never leave staff in ____', ['pain'], 'pain', 'Safety gear should fit well and never cause pain.'),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'Firms must provide suitable ____ for safety gear', ['storage'], 'storage', 'Employers are obliged to supply proper storage space.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'Employees operating ____ may need to remove jewellery', ['machinery'], 'machinery', 'Loose jewellery creates a snagging hazard around machinery.'),

  rq(21, 2, 'Section 2', 'Note Completion', 'Prepare a ____ of unhelpful habits', ['list'], 'list', 'Draw up a list of unproductive activities and minimise them.'),
  rq(22, 2, 'Section 2', 'Note Completion', 'Declining requests can be a helpful ____', ['tool'], 'tool', 'Saying "no" selectively is an essential balance tool.'),
  rq(23, 2, 'Section 2', 'Note Completion', 'Regular workouts significantly raise ____', ['energy'], 'energy', 'Exercise boosts energy and concentration.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'Avoid ____ in the hour before sleep', ['electronics'], 'electronics', 'Unplugging from electronics aids sleep quality.'),
  rq(25, 2, 'Section 2', 'Note Completion', 'Always putting others’ ____ first drains you', ['needs'], 'needs', 'Prioritising everyone else’s needs wears you down.'),
  rq(26, 2, 'Section 2', 'Note Completion', 'Request ____ to leave earlier occasionally', ['permission'], 'permission', 'Ask a manager for permission to shorten a day occasionally.'),
  rq(27, 2, 'Section 2', 'Note Completion', 'Recognise your personal ____', ['limitations'], 'limitations', 'Stay aware of your limitations and priorities.'),

  rq(28, 3, 'Section 3', 'Matching Information', 'Why hiring bridge workers was straightforward', ['e'], 'E', 'Section E explains Depression unemployment ensured eager recruits.'),
  rq(29, 3, 'Section 3', 'Matching Information', 'A revision to the bridge’s design', ['c'], 'C', 'Section C notes scrapping early designs for a flexible suspension span.'),
  rq(30, 3, 'Section 3', 'Matching Information', 'Opposition faced by the bridge project', ['b'], 'B', 'Section B details ferry operators, critics, and 8 years of lawsuits.'),
  rq(31, 3, 'Section 3', 'Matching Information', 'Why a bridge link was desired', ['a'], 'A', 'Section A highlights ferry congestion and growing populations.'),
  rq(32, 3, 'Section 3', 'Matching Information', 'Difficulties securing project funding', ['d'], 'D', 'Section D covers Great Depression investor trouble until Bank of America helped.'),
  rq(33, 3, 'Section 3', 'Matching Information', 'Approval granted for bridge construction', ['b'], 'B', 'Section B notes the Secretary of War approved the 1924 permit.'),
  rq(34, 3, 'Section 3', 'Matching Information', 'Records set by the completed bridge', ['g'], 'G', 'Section G cites world records for main span and tower height.'),
  rq(35, 3, 'Section 3', 'Matching Information', 'Doubts that construction was achievable', ['a'], 'A', 'Section A mentions engineers doubted it could be built at all.'),
  rq(36, 3, 'Section 3', 'Sentence Completion', 'Required a ____ from the Secretary of War', ['permit'], 'permit', 'Counties had to apply for a permit granted in 1924.'),
  rq(37, 3, 'Section 3', 'Sentence Completion', 'Critics feared another ____ would destroy it', ['earthquake'], 'earthquake', 'Opponents warned a 1906-style earthquake would topple it.'),
  rq(38, 3, 'Section 3', 'Sentence Completion', 'Framework damaged by a ship and a ____', ['storm'], 'storm', 'A ship strike and severe storm delayed construction five months.'),
  rq(39, 3, 'Section 3', 'Sentence Completion', 'The final component finished was the ____', ['roadway'], 'roadway', 'The roadway was completed last, in April 1937.'),
  rq(40, 3, 'Section 3', 'Sentence Completion', 'First opened to ____ in May 1937', ['pedestrians'], 'pedestrians', 'Pedestrians walked across first in May 1937.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Wellington Hotel & Walking sports',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–7 · Five reviews of the Wellington Hotel',
          instruction: 'Which review (A–E) mentions each point? Letters may be used more than once.',
          options: [
            { key: 'A', label: 'Review A' },
            { key: 'B', label: 'Review B' },
            { key: 'C', label: 'Review C' },
            { key: 'D', label: 'Review D' },
            { key: 'E', label: 'Review E' },
          ],
          items: [
            { q: 1, label: 'liking the view seen from the bedroom window' },
            { q: 2, label: 'finding reception staff welcoming' },
            { q: 3, label: 'being pleased with the bedroom itself' },
            { q: 4, label: 'experiencing confusion while booking' },
            { q: 5, label: 'being impressed by the selection of food' },
            { q: 6, label: 'visiting the hotel regularly' },
            { q: 7, label: 'feeling inconvenienced by crowds' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 8–14 · Walking football or walking netball',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            { q: 8, text: 'Walking football became famous after appearing in a TV programme about the game.' },
            { q: 9, text: 'Men make up the majority of walking netball players.' },
            { q: 10, text: 'Most clubs organise social gatherings for their members.' },
            { q: 11, text: 'Players are regularly tested to track fitness improvements.' },
            { q: 12, text: 'People who have never played football are encouraged to join.' },
            { q: 13, text: 'Active Lifestyles sessions can be attended whenever players wish.' },
            { q: 14, text: 'Active Lifestyles intends to launch formal clubs later.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Dress regulations & Work–life balance',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · Dress regulations at work',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 15, segments: ['Staff unsure about expected workwear should seek ', { q: 15, placeholder: 'One word' }, '.'] },
            { q: 16, segments: ['Some firms give employees a ', { q: 16, placeholder: 'One word' }, ' on work attire.'] },
            { q: 17, segments: ['Refusing required safety wear can lead to ', { q: 17, placeholder: 'One word' }, ' procedures.'] },
            { q: 18, segments: ['Protective equipment should never put staff in ', { q: 18, placeholder: 'One word' }, '.'] },
            { q: 19, segments: ['Companies must arrange suitable ', { q: 19, placeholder: 'One word' }, ' for safety gear.'] },
            { q: 20, segments: ['Workers using certain ', { q: 20, placeholder: 'One word' }, ' may have to remove jewellery.'] },
          ],
        },
        {
          type: 'notes',
          title: 'Questions 21–27 · Achieving a better work–life balance',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              heading: 'How to begin',
              items: [
                ['Prepare a ', { q: 21, placeholder: 'One word' }, ' of unhelpful activities and cut back'],
                ['Turning down requests acts as a helpful ', { q: 22, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Helpful habits',
              items: [
                ['Regular exercise raises ', { q: 23, placeholder: 'One word' }],
                ['Avoid using ', { q: 24, placeholder: 'One word' }, ' shortly before bed'],
              ],
            },
            {
              heading: 'Issues needing attention',
              items: [
                ['Treating other people’s ', { q: 25, placeholder: 'One word' }, ' above your own drains you'],
                ['Ask for ', { q: 26, placeholder: 'One word' }, ' to shorten the workday occasionally'],
                ['Recognise your personal ', { q: 27, placeholder: 'One word' }],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: "San Francisco's Golden Gate Bridge",
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–35 · Matching Information',
          instruction: 'Which section (A–G) mentions each point? Letters may be used more than once.',
          options: [
            { key: 'A', label: 'Section A' },
            { key: 'B', label: 'Section B' },
            { key: 'C', label: 'Section C' },
            { key: 'D', label: 'Section D' },
            { key: 'E', label: 'Section E' },
            { key: 'F', label: 'Section F' },
            { key: 'G', label: 'Section G' },
          ],
          items: [
            { q: 28, label: 'why recruiting bridge workers proved easy' },
            { q: 29, label: 'a change made to the bridge design' },
            { q: 30, label: 'opposition to constructing the bridge' },
            { q: 31, label: 'why building a bridge was desirable' },
            { q: 32, label: 'troubles securing funding for the project' },
            { q: 33, label: 'permission granted to build the bridge' },
            { q: 34, label: 'records held by the completed bridge' },
            { q: 35, label: 'doubts that the bridge could be built at all' },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 36–40',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 36, segments: ['Construction required a ', { q: 36, placeholder: 'One word' }, ' approved by the Secretary of War.'] },
            { q: 37, segments: ['Critics argued another ', { q: 37, placeholder: 'One word' }, ' would collapse it.'] },
            { q: 38, segments: ['The framework suffered damage from a ship and then a ', { q: 38, placeholder: 'One word' }, '.'] },
            { q: 39, segments: ['The final section completed was the ', { q: 39, placeholder: 'One word' }, '.'] },
            { q: 40, segments: ['In May 1937, the bridge opened first to ', { q: 40, placeholder: 'One word' }, '.'] },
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
