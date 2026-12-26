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

export const C16T3_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Taken to practise in a ____', ['park'], 'park', 'First they are taken to ride in the park away from traffic.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Instructors wear ____ shirts', ['blue'], 'blue', 'Supervisors wear red; instructors themselves wear blue shirts.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'A ____ is required and training is given', ['reference'], 'reference', 'Instructors must submit a reference from someone who saw them work with children.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Quiet times for a ____ or a game', ['story'], 'story', 'During quiet times the instructor may tell a story or play a game.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Classes are held even if there is ____', ['rain'], 'rain', 'Even if it rains, they put on waterproofs and keep cycling.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'What to bring: a ____', ['snack'], 'snack', 'Bring a snack for break time (drinks are provided).'),
  lq(7, 1, 'Part 1', 'Note Completion', "Charlie's ____", ['medication'], 'medication', 'Mother will bring Charlie’s medication with instructions.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'His ____ will be checked', ['helmet'], 'helmet', 'Staff check that every child’s helmet fits properly.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Go to the ____ to meet instructor', ['tent'], 'tent', 'Instructors meet their classes up in the tent.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Course costs $____ per week', ['199', '$199'], '199', 'One hundred ninety-nine dollars per week.'),

  lq(11, 2, 'Part 2', 'Choose Two', 'Advantage of agriculture/horticulture (choice 1)', ['a', 'c'], 'A or C', 'Active lifestyle/health benefits (A) and flexible working (C).', [11, 12]),
  lq(12, 2, 'Part 2', 'Choose Two', 'Advantage of agriculture/horticulture (choice 2)', ['a', 'c'], 'A or C', 'Active lifestyle/health benefits (A) and flexible working (C).', [11, 12]),
  lq(13, 2, 'Part 2', 'Choose Two', 'Disadvantage of working outdoors (choice 1)', ['b', 'c'], 'B or C', 'Quiet/remote location (B) and difficult cold/windy weather (C).', [13, 14]),
  lq(14, 2, 'Part 2', 'Choose Two', 'Disadvantage of working outdoors (choice 2)', ['b', 'c'], 'B or C', 'Quiet/remote location (B) and difficult cold/windy weather (C).', [13, 14]),
  lq(15, 2, 'Part 2', 'Matching', 'Fresh food commercial manager', ['d'], 'D', 'Work hard, play hard — fast-paced and sociable environment.'),
  lq(16, 2, 'Part 2', 'Matching', 'Agronomist', ['f'], 'F', 'Good opportunities to move quickly up the career ladder.'),
  lq(17, 2, 'Part 2', 'Matching', 'Fresh produce buyer', ['a'], 'A', '12-month maternity cover contract (temporary).'),
  lq(18, 2, 'Part 2', 'Matching', 'Garden centre sales manager', ['h'], 'H', 'Visiting centres in the region (local travel).'),
  lq(19, 2, 'Part 2', 'Matching', 'Tree technician', ['c'], 'C', 'Might accept someone straight from a training course (experience not essential).'),
  lq(20, 2, 'Part 2', 'Matching', 'Farm worker', ['g'], 'G', 'Possibility of renting a small cottage on the estate.'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Experiment on sweeteners (choice 1)', ['c', 'd'], 'C or D', 'Large sample of people (C) and subjects unaware of which drink they had (D).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Experiment on sweeteners (choice 2)', ['c', 'd'], 'C or D', 'Large sample of people (C) and subjects unaware of which drink they had (D).', [21, 22]),
  lq(23, 3, 'Part 3', 'Choose Two', 'Problem measuring fat in nuts (choice 1)', ['c', 'e'], 'C or E', 'Should have ground nuts more finely (C) and scales may have been inaccurate (E).', [23, 24]),
  lq(24, 3, 'Part 3', 'Choose Two', 'Problem measuring fat in nuts (choice 2)', ['c', 'e'], 'C or E', 'Should have ground nuts more finely (C) and scales may have been inaccurate (E).', [23, 24]),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'Restaurants could reduce obesity if menus', ['c'], 'C', 'Put low-calorie items at the start and end of the menu.'),
  lq(26, 3, 'Part 3', 'Multiple Choice', 'Food manufacturers deliberately', ['a'], 'A', 'Make calorie counts on labels confusing.'),
  lq(27, 3, 'Part 3', 'Multiple Choice', 'Rosie says about exercise in England', ['b'], 'B', 'Most people report doing far more than motion sensors actually record.'),
  lq(28, 3, 'Part 3', 'Multiple Choice', 'Stairs in train station illustrate', ['a'], 'A', 'Minor environmental changes that influence behaviour.'),
  lq(29, 3, 'Part 3', 'Multiple Choice', 'Reference to exercise in presentation', ['a'], 'A', 'Leave it out to keep a narrow focus on nutrition.'),
  lq(30, 3, 'Part 3', 'Multiple Choice', 'What students will do next', ['c'], 'C', 'Decide what to include and its order before making slides.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Imagine someone like a ____ knitting', ['grandmother'], 'grandmother', 'We often picture an elderly person like a grandmother.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'A ____ ago knitting was expected to disappear', ['decade'], 'decade', 'During the previous decade it was predicted to vanish.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Buying more ____ for knitting', ['equipment'], 'equipment', 'Sales figures for knitting equipment are rising.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Support in times of ____ difficulty', ['economic'], 'economic', 'Helpful during economic hardship.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Requires only ____ skills', ['basic'], 'basic', 'The skills needed to start are quite basic.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Early knitted items were ____ in shape', ['round'], 'round', 'Most early garments produced were round rather than flat.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Needles made from wood and ____', ['bone'], 'bone', 'Hand-carved from wood and natural materials like bone.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Early yarns felt ____ to touch', ['rough'], 'rough', 'Early yarns were often very rough on the skin.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Own ____ of knitting', ['style'], 'style', 'Regional differences in style developed.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Looking after ____ while knitting', ['sheep'], 'sheep', 'People knitted while watching over sheep.'),
];

export const C16T3_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching Information', 'The chance to go into caves', ['e'], 'E', 'Passes the entrance to Butter Caves visitor attraction, ideal to visit or shelter in.'),
  rq(2, 1, 'Section 1', 'Matching Information', 'The chance to spend time beside a lake', ['d'], 'D', 'Reaches a lakeside shore convenient for swimming.'),
  rq(3, 1, 'Section 1', 'Matching Information', 'Some unusual architecture', ['c'], 'C', 'Cottesloe is famous for its strange-looking houses.'),
  rq(4, 1, 'Section 1', 'Matching Information', 'Unsuitability for young children', ['a'], 'A', 'Children under six should not take this uneven walk.'),
  rq(5, 1, 'Section 1', 'Matching Information', 'Length of walk depends on the weather', ['c'], 'C', 'Walkers can take a shorter direct path if it rains.'),

  rq(6, 1, 'Section 1', 'True / False / Not Given', 'Traditionally scarecrows were human-sized.', ['true'], 'TRUE', '“A traditional scarecrow was a life-size model of a man or woman.”'),
  rq(7, 1, 'Section 1', 'True / False / Not Given', 'The September competition was the first in Maplehampton.', ['not given'], 'NOT GIVEN', 'The text never states whether earlier competitions took place.'),
  rq(8, 1, 'Section 1', 'True / False / Not Given', 'Farmers who gave materials could compete.', ['not given'], 'NOT GIVEN', 'No rule is mentioned about whether donating farmers could enter.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Old clothes were supplied to competitors.', ['false'], 'FALSE', 'Competitors brought their own old clothes.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'The venue changed because of the weather.', ['true'], 'TRUE', 'High temperatures moved it indoors to the village hall.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Competitors could get advice on making scarecrows.', ['true'], 'TRUE', 'Local artist Tracey Sanzo provided ideas and guidance.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Judges preferred the alien over the giant bird.', ['not given'], 'NOT GIVEN', 'They won separate adult and children’s classes and were not compared.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Organisers supplied a picnic.', ['false'], 'FALSE', 'Participants and spectators brought their own picnics.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Alice Cameron bought a scarecrow to scare birds from crops.', ['false'], 'FALSE', 'She bought it simply to enjoy looking at it on her balcony.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Drinks that are ____ for the customer', ['correct'], 'correct', 'Ensure every drink order is completely correct.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Ignore any ____ around you', ['conversation'], 'conversation', 'Avoid getting distracted by nearby conversation.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Clean the machine ____ regularly', ['filter'], 'filter', 'Routinely rinse out the machine filter.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Use ground coffee that is ____', ['fresh'], 'fresh', 'Always make drinks with completely fresh ground coffee.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'Too early reduces the ____', ['flavour', 'flavor'], 'flavour / flavor', 'Stopping too soon leaves the drink lacking flavour/flavor.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Too late makes the coffee ____', ['bitter'], 'bitter', 'Delaying the finish leaves a bitter taste.'),
  rq(21, 2, 'Section 2', 'Note Completion', "Ask about the customers' ____", ['day'], 'day', 'Great baristas ask guests how their day is going.'),
  rq(22, 2, 'Section 2', 'Note Completion', 'Important ____ in the area', ['issues'], 'issues', 'Keep informed about important local community issues.'),

  rq(23, 2, 'Section 2', 'Note Completion', 'Ask for some ____ as they introduce themselves', ['relevant information', 'information'], '(relevant) information', 'Share name plus relevant information like role or reason.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'Make sure the ____ is available to everyone', ['meeting agenda', 'agenda'], '(meeting) agenda', 'Everyone should see or have a copy of the agenda.'),
  rq(25, 2, 'Section 2', 'Note Completion', 'Solve any ____ quickly', ['conflicts'], 'conflicts', 'Resolve conflicts promptly before they grow.'),
  rq(26, 2, 'Section 2', 'Note Completion', 'Avoid ____ by involving a range of people', ['tension'], 'tension', 'Overloading the same people creates tension.'),
  rq(27, 2, 'Section 2', 'Note Completion', 'Have some kind of ____ afterwards', ['social activity'], 'social activity', 'Follow the meeting with a social activity like a meal.'),

  rq(28, 3, 'Section 3', 'Matching Headings', 'Section A', ['vii'], 'vii', 'Focuses on feathers as expressive male accessories historically.'),
  rq(29, 3, 'Section 3', 'Matching Headings', 'Section B', ['iii'], 'iii', 'Describes the 16th-century explosion in feather popularity.'),
  rq(30, 3, 'Section 3', 'Matching Headings', 'Section C', ['i'], 'i', 'Connects exotic feathers with global exploration and awareness.'),
  rq(31, 3, 'Section 3', 'Matching Headings', 'Section D', ['vi'], 'vi', 'Explains feathers as weather protection and signs of refinement.'),
  rq(32, 3, 'Section 3', 'Matching Headings', 'Section E', ['viii'], 'viii', 'Explains why European armies continued wearing feathers.'),
  rq(33, 3, 'Section 3', 'Matching Headings', 'Section F', ['v'], 'v', 'Highlights a new methodology studying material objects in history.'),
  rq(34, 3, 'Section 3', 'Multiple Choice', 'Information about 16th-century feather use', ['b'], 'B', 'Complex dyeing recipes coloured feathers artificially (e.g., black).'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'What Duke Frederick’s 1599 feather outfit represented', ['c'], 'C', 'Cultural connectedness and openness toward the Americas.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', 'Why feathers survived in European military dress', ['b'], 'B', 'They made warfare seem graceful, brave and noble.'),
  rq(37, 3, 'Section 3', 'Matching', 'Hats decorated with long black feathers', ['c'], 'C', 'Still worn today by Italy’s Bersaglieri soldiers.'),
  rq(38, 3, 'Section 3', 'Matching', 'Feathers from cranes and swallows', ['g'], 'G', 'Became popular hat decorations for urban citizens in the 16th century.'),
  rq(39, 3, 'Section 3', 'Matching', 'Feathers from exotic birds', ['e'], 'E', 'Used to make Duke Frederick’s costume.'),
  rq(40, 3, 'Section 3', 'Matching', 'Peacock feathers', ['b'], 'B', 'Eleanor of Toledo wore them in hats to stay dry in rain.'),
];

export const C16T3_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Junior Cycle Camp',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'JUNIOR CYCLE CAMP',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              items: [
                ['Charlie would be placed in Level 5.'],
                ['First of all, children at this level are taken to practise in a ', { q: 1 }, '.'],
              ],
            },
            {
              heading: 'Instructors & Classes',
              items: [
                ['Instructors wear ', { q: 2 }, ' shirts.'],
                ['A ', { q: 3 }, ' is required and training is given.'],
                ['Quiet times during the morning for a ', { q: 4 }, ' or a game.'],
                ['Classes are held even if there is ', { q: 5 }, '.'],
              ],
            },
            {
              heading: 'What to bring',
              items: [
                ['A change of clothing, a ', { q: 6 }, ', shoes (not sandals), and Charlie’s ', { q: 7 }, '.'],
              ],
            },
            {
              heading: 'Day 1 & Cost',
              items: [
                ['Arrive at 9.20 am. Before class, his ', { q: 8 }, ' will be checked.'],
                ['Then go to the ', { q: 9 }, ' to meet his class instructor.'],
                ['Cost: $', { q: 10 }, ' per week.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Agriculture & Horticulture Careers',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'choose_two',
          qRange: [11, 12],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO main advantages of working in agriculture and horticulture does Megan mention?',
          options: [
            { key: 'A', label: 'the active lifestyle' },
            { key: 'B', label: 'the above-average salaries' },
            { key: 'C', label: 'the flexible working opportunities' },
            { key: 'D', label: 'the opportunities for overseas travel' },
            { key: 'E', label: 'the chance to be in a natural environment' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [13, 14],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO disadvantages are likely for people working outdoors?',
          options: [
            { key: 'A', label: 'the increasing risk of accidents' },
            { key: 'B', label: 'being in a very quiet location' },
            { key: 'C', label: 'difficult weather conditions at times' },
            { key: 'D', label: 'the cost of housing' },
            { key: 'E', label: 'the level of physical fitness required' },
          ],
        },
        {
          type: 'match',
          title: 'Job opportunities',
          boxTitle: 'Information',
          instruction: 'Choose SIX answers from the box, A–H, next to Questions 15–20.',
          options: [
            { key: 'A', label: 'not a permanent job' },
            { key: 'B', label: 'involves leading a team' },
            { key: 'C', label: 'experience not essential' },
            { key: 'D', label: 'intensive work but also fun' },
            { key: 'E', label: 'chance to earn more through overtime' },
            { key: 'F', label: 'chance for rapid promotion' },
            { key: 'G', label: 'accommodation available' },
            { key: 'H', label: 'local travel involved' },
          ],
          items: [
            { q: 15, label: 'Fresh food commercial manager' },
            { q: 16, label: 'Agronomist' },
            { q: 17, label: 'Fresh produce buyer' },
            { q: 18, label: 'Garden centre sales manager' },
            { q: 19, label: 'Tree technician' },
            { q: 20, label: 'Farm worker' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Diet & Obesity Presentation (Adam & Rosie)',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO points does Adam make about his experiment on artificial sweeteners?',
          options: [
            { key: 'A', label: 'The results were what he had predicted.' },
            { key: 'B', label: 'The experiment was simple to set up.' },
            { key: 'C', label: 'A large sample of people was tested.' },
            { key: 'D', label: 'The subjects were unaware of what they were drinking.' },
            { key: 'E', label: 'The test was repeated several times for each person.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [23, 24],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO problems did Rosie have when measuring the fat content of nuts?',
          options: [
            { key: 'A', label: 'She used the wrong sort of nuts.' },
            { key: 'B', label: 'She used an unsuitable chemical.' },
            { key: 'C', label: 'She did not grind the nuts finely enough.' },
            { key: 'D', label: 'The information on the nut package was incorrect.' },
            { key: 'E', label: 'The weighing scales may have been unsuitable.' },
          ],
        },
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 25,
              prompt: 'Adam suggests that restaurants could reduce obesity if their menus',
              options: [
                { key: 'A', label: 'offered fewer options.' },
                { key: 'B', label: 'had more low-calorie foods.' },
                { key: 'C', label: 'were organised in a particular way.' },
              ],
            },
            {
              q: 26,
              prompt: 'The students agree that food manufacturers deliberately',
              options: [
                { key: 'A', label: 'make calorie counts hard to understand.' },
                { key: 'B', label: 'fail to provide accurate calorie counts.' },
                { key: 'C', label: 'use ineffective methods to reduce calories.' },
              ],
            },
            {
              q: 27,
              prompt: 'What does Rosie say about levels of exercise in England?',
              options: [
                { key: 'A', label: 'The amount recommended is much too low.' },
                { key: 'B', label: 'Most people overestimate how much they do.' },
                { key: 'C', label: 'Women now exercise more than they used to.' },
              ],
            },
            {
              q: 28,
              prompt: 'Adam refers to stairs in a train station to illustrate',
              options: [
                { key: 'A', label: "practical changes that can influence people's behaviour." },
                { key: 'B', label: 'methods of helping people with mobility problems.' },
                { key: 'C', label: 'ways of preventing accidents by controlling crowds.' },
              ],
            },
            {
              q: 29,
              prompt: 'What do they agree about including exercise in their presentation?',
              options: [
                { key: 'A', label: 'They should probably leave it out.' },
                { key: 'B', label: 'They need to do more research on it.' },
                { key: 'C', label: 'They should discuss this with their tutor.' },
              ],
            },
            {
              q: 30,
              prompt: 'What are the students going to do next?',
              options: [
                { key: 'A', label: 'prepare some slides for it' },
                { key: 'B', label: 'find out how long they have for it' },
                { key: 'C', label: 'decide on its content and organisation' },
              ],
            },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Hand Knitting',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Hand knitting',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Interest in knitting',
              items: [
                ['We imagine someone like a ', { q: 31 }, ' knitting.'],
                ['A ', { q: 32 }, ' ago, knitting was expected to disappear.'],
                ['People are buying more ', { q: 33 }, ' for knitting nowadays.'],
              ],
            },
            {
              heading: 'Benefits of knitting',
              items: [
                ['Gives support in times of ', { q: 34 }, ' difficulty.'],
                ['Requires only ', { q: 35 }, ' skills and little money to start.'],
              ],
            },
            {
              heading: 'Early knitting',
              items: [
                ['Findings show early knitted items to be ', { q: 36 }, ' in shape.'],
                ['First needles made of natural materials like wood and ', { q: 37 }, '.'],
                ['Early yarns felt ', { q: 38 }, ' to touch.'],
                ['Geographical areas had their own ', { q: 39 }, ' of knitting.'],
                ['Everyday tasks like looking after ', { q: 40 }, ' were done while knitting.'],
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
      title: 'Bingham Walks & Scarecrow Competition',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–5 · Walks starting from Bingham Town Hall',
          boxTitle: 'Routes A–E',
          instruction: 'Which paragraph mentions the following? Write the correct letter, A–E.',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Route A' },
            { key: 'B', label: 'Route B' },
            { key: 'C', label: 'Route C' },
            { key: 'D', label: 'Route D' },
            { key: 'E', label: 'Route E' },
          ],
          items: [
            { q: 1, label: 'the chance to go into caves' },
            { q: 2, label: 'the chance to spend time beside a lake' },
            { q: 3, label: 'some unusual architecture' },
            { q: 4, label: 'unsuitability for young children' },
            { q: 5, label: 'the length of the walk depending on the weather' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 6–14 · Maplehampton scarecrow competition',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 6, text: 'Traditionally, most scarecrows were the same size as a human being.' },
            { q: 7, text: 'The competition in September was the first one in Maplehampton.' },
            { q: 8, text: 'The farmers who provided materials could take part in the competition.' },
            { q: 9, text: 'Old clothes were supplied to the people who made the scarecrows.' },
            { q: 10, text: 'The venue for the competition was changed because of the weather.' },
            { q: 11, text: 'Competitors could get advice on making their scarecrows.' },
            { q: 12, text: "In the judges' opinion, the alien scarecrow was better than the giant bird." },
            { q: 13, text: 'The competition organisers supplied a picnic for everyone.' },
            { q: 14, text: 'Alice Cameron bought a scarecrow to frighten birds away from her crops.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Great Baristas & Running a Meeting',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'notes',
          title: 'Notes on being a great barista',
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              heading: 'Serving & Equipment',
              items: [
                ['Be sure you make drinks that are ', { q: 15 }, ' for the customer.'],
                ['Ignore any ', { q: 16 }, ' around you.'],
                ['Clean the machine ', { q: 17 }, ' regularly.'],
                ['Always use ground coffee that is ', { q: 18 }, '.'],
              ],
            },
            {
              heading: 'Making the coffee & service',
              items: [
                ['Stopping too early reduces the ', { q: 19 }, '; too late makes it ', { q: 20 }, '.'],
                ["Ask about the customers' ", { q: 21 }, ' and know important ', { q: 22 }, ' in the area.'],
              ],
            },
          ],
        },
        {
          type: 'flowchart',
          title: 'Tips for running a meeting',
          instruction: 'Complete the flow chart below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          steps: [
            ['Arrange seats according to the type of meeting and participants.'],
            ['In small meetings, ask people for some ', { q: 23 }, ' as they introduce themselves.'],
            ['Make sure the ', { q: 24 }, ' is available to everyone.'],
            ['Involve people in the discussion and solve any ', { q: 25 }, ' quickly.'],
            ['Avoid ', { q: 26 }, ' by involving a range of people in tasks.'],
            ['Thank people for coming, and possibly have some kind of ', { q: 27 }, ' afterwards.'],
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Feathers as Decoration in European History',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–33',
          boxTitle: 'List of Headings',
          instruction: 'Choose the correct heading for each section, A–F.',
          options: [
            { key: 'i', label: 'The link between feathers and a wider international awareness' },
            { key: 'ii', label: 'An unsuitable decoration for military purposes' },
            { key: 'iii', label: 'A significant rise in the popularity of feathers' },
            { key: 'iv', label: 'Growing disapproval of the trapping of birds for their feathers' },
            { key: 'v', label: 'A new approach to researching the past' },
            { key: 'vi', label: 'Feathers as protection and as a symbol of sophistication' },
            { key: 'vii', label: 'An interesting relationship between the wearing of feathers and gender' },
            { key: 'viii', label: 'A reason for the continued use of feathers by soldiers' },
          ],
          items: [
            { q: 28, label: 'Section A' },
            { q: 29, label: 'Section B' },
            { q: 30, label: 'Section C' },
            { q: 31, label: 'Section D' },
            { q: 32, label: 'Section E' },
            { q: 33, label: 'Section F' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 34–36',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 34,
              prompt: 'In Section B, what information is given about 16th-century feather use?',
              options: [
                { key: 'A', label: 'Some were not real feathers, but imitations.' },
                { key: 'B', label: 'They were sometimes coloured artificially.' },
                { key: 'C', label: 'Birds were specially bred for their feathers.' },
                { key: 'D', label: 'There was some disapproval of their use for decoration.' },
              ],
            },
            {
              q: 35,
              prompt: 'Rublack suggests Duke Frederick’s 1599 feather costume represented',
              options: [
                { key: 'A', label: 'a lack of sensitivity to American traditions.' },
                { key: 'B', label: 'a rejection of beliefs held by those around him.' },
                { key: 'C', label: 'a positive attitude towards the culture of the Americas.' },
                { key: 'D', label: 'a wish to follow a fashion of the time.' },
              ],
            },
            {
              q: 36,
              prompt: 'One reason feathers survived in European military costume was because',
              options: [
                { key: 'A', label: 'birds were seen as having religious significance.' },
                { key: 'B', label: 'feathers suggested certain qualities about military activities.' },
                { key: 'C', label: 'the power of feathers was feared by other cultures.' },
                { key: 'D', label: 'soldiers associated particular birds with warlike qualities.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 37–40 · Sentence Endings',
          boxTitle: 'Endings A–G',
          instruction: 'Complete each sentence with the correct ending, A–G.',
          options: [
            { key: 'A', label: 'lost popularity in the 16th century.' },
            { key: 'B', label: 'were used as protection from bad weather.' },
            { key: 'C', label: 'are worn today by some soldiers.' },
            { key: 'D', label: 'could only be worn by men of noble birth.' },
            { key: 'E', label: 'were used to create an outfit worn by a person of high status.' },
            { key: 'F', label: 'were once awarded for military achievements.' },
            { key: 'G', label: 'became popular decorations for urban dwellers in the 16th century.' },
          ],
          items: [
            { q: 37, label: 'Hats decorated with long black feathers' },
            { q: 38, label: 'Feathers from cranes and swallows' },
            { q: 39, label: 'Feathers from exotic birds' },
            { q: 40, label: 'Peacock feathers' },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 16 GT · Test 3',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        "A magazine wants to include contributions from its readers for an article called 'The book that influenced me most'.",
      instructionLead: 'Write a letter to the editor of the magazine. In your letter:',
      bullets: [
        'describe what this book was about',
        'explain how this book influenced you',
        'say whether this book would be likely to influence other people',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder:
        "Dear Sir or Madam,\n\nI am writing to contribute to your upcoming article 'The book that influenced me most'...",
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt: 'Some people spend most of their lives living close to where they were born.',
      questions: ['What might be the reasons for this?', 'What are the advantages and disadvantages?'],
      placeholder:
        'Many people choose to remain near their hometown throughout their adult lives for family, financial, or cultural reasons...',
    },
  },
};
