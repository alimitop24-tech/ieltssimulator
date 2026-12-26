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

export const C16T4_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Available for week beginning ____ May', ['28th', '28'], '28th', 'Granary Cottage is free for the week beginning 28th May.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Cost for the week: £____', ['550', '£550'], '550', 'High-season price is £550 for the week.'),
  lq(3, 1, 'Part 1', 'Note Completion', '____ Cottage', ['chervil'], 'Chervil', 'Spelled C-H-E-R-V-I-L.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Building was originally a ____', ['garage'], 'garage', 'The cottage was converted from a garage.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Living room opens into a ____', ['garden'], 'garden', 'French doors open from the living room into a garden.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Several ____ spaces at the front', ['parking'], 'parking', 'Plenty of parking room at the front.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Stove that burns ____', ['wood'], 'wood', 'Wood is provided for the stove.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Views of old ____ from living room', ['bridge'], 'bridge', 'Views of an old stone bridge.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'View of hilltop ____ from bedroom', ['monument'], 'monument', 'Looks out at hills with a monument on top.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Final payment deadline: end of ____', ['march'], 'March', 'Last day of March.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Main concern in traffic survey', ['c'], 'C', 'Increasing heavy vehicles using local roads.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'Change to riverside cycle path', ['a'], 'A', 'They will widen the cycle path so overtaking is easier.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Pedestrian crossing postponed because', ['b'], 'B', 'A bend in the road makes the proposed location unsafe.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'Notices erected on Station Road', ['b'], 'B', 'Asking drivers to switch off engines while waiting at the crossing.'),
  lq(15, 2, 'Part 2', 'Map Labelling', 'New car park', ['c'], 'C', 'Opposite side of the Community Hall, right next to it (C).'),
  lq(16, 2, 'Part 2', 'Map Labelling', 'New cricket pitch', ['f'], 'F', 'East of the recreation ground beyond the line of trees (F).'),
  lq(17, 2, 'Part 2', 'Map Labelling', "Children's playground", ['a'], 'A', 'Accessible by the footpath from Community Hall beside the river (A).'),
  lq(18, 2, 'Part 2', 'Map Labelling', 'Skateboard ramp', ['i'], 'I', 'In the southeast corner near the road (I).'),
  lq(19, 2, 'Part 2', 'Map Labelling', 'Pavilion', ['e'], 'E', 'Left of the line of trees near the river (E).'),
  lq(20, 2, 'Part 2', 'Map Labelling', 'Notice board', ['h'], 'H', 'Directly on the right entering from the road (H).'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Most important bike-share benefit (choice 1)', ['b', 'c'], 'B or C', 'Reducing traffic congestion (B) and improving air quality (C).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Most important bike-share benefit (choice 2)', ['b', 'c'], 'B or C', 'Reducing traffic congestion (B) and improving air quality (C).', [21, 22]),
  lq(23, 3, 'Part 3', 'Choose Two', 'Necessary for successful scheme (choice 1)', ['b', 'c'], 'B or C', 'Easy-to-use app (B) and raising public awareness (C).', [23, 24]),
  lq(24, 3, 'Part 3', 'Choose Two', 'Necessary for successful scheme (choice 2)', ['b', 'c'], 'B or C', 'Easy-to-use app (B) and raising public awareness (C).', [23, 24]),
  lq(25, 3, 'Part 3', 'Matching', 'Amsterdam', ['c'], 'C', 'Surprised there was so much demand despite bike ownership.'),
  lq(26, 3, 'Part 3', 'Matching', 'Dublin', ['f'], 'F', 'They disagree on why it succeeded (transport vs low price).'),
  lq(27, 3, 'Part 3', 'Matching', 'London', ['d'], 'D', 'Not enough spent on expanding cycle lanes (needs investment).'),
  lq(28, 3, 'Part 3', 'Matching', 'Buenos Aires', ['e'], 'E', 'Well-planned network of cycle lanes.'),
  lq(29, 3, 'Part 3', 'Matching', 'New York', ['b'], 'B', 'Over ten times pricier than other schemes (should be cheaper).'),
  lq(30, 3, 'Part 3', 'Matching', 'Sydney', ['a'], 'A', 'Agree it has been disappointing.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Portuguese ships transporting ____', ['spices', 'spice'], 'spice(s)', 'Carrying spices back to Europe.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'The Dutch established a ____', ['colony', 'settlement'], 'colony / settlement', 'Established a colony/settlement in 1638.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Dutch painting suggests dodo was very ____', ['fat'], 'fat', 'Depicts the dodo as extremely fat.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Remaining soft tissue is a dried ____', ['head'], 'head', 'A single dried dodo head survives.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Capable of rapid ____', ['movement'], 'movement', 'Strong knee joints enabled fast movement.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Small wings maintained ____', ['balance', 'balancing'], 'balance / balancing', 'Used for balance over uneven ground.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Their ____ was of average size', ['brain'], 'brain', 'Brain size was average relative to body.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Sense of ____ found food', ['smell'], 'smell', 'Well-developed sense of smell.'),
  lq(39, 4, 'Part 4', 'Note Completion', '____ escaped and ate eggs', ['rats'], 'rats', 'Rats came off ships and consumed eggs.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Farming meant the ____ was destroyed', ['forest'], 'forest', 'Forest habitat was cleared for sugar farming.'),
];

export const C16T4_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'Good for looking smart when walking', ['d'], 'D', 'Danner Jag targets style-conscious hikers.'),
  rq(2, 1, 'Section 1', 'Matching', 'No need to get feet accustomed', ['b'], 'B', 'Scarpa Peak are comfortable straight out of the box.'),
  rq(3, 1, 'Section 1', 'Matching', 'Should last for many years', ['a'], 'A', 'Hanwag Tatra offer a lifetime of wear.'),
  rq(4, 1, 'Section 1', 'Matching', 'Useful when travelling — not heavy', ['c'], 'C', 'Keen Terradora are light enough to pack in a backpack.'),
  rq(5, 1, 'Section 1', 'Matching', 'One feature does not stay effective long', ['f'], 'F', 'Teva waterproofing wore off after ~20 wet walks.'),
  rq(6, 1, 'Section 1', 'Matching', 'Do not keep the rain out', ['c'], 'C', 'Keen Terradora are not waterproof.'),
  rq(7, 1, 'Section 1', 'Matching', 'Must be done up tightly before walking', ['e'], 'E', 'Merrell Siren need laces pulled firmly due to wide ankles.'),
  rq(8, 1, 'Section 1', 'Matching', "Suit people who don't want to spend a lot", ['g'], 'G', 'Regatta Clydebank are reasonably priced.'),

  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Only suitable for people who already keep bees.', ['false'], 'FALSE', 'Designed for complete beginners as well as enthusiasts.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Meet people who sell honey to the public.', ['not given'], 'NOT GIVEN', 'Selling honey is mentioned as a topic, not meeting sellers.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Vegetarian refreshments available if requested.', ['not given'], 'NOT GIVEN', 'Dietary options are not mentioned.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Pay extra to hire appropriate clothes.', ['false'], 'FALSE', 'Beekeeping suits are included in the fee.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Protective footwear required during workshop.', ['true'], 'TRUE', 'Attendees must bring their own thick boots.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'If cancelling before workshop, fee is repaid.', ['false'], 'FALSE', 'Bookings are non-refundable if you cannot attend.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'Which qualities they should ____', ['highlight'], 'highlight', 'Unsure which strengths to highlight.'),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'Which ____ are best left out', ['details'], 'details', 'Cut out unnecessary or irrelevant details.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'Useful ____ about skills firms expect', ['insights'], 'insights', 'Offer valuable insights into employer expectations.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'Request ____ of previous work', ['samples'], 'samples', 'Ask to see samples before hiring.'),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'Work through a ____ as a first step', ['questionnaire'], 'questionnaire', 'Complete an interview or email questionnaire.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'Tone of the CV will be ____', ['authentic'], 'authentic', 'Being involved ensures the CV sounds authentic.'),

  rq(21, 2, 'Section 2', 'Note Completion', 'Try a different morning ____', ['routine'], 'routine', 'Having a morning routine boosts overall happiness.'),
  rq(22, 2, 'Section 2', 'Note Completion', "Conforms to company's ____", ['dress code'], 'dress code', 'Match the office dress code, leaning slightly smarter.'),
  rq(23, 2, 'Section 2', 'Note Completion', 'Information on their ____', ['personalities'], 'personalities', 'Lunch helps gauge personalities and work styles.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'Prepare some ____', ['conversation starters'], 'conversation starters', 'Bring conversation starters in case talk slows.'),
  rq(25, 2, 'Section 2', 'Note Completion', 'Work out some ____', ['goals'], 'goals', 'Think about clear goals for your new role.'),
  rq(26, 2, 'Section 2', 'Note Completion', 'Keep a completely ____', ['open mind'], 'open mind', 'Approach the role with an open mind.'),
  rq(27, 2, 'Section 2', 'Note Completion', 'Avoid proposing ____ too soon', ['improvements'], 'improvements', 'Understand current methods before suggesting improvements.'),

  rq(28, 3, 'Section 3', 'Multiple Choice', 'In 18th-century Scotland', ['d'], 'D', 'Single men watched to pick prospective brides by footballing skill.'),
  rq(29, 3, 'Section 3', 'Multiple Choice', 'Nettie J Honeyball was unwilling to', ['c'], 'C', 'Used an alias so her involvement would not be publicised.'),
  rq(30, 3, 'Section 3', 'Multiple Choice', 'Britain between 1895 and 1914', ['a'], 'A', 'Men’s game dominated and women lacked the vote; society was not ready.'),
  rq(31, 3, 'Section 3', 'Multiple Choice', 'After WWI broke out in 1914, factory managers', ['d'], 'D', 'Decided games boosted morale and productivity.'),
  rq(32, 3, 'Section 3', 'Matching', 'Felt threatened by women’s football', ['c'], 'C', 'The FA feared losing Football League crowds.'),
  rq(33, 3, 'Section 3', 'Matching', 'Established by a male office worker', ['b'], 'B', 'Alfred Frankland founded Dick, Kerr’s Ladies.'),
  rq(34, 3, 'Section 3', 'Matching', 'Donated gate money to good causes', ['a'], 'A', 'BLFC arranged matches raising money for charity.'),
  rq(35, 3, 'Section 3', 'Matching', 'Called for ending the ban', ['d'], 'D', 'UEFA pressured the FA to lift restrictions in 1971.'),
  rq(36, 3, 'Section 3', 'Matching', 'Accused of being old-fashioned', ['c'], 'C', 'Called “a hundred years behind the times”.'),
  rq(37, 3, 'Section 3', 'Matching', 'Led by a believer in women’s rights', ['a'], 'A', 'BLFC president Lady Florence Dixie backed gender equality.'),
  rq(38, 3, 'Section 3', 'Summary Completion', 'Forbidden to use FA ____', ['grounds'], 'grounds', 'Banned from playing at FA grounds.'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Not allowed FA members as ____', ['referees'], 'referees', 'Members were barred from acting as referees.'),
  rq(40, 3, 'Section 3', 'Summary Completion', 'Accused the FA of ____ against women', ['prejudice'], 'prejudice', 'Called the decision “purely sex prejudice”.'),
];

export const C16T4_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Holiday Rental',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Holiday rental (Granary & Chervil Cottages)',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Granary Cottage',
              items: [
                ['Available for week beginning ', { q: 1 }, ' May.'],
                ['Cost for the week: £', { q: 2 }, '.'],
              ],
            },
            {
              heading: 'Second cottage option',
              items: [
                [{ q: 3 }, ' Cottage — £480 for the week.'],
                ['Building was originally a ', { q: 4 }, '.'],
                ['Doors from living room into a ', { q: 5 }, '.'],
                ['Several ', { q: 6 }, ' spaces at the front.'],
                ['Central heating and stove that burns ', { q: 7 }, '.'],
                ['Views of old ', { q: 8 }, ' from living room; hilltop ', { q: 9 }, ' from bedroom.'],
              ],
            },
            {
              heading: 'Payment',
              items: [
                ['Deposit: £144. Deadline for final payment: end of ', { q: 10 }, '.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Local Council Traffic & Recreation Ground',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: "Survey found people's main concern about traffic was",
              options: [
                { key: 'A', label: 'cuts to public transport.' },
                { key: 'B', label: 'poor maintenance of roads.' },
                { key: 'C', label: 'changes in the type of traffic.' },
              ],
            },
            {
              q: 12,
              prompt: 'Change to the cycle path next to the river',
              options: [
                { key: 'A', label: 'It will be widened.' },
                { key: 'B', label: 'It will be extended.' },
                { key: 'C', label: 'It will be resurfaced.' },
              ],
            },
            {
              q: 13,
              prompt: 'Plans for a pedestrian crossing postponed because',
              options: [
                { key: 'A', label: 'the Post Office has moved.' },
                { key: 'B', label: 'the proposed location is unsafe.' },
                { key: 'C', label: 'funding is not available at present.' },
              ],
            },
            {
              q: 14,
              prompt: 'On Station Road, notices have been erected',
              options: [
                { key: 'A', label: 'telling cyclists not to leave bikes outside the station.' },
                { key: 'B', label: 'asking motorists to switch off engines while waiting.' },
                { key: 'C', label: 'warning pedestrians crossing the railway line.' },
              ],
            },
          ],
        },
        {
          type: 'map',
          title: 'Recreation ground after proposed changes',
          instruction: 'Label the map below. Write the correct letter, A–I, next to Questions 15–20.',
          variant: 'recreation',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
          items: [
            { q: 15, label: 'New car park' },
            { q: 16, label: 'New cricket pitch' },
            { q: 17, label: "Children's playground" },
            { q: 18, label: 'Skateboard ramp' },
            { q: 19, label: 'Pavilion' },
            { q: 20, label: 'Notice board' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'City Bike-Sharing Schemes',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO benefits of city bike-sharing schemes do the students agree are most important?',
          options: [
            { key: 'A', label: 'reducing noise pollution' },
            { key: 'B', label: 'reducing traffic congestion' },
            { key: 'C', label: 'improving air quality' },
            { key: 'D', label: 'encouraging health and fitness' },
            { key: 'E', label: 'making cycling affordable' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [23, 24],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO things do the students think are necessary for successful schemes?',
          options: [
            { key: 'A', label: 'Bikes should have a GPS system.' },
            { key: 'B', label: 'The app should be easy to use.' },
            { key: 'C', label: 'Public awareness should be raised.' },
            { key: 'D', label: 'Only one scheme should be available.' },
            { key: 'E', label: 'There should be a large network of cycle lanes.' },
          ],
        },
        {
          type: 'match',
          title: 'Cities',
          boxTitle: 'Opinion of bike-sharing scheme',
          instruction: 'Choose SIX answers from the box, A–G, next to Questions 25–30.',
          options: [
            { key: 'A', label: 'They agree it has been disappointing.' },
            { key: 'B', label: 'They think it should be cheaper.' },
            { key: 'C', label: 'They are surprised it has been so successful.' },
            { key: 'D', label: 'They agree that more investment is required.' },
            { key: 'E', label: 'They think the system has been well designed.' },
            { key: 'F', label: 'They disagree about the reasons for its success.' },
            { key: 'G', label: 'They think it has expanded too quickly.' },
          ],
          items: [
            { q: 25, label: 'Amsterdam' },
            { q: 26, label: 'Dublin' },
            { q: 27, label: 'London' },
            { q: 28, label: 'Buenos Aires' },
            { q: 29, label: 'New York' },
            { q: 30, label: 'Sydney' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'The Extinction of the Dodo Bird',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'THE EXTINCTION OF THE DODO BIRD',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'History',
              items: [
                ['1507 — Portuguese ships transporting ', { q: 31 }, ' stopped at the island.'],
                ['1638 — The Dutch established a ', { q: 32 }, ' on the island.'],
              ],
            },
            {
              heading: 'Description',
              items: [
                ['A Dutch painting suggests the dodo was very ', { q: 33 }, '.'],
                ['Only remaining soft tissue is a dried ', { q: 34 }, '.'],
                ['Capable of rapid ', { q: 35 }, '; small wings maintained ', { q: 36 }, '.'],
                ['Their ', { q: 37 }, ' was average size; sense of ', { q: 38 }, ' helped find food.'],
              ],
            },
            {
              heading: 'Reasons for extinction',
              items: [
                [{ q: 39 }, ' escaped onto the island and ate the birds’ eggs.'],
                ['Arrival of farming meant the ', { q: 40 }, ' was destroyed.'],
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
      title: 'Hiking Boots & Beekeeping Workshop',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–8 · The best hiking boots',
          boxTitle: 'Boots A–G',
          instruction: 'For which hiking boots are the following statements true?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Hanwag Tatra' },
            { key: 'B', label: 'Scarpa Peak Gore-tex' },
            { key: 'C', label: 'Keen Terradora Ethos' },
            { key: 'D', label: 'Danner Jag' },
            { key: 'E', label: 'Merrell Siren Sport Q2' },
            { key: 'F', label: 'Teva Arrowood Mid WP' },
            { key: 'G', label: 'Regatta Clydebank Mid' },
          ],
          items: [
            { q: 1, label: 'Good choice for people who want to look smart when walking.' },
            { q: 2, label: 'No need to spend time getting feet accustomed.' },
            { q: 3, label: 'These boots should last for many years.' },
            { q: 4, label: 'Useful when travelling as they are not heavy.' },
            { q: 5, label: 'One feature does not stay effective for very long.' },
            { q: 6, label: 'These boots do not keep the rain out.' },
            { q: 7, label: 'Important to do these up tightly before starting a walk.' },
            { q: 8, label: "Suit people who don't want to spend a lot." },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 9–14 · Beekeeping workshop at Elm Farm',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 9, text: 'The workshop is only suitable for people who already keep their own bees.' },
            { q: 10, text: 'Participants will meet people who are involved in selling honey to the public.' },
            { q: 11, text: 'Vegetarian refreshments are available if requested in advance.' },
            { q: 12, text: 'Participants will need to pay extra to hire appropriate clothes.' },
            { q: 13, text: 'Protective footwear will be required during the workshop.' },
            { q: 14, text: 'If someone has to cancel before the workshop, the fee will be repaid.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'CV Writers & Starting a New Job',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · Should you pay someone to write your CV?',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 15, segments: ['Some jobseekers have not learnt which qualities they should ', { q: 15 }, '.'] },
            { q: 16, segments: ['Professional writers know which ', { q: 16 }, ' are best left out.'] },
            { q: 17, segments: ['Industry writers provide useful ', { q: 17 }, ' about skills firms expect.'] },
            { q: 18, segments: ['Request ', { q: 18 }, ' of what a writer has previously produced.'] },
            { q: 19, segments: ['Often asked to work through a ', { q: 19 }, ' as a first step.'] },
            { q: 20, segments: ['If involved, the tone of the CV will be ', { q: 20 }, '.'] },
          ],
        },
        {
          type: 'notes',
          title: 'How best to tackle a new job',
          instruction: 'Complete the notes below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          sections: [
            {
              heading: 'The first day',
              items: [
                ['Try out a different morning ', { q: 21 }, ' creating a sense of well-being.'],
                ["Make sure outfit conforms to company's ", { q: 22 }, '.'],
                ['Lunch gives info on colleagues’ ', { q: 23 }, '; prepare ', { q: 24 }, '.'],
              ],
            },
            {
              heading: 'During the first few weeks',
              items: [
                ['Work out some ', { q: 25 }, ' and how to fulfil them.'],
                ['Keep a completely ', { q: 26 }, ' as you settle in.'],
                ['Avoid making proposals for ', { q: 27 }, ' too soon.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: "History of Women's Football in Britain",
      questionRange: [28, 40],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 28–31',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 28,
              prompt: 'In paragraph 1, the writer says that in 18th-century Scotland',
              options: [
                { key: 'A', label: 'only unmarried women were allowed to play football.' },
                { key: 'B', label: "women's football was more common than men's." },
                { key: 'C', label: 'women were sometimes forbidden to watch matches.' },
                { key: 'D', label: 'skill at football might be considered when choosing a wife.' },
              ],
            },
            {
              q: 29,
              prompt: 'Nettie J Honeyball was unwilling to',
              options: [
                { key: 'A', label: 'take an active part in team sports.' },
                { key: 'B', label: 'mix with people she considered lower class.' },
                { key: 'C', label: 'let the public know of her involvement in football.' },
                { key: 'D', label: 'take a leadership role in the BLFC.' },
              ],
            },
            {
              q: 30,
              prompt: 'Between 1895 and 1914, the writer suggests that',
              options: [
                { key: 'A', label: "society was not yet ready for women's football." },
                { key: 'B', label: 'there were false reports of decline.' },
                { key: 'C', label: "media felt women's football should be banned." },
                { key: 'D', label: 'matches mainly attracted people because they were unusual.' },
              ],
            },
            {
              q: 31,
              prompt: 'After WWI began in 1914, factory managers',
              options: [
                { key: 'A', label: 'were initially unwilling to employ women.' },
                { key: 'B', label: 'played in matches against female staff.' },
                { key: 'C', label: 'allowed extra time for football.' },
                { key: 'D', label: "decided women's football might have positive effects." },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 32–37',
          boxTitle: 'Football Organisations',
          instruction: 'Match each statement with the correct organisation, A–D.',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: "the British Ladies' Football Club (BLFC)" },
            { key: 'B', label: "the Dick, Kerr's Ladies team" },
            { key: 'C', label: 'the Football Association (FA)' },
            { key: 'D', label: 'UEFA' },
          ],
          items: [
            { q: 32, label: "It felt threatened by the rise of women's football." },
            { q: 33, label: 'It was established by a male office worker.' },
            { q: 34, label: 'It donated money from matches to good causes.' },
            { q: 35, label: 'It called for ending the ban in Britain.' },
            { q: 36, label: 'It was accused of being old-fashioned.' },
            { q: 37, label: "It was led by a believer in women's rights." },
          ],
        },
        {
          type: 'notes',
          title: "A catastrophic year for women's football",
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['At the end of 1921, teams were forbidden to use FA ', { q: 38 }, ' and could not have FA members as ', { q: 39 }, '.'],
                ['Female workers accused the FA of ', { q: 40 }, ' against women, yet the ban lasted until 1971.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 16 GT · Test 4',
    task1: {
      title: 'Writing Task 1 · Email',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'Your friend has been offered a place on a course at the university where you studied and would like your advice about finding a place to live.',
      instructionLead: 'Write an email to your friend. In your email:',
      bullets: [
        'describe where you lived when you were a student at the university',
        'recommend the best way for him/her to look for accommodation',
        'warn him/her of mistakes students make when choosing accommodation',
      ],
      salutation: 'Dear ...,',
      placeholder:
        'Dear Sam,\n\nCongratulations on your offer to study at my old university! Here is what worked best for me when finding accommodation...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt: 'Some people say that now is the best time in history to be living.',
      questions: [
        'What is your opinion about this?',
        'What other time in history would be interesting to live in?',
      ],
      placeholder:
        'Modern medicine, technology, and global connectivity make today an extraordinary era to live in, though past ages also hold deep fascination...',
    },
  },
};
