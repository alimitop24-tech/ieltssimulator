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

export const C17T1_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'You find after your flight that your suitcase has split.', ['c'], 'C', 'Proceed to the Lost and Found Counter to report damaged baggage.'),
  rq(2, 1, 'Section 1', 'Matching', 'You want to reserve a room at a transit hotel.', ['g'], 'G', 'For transit hotels, go to the Reception Desk on Level Three.'),
  rq(3, 1, 'Section 1', 'Matching', 'You are not sure if you have bought too much in the duty-free shop.', ['d'], 'D', 'Use the Red Channel if you have items to declare or are in doubt.'),
  rq(4, 1, 'Section 1', 'Matching', 'You are not sure where to collect your luggage after your flight.', ['f'], 'F', 'Check flight information television screens on Level Two for baggage belt allocation.'),
  rq(5, 1, 'Section 1', 'Matching', 'You need someone to help you with your suitcases.', ['a'], 'A', 'Ask at the Information Desk if you require assistance from porters.'),

  rq(6, 1, 'Section 1', 'True / False / Not Given', 'Everyone is obliged to pay 3% tax on goods they bring into Singapore.', ['false'], 'FALSE', 'Visitors, returning citizens and permanent residents may qualify for GST relief.'),
  rq(7, 1, 'Section 1', 'True / False / Not Given', 'You can only reclaim tax on purchases made in certain shops.', ['true'], 'TRUE', "Purchases must be made at stores displaying the 'Tax Free Shopping' logo."),
  rq(8, 1, 'Section 1', 'True / False / Not Given', 'If you have spent a total of S$150 on your purchases, you can get a tax refund.', ['false'], 'FALSE', 'Refunds require at least S$100 at one shop and S$300 or more in total.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'You have to reclaim your tax within a certain amount of time.', ['not given'], 'NOT GIVEN', 'No time deadline for claiming the GST refund is mentioned.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'You will be charged a certain amount for administration when you get the tax back.', ['true'], 'TRUE', 'A handling fee is deducted from the GST refund amount.'),

  rq(11, 1, 'Section 1', 'Sentence Completion', 'The Singapore Marriott Hotel is described as an ____', ['eye-catching landmark', 'eye catching landmark'], 'eye-catching landmark', 'The text calls the hotel an "eye-catching landmark".'),
  rq(12, 1, 'Section 1', 'Sentence Completion', 'The land that Tang bought was located opposite a ____', ['cemetery'], 'cemetery', "Tang's plot faced a cemetery."),
  rq(13, 1, 'Section 1', 'Sentence Completion', 'The ____ of the new Tang building is very similar to that of the original building.', ['unique chinese architecture', 'chinese architecture', 'architecture'], '(unique) (Chinese) architecture', 'Even after rebuilding in 1982, it retained its unique Chinese architecture.'),
  rq(14, 1, 'Section 1', 'Sentence Completion', "Access to several ____ at the Singapore Airlines Service Centre means you don't wait.", ['self-booking computer terminals', 'self booking computer terminals', 'computer terminals', 'terminals for self-booking', 'terminals for self booking'], '(self-booking) computer terminals / terminals for self-booking', 'There are a number of computer terminals for self-booking inside the centre.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'Many job applicants do not dare to reveal in a CV what their real ____ is.', ['personality'], 'personality', 'Most candidates seem afraid to let their own personality shine through.'),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'If applicants do not include what makes them distinctive, their CVs appear ____', ['dull'], 'dull', 'Holding back makes your CV dull and likely to be skipped.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'Applicants need to find ways to define the ____ that make them do well in their work.', ['qualities'], 'qualities', 'Choose words describing the qualities driving your success.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'Base a consideration of themselves on the ____ of others.', ['viewpoints'], 'viewpoints', "Writing about oneself requires seeing yourself from other people's viewpoints."),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'Requesting the input of a dependable ____ can help work out strengths.', ['colleague'], 'colleague', 'Asking a colleague you trust helps reveal your strengths.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'Avoid the ____ used by many applicants when describing themselves.', ['clichés', 'cliches'], 'clichés / cliches', 'Recruiters ignore standard recruitment clichés like "good communication skills".'),

  rq(21, 2, 'Section 2', 'Note Completion', 'Keeping the minimum amount of necessary ____ and paperwork', ['stationery'], 'stationery', 'Reduce documents and stationery down to daily essentials.'),
  rq(22, 2, 'Section 2', 'Note Completion', 'Restricting the number of personal ____ on the work surface', ['photos'], 'photos', 'Keep one or two photos on your desk, but avoid too many.'),
  rq(23, 2, 'Section 2', 'Note Completion', 'Deciding on sensible ____ for things needed regularly or hardly ever', ['locations'], 'locations', 'Assign logical locations where supplies are stored near where they are used.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'Placing containers on the desk identified by ____', ['labels'], 'labels', 'Use trays or files marked with clear labels like "In" and "Out".'),
  rq(25, 2, 'Section 2', 'Note Completion', 'Storing documents if there is an official ____ to do so', ['requirement'], 'requirement', 'Only file paper if there is a tax or legal requirement to keep it.'),
  rq(26, 2, 'Section 2', 'Note Completion', "In general, it will improve the employee's ____ on work", ['focus'], 'focus', 'Regular planning sharpens your focus on daily work.'),
  rq(27, 2, 'Section 2', 'Note Completion', "Thinking about the next day's work ensures important ____ get attention", ['tasks'], 'tasks', 'A daily 10–15 minute wrap-up prioritises key tasks for tomorrow.'),

  rq(28, 3, 'Section 3', 'Matching Headings', 'Section A', ['iv'], 'iv', 'Section A describes how deeper coal mining triggered deadly firedamp gas explosions.'),
  rq(29, 3, 'Section 3', 'Matching Headings', 'Section B', ['vi'], 'vi', 'Section B covers ventilation shafts, decaying fish phosphorus, and the 1750 flint wheel.'),
  rq(30, 3, 'Section 3', 'Matching Headings', 'Section C', ['iii'], 'iii', 'Section C shows clergy, doctors and lawyers campaigning after Felling Colliery to save miners.'),
  rq(31, 3, 'Section 3', 'Matching Headings', 'Section D', ['i'], 'i', 'Section D discusses the credit dispute between Sir Humphrey Davy and George Stephenson.'),
  rq(32, 3, 'Section 3', 'Matching Headings', 'Section E', ['viii'], 'viii', 'Section E highlights Dr William Reid Clanny, whose 1813 invention remains largely forgotten.'),

  rq(33, 3, 'Section 3', 'Summary Completion', 'Methods used for lighting created a serious risk of ____ due to firedamp', ['explosion'], 'explosion', 'Methane gas caused deadly firedamp explosions when touching a flame.'),
  rq(34, 3, 'Section 3', 'Summary Completion', 'Improve ventilation by separating the ____ into two parts', ['shaft'], 'shaft', 'Mines divided a single shaft into downcast and upcast passages.'),
  rq(35, 3, 'Section 3', 'Summary Completion', 'Another possibility was a device which created ____', ['sparks'], 'sparks', 'The 1750 flint-and-iron device produced a shower of sparks.'),
  rq(36, 3, 'Section 3', 'Summary Completion', 'This required additional ____ as well as maintenance and replacement', ['manpower'], 'manpower', 'The wheel demanded extra manpower to operate continuously.'),

  rq(37, 3, 'Section 3', 'Multiple Choice', 'What does the writer say about mine owners in 1810?', ['a'], 'A', 'Section C notes owners kept mines open and accepted miners’ deaths as unavoidable.'),
  rq(38, 3, 'Section 3', 'Multiple Choice', 'Significance of the explosion at Felling Colliery in 1812', ['b'], 'B', 'Public professions began paying attention and formed a safety society for miners.'),
  rq(39, 3, 'Section 3', 'Multiple Choice', 'Why Davy’s lamp was safer than previous lighting', ['d'], 'D', 'Holes in the wire mesh screen were too tiny for the flame to pass outside and ignite gas.'),
  rq(40, 3, 'Section 3', 'Multiple Choice', 'What the writer says about Davy and Stephenson', ['d'], 'D', 'Stephenson demonstrated an identical-principle lamp a few weeks before Davy presented his.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Singapore Arrival, GST Relief & Orchard Road',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–5 · Arriving in Singapore by plane',
          boxTitle: 'List of Places',
          instruction: 'Which places would you go to in the following situations? Choose the correct letter, A–H.',
          options: [
            { key: 'A', label: 'Information Desk' },
            { key: 'B', label: 'Hotel Reservation Counter' },
            { key: 'C', label: 'Lost and Found Counter' },
            { key: 'D', label: 'Red Channel' },
            { key: 'E', label: 'Green Channel' },
            { key: 'F', label: 'Level Two' },
            { key: 'G', label: 'Reception Desk' },
            { key: 'H', label: 'Baggage Claim Belt' },
          ],
          items: [
            { q: 1, label: 'You find after your flight that your suitcase has split.' },
            { q: 2, label: 'You want to reserve a room at a transit hotel.' },
            { q: 3, label: 'You are not sure if you have bought too much in the duty-free shop.' },
            { q: 4, label: 'You are not sure where to collect your luggage after your flight.' },
            { q: 5, label: 'You need someone to help you with your suitcases.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 6–10 · Singapore Airport (GST relief)',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 6, text: 'Everyone is obliged to pay 3% tax on goods they bring into Singapore.' },
            { q: 7, text: 'You can only reclaim tax on purchases made in certain shops.' },
            { q: 8, text: 'If you have spent a total of S$150 on your purchases, you can get a tax refund.' },
            { q: 9, text: 'You have to reclaim your tax within a certain amount of time.' },
            { q: 10, text: 'You will be charged a certain amount for administration when you get the tax back.' },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 11–14 · A walk around the Orchard Road district',
          instruction: 'Complete the sentences below. Choose NO MORE THAN THREE WORDS from the text for each answer.',
          items: [
            { q: 11, segments: ['The Singapore Marriott Hotel is described as an ', { q: 11, width: 'lg' }, '.'] },
            { q: 12, segments: ['The land that Tang bought was located opposite a ', { q: 12 }, '.'] },
            { q: 13, segments: ['The ', { q: 13, width: 'lg' }, ' of the new Tang building is very similar to that of the original building.'] },
            { q: 14, segments: ['Access to several ', { q: 14, width: 'lg' }, " at the Singapore Airlines Service Centre means that you don't need to wait for assistance."] },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Personal CV & Organised Work',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · Writing a personal CV',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 15, segments: ['Many job applicants do not dare to reveal in a CV what their real ', { q: 15 }, ' is.'] },
            { q: 16, segments: ['If applicants do not include what makes them distinctive, their CVs are likely to appear ', { q: 16 }, ' to the reader.'] },
            { q: 17, segments: ['Applicants need to find ways to define the ', { q: 17 }, ' that make them do well in their work.'] },
            { q: 18, segments: ['It can be helpful for applicants to try to base a consideration of themselves on the ', { q: 18 }, ' of others.'] },
            { q: 19, segments: ['Requesting the input of a dependable ', { q: 19 }, ' can help an applicant work out their own good points.'] },
            { q: 20, segments: ['It is best to avoid the ', { q: 20 }, ' used by many applicants when describing themselves in a CV.'] },
          ],
        },
        {
          type: 'notes',
          title: 'How to become more organised at work',
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              heading: 'Maintaining order in the work area involves',
              items: [
                ['keeping the minimum amount of necessary ', { q: 21 }, ' and paperwork'],
                ['restricting the number of personal ', { q: 22 }, ' on the work surface'],
                ['deciding on sensible ', { q: 23 }, ' for things that are needed regularly or hardly ever'],
                ['placing containers on the desk identified by ', { q: 24 }, ' to organise on-going paperwork'],
                ['storing documents if there is an official ', { q: 25 }, ' to do so'],
              ],
            },
            {
              heading: 'Planning ahead is important because',
              items: [
                ["in general, it will improve the employee's ", { q: 26 }, ' on work'],
                ["thinking about the next day's work ensures important ", { q: 27 }, ' are given due attention'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'A Significant Development in Mining Safety',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–32',
          boxTitle: 'List of Headings',
          instruction: 'Choose the correct heading for each section, A–E, from the list below.',
          options: [
            { key: 'i', label: 'A controversy over two versions of an invention' },
            { key: 'ii', label: 'The need to mine deeper for good quality coal' },
            { key: 'iii', label: 'Growing awareness of the need to improve conditions for miners' },
            { key: 'iv', label: 'A new danger caused by developments in mining' },
            { key: 'v', label: "The impact of poor air quality in mines on miners' health" },
            { key: 'vi', label: 'Early attempts to provide lighting without flames' },
            { key: 'vii', label: 'A demand by miners for new technology' },
            { key: 'viii', label: 'A person whose work never received full recognition' },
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
          type: 'notes',
          title: 'The problem of providing artificial lighting in coal mines',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Coal mines in Europe only really developed from the 13th century. As they became deeper, the methods used for lighting them created a serious risk of ', { q: 33 }, ' due to the presence of firedamp.'],
                ['One solution was to improve ventilation by separating the ', { q: 34 }, ' into two parts.'],
                ['However, better lighting was also needed. One suggestion was to use a chemical found in the skins of fish, but this was found to be unsafe.'],
                ['Another possibility was a device which created ', { q: 35 }, ', as it was believed these would not ignite the gas. However, this required additional ', { q: 36 }, ' as well as maintenance and replacement, and it was also unsafe.'],
              ],
            },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 37–40',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 37,
              prompt: 'What does the writer say about mine owners in 1810?',
              options: [
                { key: 'A', label: 'Most of them disregarded safety issues.' },
                { key: 'B', label: 'They were criticised for conditions in the mines.' },
                { key: 'C', label: 'Most of them used unfair pressure to keep mines open.' },
                { key: 'D', label: 'They were unaware of how dangerous the mines were.' },
              ],
            },
            {
              q: 38,
              prompt: 'According to the writer, what was the significance of the explosion at Felling Colliery in 1812?',
              options: [
                { key: 'A', label: 'It led to increased legal protection for miners.' },
                { key: 'B', label: 'It led to a change in public attitudes to mining safety.' },
                { key: 'C', label: 'It demonstrated the lack of concern of certain groups towards the miners.' },
                { key: 'D', label: 'It started a movement to give miners proper training in safety procedures.' },
              ],
            },
            {
              q: 39,
              prompt: 'The lamp presented by Davy was safer than previous methods of lighting because its flame',
              options: [
                { key: 'A', label: 'could not remain alight for a long time.' },
                { key: 'B', label: 'did not get large enough to ignite the firedamp.' },
                { key: 'C', label: 'did not have any contact with the air.' },
                { key: 'D', label: 'could not pass beyond the mesh screen.' },
              ],
            },
            {
              q: 40,
              prompt: 'What does the writer say about Davy and Stephenson?',
              options: [
                { key: 'A', label: "Davy refused to accept Stephenson's work as it had not been fully trialled." },
                { key: 'B', label: 'Davy insisted on the safety lamp being named after him rather than Stephenson.' },
                { key: 'C', label: "Stephenson claimed Davy's work was based on false principles." },
                { key: 'D', label: 'Stephenson produced a working example of a safety lamp before Davy.' },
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
