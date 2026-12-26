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

export const C16T1_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Create a cover for an ____', ['egg'], 'egg', 'Tiny Engineers design a protective cover around an egg before dropping it.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Build the tallest ____', ['tower'], 'tower', 'The competition challenges children to build the highest tower.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Make a ____ powered by a balloon', ['car'], 'car', 'Children build a balloon-powered car driven by escaping air.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Build model cars, trucks and ____', ['animals', 'animal'], 'animals', 'Junior Engineers construct model cars, trucks and animals and program them.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Build the longest ____ using card and wood', ['bridge'], 'bridge', 'The prize goes to the longest bridge made from card and wood.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Create a short ____ with special software', ['movie', 'film'], 'movie / film', 'They make a five-minute movie/film using animation software.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Build, ____ and program a humanoid robot', ['decorate'], 'decorate', 'They build a humanoid robot, decorate it, and program its movement.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'Held on ____ from 10 am to 11 am', ['wednesdays', 'wednesday'], 'Wednesdays', 'Classes moved from Monday to Wednesdays.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Building 10A, ____ Industrial Estate', ['fradstone'], 'Fradstone', 'Spelled F-R-A-D-S-T-O-N-E.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Plenty of ____ is available', ['parking'], 'parking', 'There is always plenty of parking available.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', "Stevenson's was founded in", ['c'], 'C', 'Ronald Stevenson founded the company in 1926.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', "Originally, Stevenson's manufactured goods for", ['a'], 'A', 'For the first five years they supplied hospitals and the healthcare industry.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'What does the speaker say about the premises?', ['b'], 'B', 'Moving has never been necessary; they plan refurbishment on the current site.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'Programme for the work experience group includes', ['c'], 'C', 'Most mornings include a presentation from one of the managers.'),
  lq(15, 2, 'Part 2', 'Map Labelling', 'Coffee room', ['h'], 'H', 'Going left from reception, the door facing you at the end is H.'),
  lq(16, 2, 'Part 2', 'Map Labelling', 'Warehouse', ['c'], 'C', 'Next to the factory, accessed across the far side of the courtyard on the right (C).'),
  lq(17, 2, 'Part 2', 'Map Labelling', 'Staff canteen', ['g'], 'G', 'Directly next to reception overlooking the courtyard and access road (G).'),
  lq(18, 2, 'Part 2', 'Map Labelling', 'Meeting room', ['b'], 'B', 'Left of courtyard to the end; last room on the right with no daylight (B).'),
  lq(19, 2, 'Part 2', 'Map Labelling', 'Human resources', ['i'], 'I', 'Second room along the corridor left from reception facing the main road (I).'),
  lq(20, 2, 'Part 2', 'Map Labelling', 'Boardroom', ['a'], 'A', 'At the end past the courtyard on the left next to the factory with tree views (A).'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Useful part of introductory stage (choice 1)', ['c', 'e'], 'C or E', 'Both valued the Natural History Museum (C) and research handouts (E).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Useful part of introductory stage (choice 2)', ['c', 'e'], 'C or E', 'Both valued the Natural History Museum (C) and research handouts (E).', [21, 22]),
  lq(23, 3, 'Part 3', 'Choose Two', 'Change to proposals (choice 1)', ['b', 'e'], 'B or E', 'They will be less specific about outcomes (B) and make notes more evaluative (E).', [23, 24]),
  lq(24, 3, 'Part 3', 'Choose Two', 'Change to proposals (choice 2)', ['b', 'e'], 'B or E', 'They will be less specific about outcomes (B) and make notes more evaluative (E).', [23, 24]),
  lq(25, 3, 'Part 3', 'Matching', 'Falcon (Landseer)', ['d'], 'D', 'Suggests a potential threat/danger from the bird’s stare.'),
  lq(26, 3, 'Part 3', 'Matching', 'Fish hawk (Audubon)', ['c'], 'C', 'Focuses on the impression of rapid movement.'),
  lq(27, 3, 'Part 3', 'Matching', 'Kingfisher (van Gogh)', ['a'], 'A', 'Links to a childhood memory walking with her grandfather.'),
  lq(28, 3, 'Part 3', 'Matching', 'Portrait of William Wells', ['h'], 'H', 'Shows humanity’s ambiguous, confused attitude toward exploiting nature.'),
  lq(29, 3, 'Part 3', 'Matching', 'Vairumati (Gauguin)', ['f'], 'F', 'Refers to the never-ending continuity of life.'),
  lq(30, 3, 'Part 3', 'Matching', 'Portrait of Giovanni de Medici', ['g'], 'G', 'The boy gently holds the bird to protect it.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Stoicism is relevant because of its ____ appeal', ['practical'], 'practical', 'Stoicism is called the most practical of philosophies.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Despite not being intended for ____', ['publication'], 'publication', 'The famous Stoics never wrote anything down for publication.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'The ____ people make in response can be controlled', ['choices'], 'choices', 'Epictetus said choices made in response are under our control.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Experiences others consider as ____', ['negative'], 'negative', 'A Stoic views differently what others judge as wholly negative.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'George Washington organised a ____ about Cato', ['play'], 'play', 'He put on a play based on Cato’s life to inspire his men.'),
  lq(36, 4, 'Part 4', 'Note Completion', "Adam Smith's ideas on ____ were influenced", ['capitalism'], 'capitalism', 'Smith’s theories on capitalism drew on Stoic ideas.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'CBT treatment for ____', ['depression'], 'depression', 'CBT is most commonly used to treat depression.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Base their thinking on ____', ['logic'], 'logic', 'Patients challenge irrational beliefs using logic.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Identifying obstacles as ____', ['opportunity'], 'opportunity', 'Stoics teach turning obstacles into opportunity.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'It requires a lot of ____', ['practice', 'practise'], 'practice / practise', 'Mastering Stoic living requires considerable practice.'),
];

