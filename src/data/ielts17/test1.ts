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


export const C17T1_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Making sure the beach does not have ____ on it', ['litter'], 'litter', 'Peter explains they spend hours every month keeping the beach free of litter.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'No ____', ['dogs'], 'dogs', 'Dogs are banned from the beach itself, though allowed along the cliffs.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Next task is taking action to attract ____ to the place', ['insects'], 'insects', 'After installing bird nesting boxes, the next project aims to encourage insects.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Identifying types of ____', ['butterflies'], 'butterflies', 'Volunteers identify the different species of butterflies visiting the reserve.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Building a new ____', ['wall'], 'wall', 'A storm damaged the wall between the car park and woodshed, so it is being replaced.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Walk across the sands and reach the ____', ['island'], 'island', 'At low tide volunteers walk across dry sands to Ruston Island.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Wear appropriate ____', ['boots'], 'boots', 'Walkers need waterproof boots because the crossing involves wet sand.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Suitable for ____ to participate in', ['beginners'], 'beginners', 'Experts lead the woodwork day in small groups, making it ideal for beginners.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Making ____ out of wood', ['spoons'], 'spoons', 'Participants start by carving wooden spoons rather than complex furniture.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Cost of session (no camping): £____', ['35', 'thirty five', 'thirty-five', '35 pounds', '£35'], '35 / thirty five', 'The day session costs £35 including lunch (£40 if camping overnight).'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Maximum number of people who can stand on each side of the boat', ['a'], 'A', 'Lou says if more than nine people stand on either side, some must move over.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'What colour are the tour boats?', ['c'], 'C', 'The upgraded tour boats have dark red seats and a light-green exterior.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', "Which lunchbox is suitable for someone who doesn't eat meat or fish?", ['b'], 'B', 'Lunchbox 1 has ham, Lunchbox 3 has tuna, while Lunchbox 2 contains a cheddar cheese roll.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'What should people do with their litter?', ['b'], 'B', 'There are no bins on board; Lou, Jess or Ray collect litter after lunch.'),
  lq(15, 2, 'Part 2', 'Choose Two', 'Features of the lighthouse Lou mentions (choice 1)', ['a', 'd'], 'A or D', 'Lou explains why it was built (to protect sailors after shipwrecks) and who staffed it (convicts then families).', [15, 16]),
  lq(16, 2, 'Part 2', 'Choose Two', 'Features of the lighthouse Lou mentions (choice 2)', ['a', 'd'], 'A or D', 'Lou explains why it was built (to protect sailors after shipwrecks) and who staffed it (convicts then families).', [15, 16]),
  lq(17, 2, 'Part 2', 'Choose Two', 'Creatures that might come close to the boat (choice 1)', ['b', 'c'], 'B or C', 'Fur seals swim around the boat and dolphins often ride the waves alongside.', [17, 18]),
  lq(18, 2, 'Part 2', 'Choose Two', 'Creatures that might come close to the boat (choice 2)', ['b', 'c'], 'B or C', 'Fur seals swim around the boat and dolphins often ride the waves alongside.', [17, 18]),
  lq(19, 2, 'Part 2', 'Choose Two', 'Points Lou makes about the caves (choice 1)', ['d', 'e'], 'D or E', 'The caves can only be approached by sea, and Lou explains what lies beyond the openings.', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'Points Lou makes about the caves (choice 2)', ['d', 'e'], 'D or E', 'The caves can only be approached by sea, and Lou explains what lies beyond the openings.', [19, 20]),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'Problem both Diana and Tim had when arranging work experience', ['a'], 'A', 'Both agree finding the right farm to apply to without websites was difficult.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'Tim was pleased to be able to help', ['b'], 'B', 'Tim helped a sheep give birth one night alongside the farmer.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'Diana says the sheep on her farm', ['b'], 'B', 'Her lowland Suffolk sheep were mostly bred for their meat.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'What the students learned about supplements in chicken feed', ['a'], 'A', 'Supplements were given only when chickens particularly needed them, not routinely.'),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'What happened when Diana was working with dairy cows?', ['c'], 'C', 'She accidentally poured milk from an antibiotic-treated cow into milk for humans.'),
  lq(26, 3, 'Part 3', 'Multiple Choice', 'What both farmers mentioned about vets and farming', ['c'], 'C', 'Both farmers felt capable of performing minor procedures themselves rather than calling a vet.'),
  lq(27, 3, 'Part 3', 'Matching', 'Medical terminology', ['a'], 'A', 'Tim thought medical terminology would be hard but found it quite straightforward.'),
  lq(28, 3, 'Part 3', 'Matching', 'Diet and nutrition', ['e'], 'E', 'Tim was shocked by how little pet food is checked for contamination compared with human food.'),
  lq(29, 3, 'Part 3', 'Matching', 'Animal disease', ['f'], 'F', 'Diana and Tim were surprised how little scientists know about curing diseases affecting working animals.'),
  lq(30, 3, 'Part 3', 'Matching', 'Wildlife medication', ['c'], 'C', 'Diana says she might write her dissertation on topics from the wildlife medication unit.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Mazes are a type of ____', ['puzzle'], 'puzzle', 'A maze is described as a kind of puzzle with an intricate network of paths.'),
  lq(32, 4, 'Part 4', 'Note Completion', '____ is needed to navigate through a maze', ['logic'], 'logic', 'Visitors get lost unless they use logic to work out the pattern.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Derived from a word meaning a feeling of ____', ['confusion'], 'confusion', "The word 'maze' comes from a Scandinavian word for a state of confusion."),
  lq(34, 4, 'Part 4', 'Note Completion', 'Frequently been used in ____ and prayer', ['meditation'], 'meditation', 'Labyrinths encourage calm and serve as a tool for meditation and prayer.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Ancient carvings on ____ have been found across many cultures', ['stone'], 'stone', 'Early labyrinth spirals were carved into stone from Sardinia to India and Africa.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Ancient Greeks used the symbol on ____', ['coins'], 'coins', 'Around 4,000 years ago, ancient Greeks stamped the labyrinth spiral on coins.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Largest turf labyrinth once had a big ____ at its centre', ['tree'], 'tree', 'The Saffron Walden turf labyrinth once featured a large tree in the middle.'),
  lq(38, 4, 'Part 4', 'Note Completion', "Walking a maze can reduce a person's ____ rate", ['breathing'], 'breathing', 'Physical benefits include slower breathing and improved balance.'),
  lq(39, 4, 'Part 4', 'Note Completion', "Patients who can't walk can use 'finger labyrinths' made from ____", ['paper'], 'paper', "Bedbound hospital patients can trace a paper 'finger labyrinth'."),
  lq(40, 4, 'Part 4', 'Note Completion', "Alzheimer's sufferers experience less ____", ['anxiety'], 'anxiety', "One study reported relaxation and relief from anxiety among Alzheimer's patients."),
];


