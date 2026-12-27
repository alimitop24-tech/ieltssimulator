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