export const C16T1_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'Interested in the subject despite the way it is taught', ['d'], 'D', 'Violeta loves tourism but thinks lessons spend too much time listening to the teacher.'),
  rq(2, 1, 'Section 1', 'Matching', 'Hoping to have a career making use of the subject', ['b'], 'B', 'Lucy wants to join the diplomatic service to apply her history knowledge.'),
  rq(3, 1, 'Section 1', 'Matching', 'Finds the subject harder than expected', ['c'], 'C', 'Mark expected school computing to be easy but says it was far harder.'),
  rq(4, 1, 'Section 1', 'Matching', 'Finds the lessons very entertaining', ['e'], 'E', 'Walid says art classes are full of fun activities with no boredom.'),
  rq(5, 1, 'Section 1', 'Matching', 'Appreciates the benefit of doing challenging work', ['a'], 'A', 'Krishnan welcomes being pushed with extra assignments so he stays motivated.'),
  rq(6, 1, 'Section 1', 'Matching', 'Realised the connection between two things', ['b'], 'B', 'Lucy discovered how past history connects with current world politics.'),

  rq(7, 1, 'Section 1', 'True / False / Not Given', 'The festival is held every year.', ['true'], 'TRUE', '“As usual, the festival takes place on the final weekend of June” and planning started after last year’s.'),
  rq(8, 1, 'Section 1', 'True / False / Not Given', "This year's festival focuses on the town's history.", ['true'], 'TRUE', 'Its theme is “Ripton through the ages”, showing how the town developed.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Goods displayed in the craft fair are unlike ones found in shops.', ['not given'], 'NOT GIVEN', 'The text never compares craft fair items to ordinary shop goods.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'The barbecue will be cancelled if it rains.', ['false'], 'FALSE', 'It moves indoors into the town hall if it rains.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Adults can attend the barbecue at any time without charge.', ['false'], 'FALSE', 'Adults enter free until 6 pm and pay £5 afterwards.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Amateur musicians will perform during the whole of the barbecue.', ['false'], 'FALSE', 'Amateurs play in the afternoon; professionals play in the evening.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Seating is available for watching the boat races.', ['true'], 'TRUE', 'There is standing room plus a number of benches.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'People attending the festival will be asked to donate some money.', ['not given'], 'NOT GIVEN', 'Proceeds support sports clubs, but visitors are not said to be asked for donations.'),

  rq(15, 2, 'Section 2', 'Table Completion', 'Lifting sacks of ____', ['fertiliser', 'fertilizer'], 'fertiliser / fertilizer', 'Moving 50-kilogramme fertiliser bags is given as a heavy-load risk.'),
  rq(16, 2, 'Section 2', 'Table Completion', 'Lifting a restless ____', ['animal'], 'animal', 'A lively, agitated animal is hard to hold while lifting.'),
  rq(17, 2, 'Section 2', 'Table Completion', 'Moving something around a big ____', ['obstacle'], 'obstacle', 'Carrying away from the body to see past a large obstacle strains the back.'),
  rq(18, 2, 'Section 2', 'Table Completion', 'Buy particular ____ to help with support', ['aids'], 'aids', 'Handling aids take weight off the load and reduce injury risk.'),
  rq(19, 2, 'Section 2', 'Table Completion', 'A lot of ____ while working', ['bending'], 'bending', 'Repetitive bending creates awkward posture stress.'),
  rq(20, 2, 'Section 2', 'Table Completion', 'Fixing a fallen ____', ['gate'], 'gate', 'Repairing a gate that collapsed onto the ground is cited as an example.'),

  rq(21, 2, 'Section 2', 'Sentence Completion', 'A ____ approach to selling is fine...', ['proactive'], 'proactive', 'Be proactive in offering assistance without annoying shoppers.'),
  rq(22, 2, 'Section 2', 'Sentence Completion', 'Recommend additional products and ____', ['special offers'], 'special offers', 'Point out products with special offers without pressuring customers.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'Similar products which have different ____', ['brand names'], 'brand names', 'Know pros and cons of similar items under different brand names.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', "Avoid ____ by saying more than 'no'", ['negativity'], 'negativity', 'Negativity puts shoppers off; follow up with a positive alternative.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'Keep an eye on the ____ of goods on shelves', ['presentation'], 'presentation', 'Returning misplaced items keeps the shop tidy and maintains presentation.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', 'Problems paying with their ____', ['credit card'], 'credit card', 'Speak quietly if a shopper’s credit card is declined at the till.'),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'Any ____ from a customer should not affect treatment', ['rudeness'], 'rudeness', 'Treat shoppers with respect even when faced with rudeness.'),

  rq(28, 3, 'Section 3', 'Matching Headings', 'Paragraph A', ['vi'], 'vi', 'Describes the disturbing museum artwork that angered Ferrando.'),
  rq(29, 3, 'Section 3', 'Matching Headings', 'Paragraph B', ['iv'], 'iv', 'Introduces the foldable helmet and glass water bottle with physical details.'),
  rq(30, 3, 'Section 3', 'Matching Headings', 'Paragraph C', ['ii'], 'ii', 'Explains bottle waste and why Ferrando’s alternative is needed.'),
  rq(31, 3, 'Section 3', 'Matching Headings', 'Paragraph D', ['viii'], 'viii', 'Looks back at late-20th-century consumer culture and how water became bottled.'),
  rq(32, 3, 'Section 3', 'Matching Headings', 'Paragraph E', ['v'], 'v', 'Contrasts millennials/teenagers today with older generations.'),
  rq(33, 3, 'Section 3', 'Matching Headings', 'Paragraph F', ['i'], 'i', 'Recalls decades ago when funding options for inventors were limited.'),
  rq(34, 3, 'Section 3', 'Matching Headings', 'Paragraph G', ['iii'], 'iii', 'Explains crowdfunding as a debt-free, pre-sale way to test demand.'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'What does Ferrando say about his glass water bottle?', ['d'], 'D', 'He wants people to clip it onto what they wear as a status symbol of recycling.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', "What does the writer find fascinating about Ferrando's story?", ['d'], 'D', 'It signals an unexpected shift in consumer attitudes toward status and sustainability.'),
  rq(37, 3, 'Section 3', 'Multiple Choice', "What does the writer suggest about Closca's bike helmet?", ['a'], 'A', 'It is ingenious and stocked at New York’s Museum of Modern Art (functional and artistic).'),
  rq(38, 3, 'Section 3', 'Summary Completion', 'Money from the bank or someone in the ____', ['family'], 'family', 'Previously inventors had to borrow from a bank, card, or family member.'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Used a well-known ____ to advertise his product', ['platform'], 'platform', 'He posted the venture on a recognised creative-funding platform.'),
  rq(40, 3, 'Section 3', 'Summary Completion', 'Followed by a ____ bottle', ['multi-coloured', 'multicoloured', 'multi-colored', 'multicolored'], 'multi-coloured / multi-colored', 'Reaching $60,000 unlocked a multi-coloured bottle edition.'),
];