export const C17T1_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Buckworth Conservation Group',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Buckworth Conservation Group',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Regular activities · Beach',
              items: [
                ['making sure the beach does not have ', { q: 1 }, ' on it'],
                ['no ', { q: 2 }],
              ],
            },
            {
              heading: 'Nature reserve',
              items: [
                ['maintaining paths'],
                ['nesting boxes for birds installed'],
                ['next task is taking action to attract ', { q: 3 }, ' to the place'],
                ['identifying types of ', { q: 4 }],
                ['building a new ', { q: 5 }],
              ],
            },
            {
              heading: 'Forthcoming events · Saturday',
              items: [
                ['meet at Dunsmore Beach car park'],
                ['walk across the sands and reach the ', { q: 6 }],
                ['take a picnic'],
                ['wear appropriate ', { q: 7 }],
              ],
            },
            {
              heading: 'Woodwork session',
              items: [
                ['suitable for ', { q: 8 }, ' to participate in'],
                ['making ', { q: 9 }, ' out of wood'],
                ['17th, from 10 a.m. to 3 p.m.'],
                ['cost of session (no camping): £', { q: 10, width: 'sm' }],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Boat Trip Round Tasmania',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 11–14 · Boat trip round Tasmania',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'What is the maximum number of people who can stand on each side of the boat?',
              options: [
                { key: 'A', label: '9' },
                { key: 'B', label: '15' },
                { key: 'C', label: '18' },
              ],
            },
            {
              q: 12,
              prompt: 'What colour are the tour boats?',
              options: [
                { key: 'A', label: 'dark red' },
                { key: 'B', label: 'jet black' },
                { key: 'C', label: 'light green' },
              ],
            },
            {
              q: 13,
              prompt: "Which lunchbox is suitable for someone who doesn't eat meat or fish?",
              options: [
                { key: 'A', label: 'Lunchbox 1' },
                { key: 'B', label: 'Lunchbox 2' },
                { key: 'C', label: 'Lunchbox 3' },
              ],
            },
            {
              q: 14,
              prompt: 'What should people do with their litter?',
              options: [
                { key: 'A', label: 'take it home' },
                { key: 'B', label: 'hand it to a member of staff' },
                { key: 'C', label: 'put it in the bins provided on the boat' },
              ],
            },
          ],
        },
        {
          type: 'choose_two',
          qRange: [15, 16],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO features of the lighthouse does Lou mention?',
          options: [
            { key: 'A', label: 'why it was built' },
            { key: 'B', label: 'who built it' },
            { key: 'C', label: 'how long it took to build' },
            { key: 'D', label: 'who staffed it' },
            { key: 'E', label: 'what it was built with' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [17, 18],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO types of creature might come close to the boat?',
          options: [
            { key: 'A', label: 'sea eagles' },
            { key: 'B', label: 'fur seals' },
            { key: 'C', label: 'dolphins' },
            { key: 'D', label: 'whales' },
            { key: 'E', label: 'penguins' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO points does Lou make about the caves?',
          options: [
            { key: 'A', label: 'Only large tourist boats can visit them.' },
            { key: 'B', label: 'The entrances to them are often blocked.' },
            { key: 'C', label: 'It is too dangerous for individuals to go near them.' },
            { key: 'D', label: 'Someone will explain what is inside them.' },
            { key: 'E', label: 'They cannot be reached on foot.' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Work Experience for Veterinary Science Students',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 21–26',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'What problem did both Diana and Tim have when arranging their work experience?',
              options: [
                { key: 'A', label: 'making initial contact with suitable farms' },
                { key: 'B', label: 'organising transport to and from the farm' },
                { key: 'C', label: 'finding a placement for the required length of time' },
              ],
            },
            {
              q: 22,
              prompt: 'Tim was pleased to be able to help',
              options: [
                { key: 'A', label: 'a lamb that had a broken leg.' },
                { key: 'B', label: 'a sheep that was having difficulty giving birth.' },
                { key: 'C', label: 'a newly born lamb that was having trouble feeding.' },
              ],
            },
            {
              q: 23,
              prompt: 'Diana says the sheep on her farm',
              options: [
                { key: 'A', label: 'were of various different varieties.' },
                { key: 'B', label: 'were mainly reared for their meat.' },
                { key: 'C', label: 'had better quality wool than sheep on the hills.' },
              ],
            },
            {
              q: 24,
              prompt: 'What did the students learn about adding supplements to chicken feed?',
              options: [
                { key: 'A', label: 'These should only be given if specially needed.' },
                { key: 'B', label: 'It is worth paying extra for the most effective ones.' },
                { key: 'C', label: 'The amount given at one time should be limited.' },
              ],
            },
            {
              q: 25,
              prompt: 'What happened when Diana was working with dairy cows?',
              options: [
                { key: 'A', label: 'She identified some cows incorrectly.' },
                { key: 'B', label: 'She accidentally threw some milk away.' },
                { key: 'C', label: 'She made a mistake when storing milk.' },
              ],
            },
            {
              q: 26,
              prompt: 'What did both farmers mention about vets and farming?',
              options: [
                { key: 'A', label: 'Vets are failing to cope with some aspects of animal health.' },
                { key: 'B', label: 'There needs to be a fundamental change in the training of vets.' },
                { key: 'C', label: 'Some jobs could be done by the farmer rather than by a vet.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 27–30 · Modules on Veterinary Science course',
          boxTitle: 'Opinions',
          instruction: 'What opinion do the students give about each of the following modules? Choose FOUR answers, A–F.',
          options: [
            { key: 'A', label: 'Tim found this easier than expected.' },
            { key: 'B', label: 'Tim thought this was not very clearly organised.' },
            { key: 'C', label: 'Diana may do some further study on this.' },
            { key: 'D', label: 'They both found the reading required for this was difficult.' },
            { key: 'E', label: 'Tim was shocked at something he learned on this module.' },
            { key: 'F', label: 'They were both surprised how little is known about some aspects of this.' },
          ],
          items: [
            { q: 27, label: 'Medical terminology' },
            { q: 28, label: 'Diet and nutrition' },
            { q: 29, label: 'Animal disease' },
            { q: 30, label: 'Wildlife medication' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Labyrinths',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Labyrinths',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Definition',
              items: [['a winding spiral path leading to a central area']],
            },
            {
              heading: 'Labyrinths compared with mazes',
              items: [
                ['Mazes are a type of ', { q: 31 }, ' — ', { q: 32 }, ' is needed to navigate through a maze; the word \'maze\' is derived from a word meaning a feeling of ', { q: 33 }, '.'],
                ['Labyrinths represent a journey through life — they have frequently been used in ', { q: 34 }, ' and prayer.'],
              ],
            },
            {
              heading: 'Early examples of the labyrinth spiral',
              items: [
                ['Ancient carvings on ', { q: 35 }, ' have been found across many cultures'],
                ['The Pima, a Native American tribe, wove the symbol on baskets'],
                ['Ancient Greeks used the symbol on ', { q: 36 }],
              ],
            },
            {
              heading: 'Walking labyrinths',
              items: [
                ['The largest surviving example of a turf labyrinth once had a big ', { q: 37 }, ' at its centre'],
              ],
            },
            {
              heading: 'Labyrinths nowadays',
              items: [
                ["Believed to have a beneficial impact on mental and physical health, e.g., walking a maze can reduce a person's ", { q: 38 }, ' rate'],
                ['Used in medical and health and fitness settings and also prisons'],
                ["Popular with patients, visitors and staff in hospitals: patients who can't walk can use 'finger labyrinths' made from ", { q: 39 }],
                ["research has shown that Alzheimer's sufferers experience less ", { q: 40 }],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 17 GT · Test 1',
    task1: {
      title: 'Writing Task 1 · Email',
      timeMinutes: 20,
      minWords: 150,
      prompt: 'Your English-speaking friend who lives in your town has asked for your advice about learning a new sport.',
      instructionLead: 'Write an email to your friend. In your email:',
      bullets: [
        'recommend a new sport that would be suitable for your friend to learn',
        'explain how your friend could learn this sport',
        'suggest that you both learn this sport together.',
      ],
      salutation: 'Dear ...,',
      placeholder:
        'Dear Sam,\n\nIt was great to hear that you are thinking about taking up a new sport this season...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'In the future, people may no longer be able to pay for things in shops using cash. All payments may have to be made by card or using phones.',
      questions: [
        'Do you think this will happen one day?',
        'Why do you think some people might not be happy to give up using cash?',
      ],
      placeholder:
        'Digital transactions by bank card and smartphone have rapidly replaced banknotes across many shops...',
    },
  },
};
