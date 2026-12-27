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