export const C16T1_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: "Children's Engineering Workshops",
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: "Children's Engineering Workshops",
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Tiny Engineers (ages 4–5)',
              items: [
                ['Create a cover for an ', { q: 1 }, ' so they can drop it from a height without breaking it.'],
                ['Take part in a competition to build the tallest ', { q: 2 }, '.'],
                ['Make a ', { q: 3 }, ' powered by a balloon.'],
              ],
            },
            {
              heading: 'Junior Engineers (ages 6–8)',
              items: [
                ['Build model cars, trucks and ', { q: 4 }, ' and learn how to program them so they can move.'],
                ['Take part in a competition to build the longest ', { q: 5 }, ' using card and wood.'],
                ['Create a short ', { q: 6 }, ' with special software.'],
                ['Build, ', { q: 7 }, ' and program a humanoid robot.'],
                ['Cost for a five-week block: £50'],
                ['Held on ', { q: 8 }, ' from 10 am to 11 am'],
              ],
            },
            {
              heading: 'Location',
              items: [
                ['Building 10A, ', { q: 9 }, ' Industrial Estate, Grasford'],
                ['Plenty of ', { q: 10 }, ' is available.'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: "Stevenson's Site Orientation",
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: "Stevenson's was founded in",
              options: [
                { key: 'A', label: '1923.' },
                { key: 'B', label: '1924.' },
                { key: 'C', label: '1926.' },
              ],
            },
            {
              q: 12,
              prompt: "Originally, Stevenson's manufactured goods for",
              options: [
                { key: 'A', label: 'the healthcare industry.' },
                { key: 'B', label: 'the automotive industry.' },
                { key: 'C', label: 'the machine tools industry.' },
              ],
            },
            {
              q: 13,
              prompt: 'What does the speaker say about the company premises?',
              options: [
                { key: 'A', label: 'The company has recently moved.' },
                { key: 'B', label: 'The company has no plans to move.' },
                { key: 'C', label: 'The company is going to move shortly.' },
              ],
            },
            {
              q: 14,
              prompt: 'The programme for the work experience group includes',
              options: [
                { key: 'A', label: 'time to do research.' },
                { key: 'B', label: 'meetings with a teacher.' },
                { key: 'C', label: 'talks by staff.' },
              ],
            },
          ],
        },
        {
          type: 'map',
          title: "Plan of Stevenson's site",
          instruction: 'Label the map below. Write the correct letter, A–J, next to Questions 15–20.',
          variant: 'stevenson',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
          items: [
            { q: 15, label: 'coffee room' },
            { q: 16, label: 'warehouse' },
            { q: 17, label: 'staff canteen' },
            { q: 18, label: 'meeting room' },
            { q: 19, label: 'human resources' },
            { q: 20, label: 'boardroom' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Art Project Discussion (Jess & Tom)',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO parts of the introductory stage to their art projects do Jess and Tom agree were useful?',
          options: [
            { key: 'A', label: 'the Bird Park visit' },
            { key: 'B', label: 'the workshop sessions' },
            { key: 'C', label: 'the Natural History Museum visit' },
            { key: 'D', label: 'the projects done in previous years' },
            { key: 'E', label: 'the handouts with research sources' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [23, 24],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'In which TWO ways do both Jess and Tom decide to change their proposals?',
          options: [
            { key: 'A', label: 'by giving a rationale for their action plans' },
            { key: 'B', label: 'by being less specific about the outcome' },
            { key: 'C', label: 'by adding a video diary presentation' },
            { key: 'D', label: 'by providing a timeline and a mind map' },
            { key: 'E', label: 'by making their notes more evaluative' },
          ],
        },
        {
          type: 'match',
          title: 'Pictures',
          boxTitle: 'Personal meanings',
          instruction: 'Which personal meaning do the students decide to give to each picture? Choose SIX answers from the box, A–H.',
          options: [
            { key: 'A', label: 'a childhood memory' },
            { key: 'B', label: 'hope for the future' },
            { key: 'C', label: 'fast movement' },
            { key: 'D', label: 'a potential threat' },
            { key: 'E', label: 'the power of colour' },
            { key: 'F', label: 'the continuity of life' },
            { key: 'G', label: 'protection of nature' },
            { key: 'H', label: 'a confused attitude to nature' },
          ],
          items: [
            { q: 25, label: 'Falcon (Landseer)' },
            { q: 26, label: 'Fish hawk (Audubon)' },
            { q: 27, label: 'Kingfisher (van Gogh)' },
            { q: 28, label: 'Portrait of William Wells' },
            { q: 29, label: 'Vairumati (Gauguin)' },
            { q: 30, label: 'Portrait of Giovanni de Medici' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Stoicism',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Stoicism',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              items: [['Stoicism is still relevant today because of its ', { q: 31 }, ' appeal.']],
            },
            {
              heading: 'Ancient Stoics',
              items: [
                ['Stoicism was founded over 2,000 years ago in Greece.'],
                ["The Stoics' ideas are surprisingly well known, despite not being intended for ", { q: 32 }, '.'],
              ],
            },
            {
              heading: 'Stoic principles',
              items: [
                ['Happiness could be achieved by leading a virtuous life.'],
                ['Controlling emotions was essential.'],
                ['Epictetus said that external events cannot be controlled but the ', { q: 33 }, ' people make in response can be controlled.'],
                ['A Stoic is someone who has a different view on experiences which others would consider as ', { q: 34 }, '.'],
              ],
            },
            {
              heading: 'The influence of Stoicism',
              items: [
                ['George Washington organised a ', { q: 35 }, ' about Cato to motivate his men.'],
                ['The French artist Delacroix was a Stoic.'],
                ["Adam Smith's ideas on ", { q: 36 }, ' were influenced by Stoicism.'],
                ['CBT treatment for ', { q: 37 }, ' is based on ideas from Stoicism; people learn to base their thinking on ', { q: 38 }, '.'],
                ['In business, people benefit from Stoicism by identifying obstacles as ', { q: 39 }, '.'],
              ],
            },
            {
              heading: 'Relevance of Stoicism',
              items: [
                ['It requires a lot of ', { q: 40 }, ' but Stoicism can help people to lead a good life.'],
                ['It teaches people that having a strong character is more important than anything else.'],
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
      title: 'Optional Subjects & Ripton Festival',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–6',
          boxTitle: 'Pupils',
          instruction: 'Look at the five comments, A–E. Write the correct letter, A–E.',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Krishnan' },
            { key: 'B', label: 'Lucy' },
            { key: 'C', label: 'Mark' },
            { key: 'D', label: 'Violeta' },
            { key: 'E', label: 'Walid' },
          ],
          items: [
            { q: 1, label: 'This pupil is interested in the subject despite the way it is taught.' },
            { q: 2, label: 'This pupil is hoping to have a career that makes use of the subject.' },
            { q: 3, label: 'This pupil finds the subject harder than they expected.' },
            { q: 4, label: 'This pupil finds the lessons very entertaining.' },
            { q: 5, label: 'This pupil appreciates the benefit of doing challenging work.' },
            { q: 6, label: 'This pupil has realised the connection between two things.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 7–14',
          instruction: 'Do the following statements agree with the information given in the Ripton Festival text?',
          questions: [
            { q: 7, text: 'The festival is held every year.' },
            { q: 8, text: "This year's festival focuses on the town's history." },
            { q: 9, text: 'Goods displayed in the craft fair are unlike ones found in shops.' },
            { q: 10, text: 'The barbecue will be cancelled if it rains.' },
            { q: 11, text: 'Adults can attend the barbecue at any time without charge.' },
            { q: 12, text: 'Amateur musicians will perform during the whole of the barbecue.' },
            { q: 13, text: 'Seating is available for watching the boat races.' },
            { q: 14, text: 'People attending the festival will be asked to donate some money.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Farm Safety & Retail Service',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'table',
          title: 'Risks and how to avoid them',
          instruction: 'Complete the table below. Choose ONE WORD ONLY from the text for each answer.',
          headers: ['Risk factor', 'Examples of farm activities', 'Risk reduction measures'],
          rows: [
            [
              ['Heavy loads'],
              ['Lifting sacks of ', { q: 15 }, '; carrying food for animals'],
              ['Divide into smaller containers; use a tractor'],
            ],
            [
              ['Awkward posture'],
              ['Lifting a restless ', { q: 16 }, '; moving something around a big ', { q: 17 }],
              ['Buy particular ', { q: 18 }, ' to help with support'],
            ],
            [
              ['A lot of ', { q: 19 }, ' while working'],
              ['Fixing a fallen ', { q: 20 }],
              ['Use a workbench instead'],
            ],
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 21–27 · Good customer service in retail',
          instruction: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          items: [
            { q: 21, segments: ['A ', { q: 21 }, ' approach to selling is fine as long as you do not irritate the customer.'] },
            { q: 22, segments: ['Recommend additional products and ', { q: 22 }, ' without being too forceful.'] },
            { q: 23, segments: ['Know how to compare similar products which have different ', { q: 23 }, '.'] },
            { q: 24, segments: ['Avoid ', { q: 24 }, " by always saying more than 'no'."] },
            { q: 25, segments: ['Keep an eye on the ', { q: 25 }, ' of goods on the shelves.'] },
            { q: 26, segments: ['If a customer has problems paying with their ', { q: 26 }, ', handle the problem with care.'] },
            { q: 27, segments: ['Any ', { q: 27 }, ' from a customer should not affect how you treat them.'] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Plastic Is No Longer Fantastic',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–34',
          boxTitle: 'List of Headings',
          instruction: 'Choose the correct heading for each paragraph, A–G, from the list below.',
          options: [
            { key: 'i', label: 'A time when opportunities were limited' },
            { key: 'ii', label: "The reasons why Ferrando's product is needed" },
            { key: 'iii', label: 'A no-risk solution' },
            { key: 'iv', label: 'Two inventions and some physical details' },
            { key: 'v', label: 'The contrasting views of different generations' },
            { key: 'vi', label: 'A disturbing experience' },
            { key: 'vii', label: 'The problems with replacing a consumer item' },
            { key: 'viii', label: 'Looking back at why water was bottled' },
          ],
          items: [
            { q: 28, label: 'Paragraph A' },
            { q: 29, label: 'Paragraph B' },
            { q: 30, label: 'Paragraph C' },
            { q: 31, label: 'Paragraph D' },
            { q: 32, label: 'Paragraph E' },
            { q: 33, label: 'Paragraph F' },
            { q: 34, label: 'Paragraph G' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 35–37',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 35,
              prompt: 'What does Ferrando say about his glass water bottle?',
              options: [
                { key: 'A', label: 'It matches his bicycle helmet.' },
                { key: 'B', label: 'It is cheaper than a plastic bottle.' },
                { key: 'C', label: 'He has designed it to suit all ages.' },
                { key: 'D', label: 'He wants people to be proud to show it.' },
              ],
            },
            {
              q: 36,
              prompt: "What does the writer find fascinating about Ferrando's story?",
              options: [
                { key: 'A', label: 'the youthfulness of his ideas' },
                { key: 'B', label: 'the old-fashioned nature of his products' },
                { key: 'C', label: 'the choice it is creating for consumers' },
                { key: 'D', label: "the change it is revealing in people's attitudes" },
              ],
            },
            {
              q: 37,
              prompt: "What does the writer suggest about Closca's bike helmet?",
              options: [
                { key: 'A', label: 'It has both functional and artistic value.' },
                { key: 'B', label: 'Its main appeal is to older people.' },
                { key: 'C', label: 'It has had extraordinary success worldwide.' },
                { key: 'D', label: 'It is a more exciting invention than the glass bottle.' },
              ],
            },
          ],
        },
        {
          type: 'notes',
          title: 'Funding a smart invention',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Thirty years ago, creators funded projects with bank money or from someone in the ', { q: 38 }, ". Today, investments may also come from 'corporate social responsibility' funds."],
                ['Ferrando used a well-known ', { q: 39 }, ' to advertise his product and request financial support.'],
                ['Donors were offered bottles in two colours, followed by a ', { q: 40 }, ' bottle once a higher target was reached.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 16 GT · Test 1',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'Mrs Barrett, an English-speaking woman who lives in your town, has advertised for someone to help her in her home for a few hours a day next summer.',
      instructionLead: 'Write a letter to Mrs Barrett. In your letter:',
      bullets: [
        'suggest how you could help her in her home',
        'say why you would like to do this work',
        'explain when you will and will not be available',
      ],
      salutation: 'Dear Mrs Barrett,',
      placeholder:
        'Dear Mrs Barrett,\n\nI am writing in response to your advertisement looking for help in your home next summer...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt: 'Plastic bags, plastic bottles and plastic packaging are bad for the environment.',
      questions: [
        'What damage does plastic do to the environment?',
        'What can be done by governments and individuals to solve this problem?',
      ],
      placeholder:
        'Single-use plastic packaging and bottles have become one of the most visible environmental challenges today...',
    },
  },
};
