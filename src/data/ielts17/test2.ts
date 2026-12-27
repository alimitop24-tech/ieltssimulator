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


export const C17T2_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Help with ____ books (time to be arranged)', ['collecting'], 'collecting', 'The village librarian needs help collecting books and bringing them in.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Help needed to keep ____ of books up to date', ['records'], 'records', 'Volunteers help keep library records of books up to date.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Library is in the ____ Room in the village hall', ['west'], 'West', 'The village library operates from the West Room in the village hall.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Lunch club: help by providing ____', ['transport'], 'transport', 'Helpers drive elderly residents by providing transport to the lunch club.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Help with hobbies such as ____', ['art'], 'art', 'Volunteers also support residents with hobbies such as art.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Take Mrs Carroll to ____', ['hospital'], 'hospital', 'Mrs Carroll needs a lift to hospital next week.'),
  lq(7, 1, 'Part 1', 'Note Completion', "Work in the ____ at Mr Selsbury's house", ['garden'], 'garden', 'Mr Selsbury needs help working in his garden.'),
  lq(8, 1, 'Part 1', 'Table Completion', '19 Oct: ____ (Village hall — providing refreshments)', ['quiz'], 'quiz', 'On 19 October there is a village quiz at the hall needing refreshments.'),
  lq(9, 1, 'Part 1', 'Table Completion', '18 Nov: dance (Village hall — checking ____)', ['tickets'], 'tickets', 'For the 18 November dance, helpers are needed checking tickets at the door.'),
  lq(10, 1, 'Part 1', 'Table Completion', "31 Dec: New Year's Eve party (Mountfort Hotel — designing the ____)", ['poster'], 'poster', "Someone is needed to design the poster for the New Year's Eve party."),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Many past owners made changes to', ['b'], 'B', 'Several previous owners altered and extended the house itself over the centuries.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'Sir Edward Downes built Oniton Hall because he wanted', ['c'], 'C', 'Sir Edward created Oniton Hall as a welcoming retreat for artists and writers.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Visitors can learn about the work of servants in the past from', ['c'], 'C', 'Costumed actors and guides demonstrate what servants did in the historic kitchen and rooms.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'What is new for children at Oniton Hall?', ['b'], 'B', 'Alongside dressing-up clothes and the playground, ride-on mini tractors are a brand-new attraction.'),
  lq(15, 2, 'Part 2', 'Matching', 'dairy', ['d'], 'D', 'The old dairy has been converted into a cafe for eating and drinking.'),
  lq(16, 2, 'Part 2', 'Matching', 'large barn', ['c'], 'C', 'The large barn houses displays of vintage ploughs and old farming equipment.'),
  lq(17, 2, 'Part 2', 'Matching', 'small barn', ['g'], 'G', 'In the small barn visitors can help feed and look after young animals.'),
  lq(18, 2, 'Part 2', 'Matching', 'stables', ['a'], 'A', 'The converted stables now serve as the estate gift shop for shopping.'),
  lq(19, 2, 'Part 2', 'Matching', 'shed', ['e'], 'E', 'Tractor-trailer tours start their trip beside the main shed.'),
  lq(20, 2, 'Part 2', 'Matching', 'parkland', ['f'], 'F', 'Rare breeds of sheep and cattle graze in the surrounding parkland.'),

  lq(21, 3, 'Part 3', 'Choose Two', 'Things Ed and Gemma agree to include in their review (choice 1)', ['d', 'e'], 'D or E', 'They agree to include a personal reaction (D) and refer to particular scenes (E).', [21, 22]),
  lq(22, 3, 'Part 3', 'Choose Two', 'Things Ed and Gemma agree to include in their review (choice 2)', ['d', 'e'], 'D or E', 'They agree to include a personal reaction (D) and refer to particular scenes (E).', [21, 22]),
  lq(23, 3, 'Part 3', 'Matching', 'the set', ['d'], 'D', 'Both students agree the versatile minimalist set was a major strength.'),
  lq(24, 3, 'Part 3', 'Matching', 'the lighting', ['c'], 'C', 'They agree the changing lighting created exactly the right atmosphere.'),
  lq(25, 3, 'Part 3', 'Matching', 'the costume design', ['a'], 'A', 'Both had expected period Elizabethan costumes rather than modern dress.'),
  lq(26, 3, 'Part 3', 'Matching', 'the music', ['e'], 'E', 'Both were disappointed by the overly loud recorded music.'),
  lq(27, 3, 'Part 3', 'Matching', "the actors' delivery", ['f'], 'F', 'Both noticed occasional rushed lines, though they disagree on why it happened.'),
  lq(28, 3, 'Part 3', 'Multiple Choice', 'Romeo and Juliet is still relevant for young people today because', ['b'], 'B', 'They agree the family tensions and generational clashes still feel familiar today.'),
  lq(29, 3, 'Part 3', 'Multiple Choice', 'Ed and Gemma found watching Romeo and Juliet in another language', ['c'], 'C', 'Focusing on body language and tone actually made the performance deeply moving.'),
  lq(30, 3, 'Part 3', 'Multiple Choice', "Why do Shakespeare's plays have such international appeal?", ['c'], 'C', 'Directors worldwide can interpret the plays in many ways across cultures.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Icelandic has approximately ____ speakers', ['321,000', '321000'], '321,000', 'Icelandic is spoken by roughly 321,000 people.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Rich ____ has grown since the Middle Ages', ['vocabulary'], 'vocabulary', 'Icelandic maintains an extensive vocabulary rooted in medieval Norse.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Specialised words coined, e.g., for ____', ['podcast'], 'podcast', 'Even new technology terms like podcast receive original Icelandic words.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Young people frequently see English on ____', ['smartphones'], 'smartphones', 'Young Icelanders constantly encounter English on their smartphones and tablets.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Danger of youngsters becoming ____', ['bilingual'], 'bilingual', 'Some parents fear children may turn functionally bilingual or favour English.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'English noticed in the ____ at school', ['playground'], 'playground', 'Teachers now hear children speaking English together in the playground.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Devices struggle with every ____ of words', ['picture'], 'picture', 'Digital speech systems struggle to connect spoken words with the mental picture of all inflected forms.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Difficult to adapt automated systems for Icelandic ____', ['grammar'], 'grammar', 'Icelandic has complex grammar with four noun cases and many inflections.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Fear of losing national ____', ['identity'], 'identity', 'Many worry losing native speech threatens Iceland’s cultural identity.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Software may make digital tools ____ in Icelandic', ['fluent'], 'fluent', 'Voice-recognition databases aim to make digital assistants fluent in Icelandic.'),
];


export const C17T2_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Opportunities for Voluntary Work in Southoe Village',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Opportunities for voluntary work in Southoe village',
          instruction: 'Complete the notes and table below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Library',
              items: [
                ['Help with ', { q: 1 }, ' books (time to be arranged)'],
                ['Help needed to keep ', { q: 2 }, ' of books up to date'],
                ['Library is in the ', { q: 3 }, ' Room in the village hall'],
              ],
            },
            {
              heading: 'Lunch club',
              items: [
                ['Help by providing ', { q: 4 }],
                ['Help with hobbies such as ', { q: 5 }],
              ],
            },
            {
              heading: 'Help for individuals needed next week',
              items: [
                ['Taking Mrs Carroll to ', { q: 6 }],
                ['Work in the ', { q: 7 }, " at Mr Selsbury's house"],
              ],
            },
          ],
        },
        {
          type: 'table',
          title: 'Village social events',
          instruction: 'Write ONE WORD ONLY for each answer.',
          headers: ['Date', 'Event', 'Location', 'Help needed'],
          rows: [
            [['19 Oct'], [{ q: 8 }], ['Village hall'], ['providing refreshments']],
            [['18 Nov'], ['dance'], ['Village hall'], ['checking ', { q: 9 }]],
            [['31 Dec'], ["New Year's Eve party"], ['Mountfort Hotel'], ['designing the ', { q: 10 }]],
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Oniton Hall & Farm Attractions',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 11–14 · Oniton Hall',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'Many past owners made changes to',
              options: [
                { key: 'A', label: 'the gardens.' },
                { key: 'B', label: 'the house.' },
                { key: 'C', label: 'the farm.' },
              ],
            },
            {
              q: 12,
              prompt: 'Sir Edward Downes built Oniton Hall because he wanted',
              options: [
                { key: 'A', label: 'a place for discussing politics.' },
                { key: 'B', label: 'a place to display his wealth.' },
                { key: 'C', label: 'a place for artists and writers.' },
              ],
            },
            {
              q: 13,
              prompt: 'Visitors can learn about the work of servants in the past from',
              options: [
                { key: 'A', label: 'audio guides.' },
                { key: 'B', label: 'photographs.' },
                { key: 'C', label: 'people in costume.' },
              ],
            },
            {
              q: 14,
              prompt: 'What is new for children at Oniton Hall?',
              options: [
                { key: 'A', label: 'clothes for dressing up' },
                { key: 'B', label: 'mini tractors' },
                { key: 'C', label: 'the adventure playground' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 15–20 · Locations on the farm',
          boxTitle: 'Activities',
          instruction: 'Which activity is offered at each of the following locations on the farm? Choose SIX answers from the box, A–H.',
          options: [
            { key: 'A', label: 'shopping' },
            { key: 'B', label: 'watching cows being milked' },
            { key: 'C', label: 'seeing old farming equipment' },
            { key: 'D', label: 'eating and drinking' },
            { key: 'E', label: 'starting a trip' },
            { key: 'F', label: 'seeing rare breeds of animals' },
            { key: 'G', label: 'helping to look after animals' },
            { key: 'H', label: 'using farming tools' },
          ],
          items: [
            { q: 15, label: 'dairy' },
            { q: 16, label: 'large barn' },
            { q: 17, label: 'small barn' },
            { q: 18, label: 'stables' },
            { q: 19, label: 'shed' },
            { q: 20, label: 'parkland' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Romeo and Juliet Review (Ed & Gemma)',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'choose_two',
          qRange: [21, 22],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO things do the students agree they need to include in their reviews of Romeo and Juliet?',
          options: [
            { key: 'A', label: 'analysis of the text' },
            { key: 'B', label: 'a summary of the plot' },
            { key: 'C', label: 'a description of the theatre' },
            { key: 'D', label: 'a personal reaction' },
            { key: 'E', label: 'a reference to particular scenes' },
          ],
        },
        {
          type: 'match',
          title: 'Questions 23–27 · Aspects of the production',
          boxTitle: 'Opinions',
          instruction: 'Which opinion do the speakers give about each of the following aspects of The Emporium’s production of Romeo and Juliet? Choose FIVE answers, A–G.',
          options: [
            { key: 'A', label: 'They both expected this to be more traditional.' },
            { key: 'B', label: 'They both thought this was original.' },
            { key: 'C', label: 'They agree this created the right atmosphere.' },
            { key: 'D', label: 'They agree this was a major strength.' },
            { key: 'E', label: 'They were both disappointed by this.' },
            { key: 'F', label: 'They disagree about why this was an issue.' },
            { key: 'G', label: 'They disagree about how this could be improved.' },
          ],
          items: [
            { q: 23, label: 'the set' },
            { q: 24, label: 'the lighting' },
            { q: 25, label: 'the costume design' },
            { q: 26, label: 'the music' },
            { q: 27, label: "the actors' delivery" },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 28–30',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 28,
              prompt: 'The students think the story of Romeo and Juliet is still relevant for young people today because',
              options: [
                { key: 'A', label: 'it illustrates how easily conflict can start.' },
                { key: 'B', label: 'it deals with problems that families experience.' },
                { key: 'C', label: 'it teaches them about relationships.' },
              ],
            },
            {
              q: 29,
              prompt: 'The students found watching Romeo and Juliet in another language',
              options: [
                { key: 'A', label: 'frustrating.' },
                { key: 'B', label: 'demanding.' },
                { key: 'C', label: 'moving.' },
              ],
            },
            {
              q: 30,
              prompt: "Why do the students think Shakespeare's plays have such international appeal?",
              options: [
                { key: 'A', label: 'The stories are exciting when performed on stage.' },
                { key: 'B', label: 'There are recognisable characters in them.' },
                { key: 'C', label: 'They can be interpreted in many ways.' },
              ],
            },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'The Impact of Digital Technology on the Icelandic Language',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'The impact of digital technology on the Icelandic language',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'The Icelandic language',
              items: [
                ['has approximately ', { q: 31 }, ' speakers'],
                ['has a ', { q: 32 }, ' that is still growing'],
                ['has not changed a lot over the last thousand years'],
                ['has its own words for computer-based concepts, such as web browser and ', { q: 33 }],
              ],
            },
            {
              heading: 'Young speakers',
              items: [
                ['are big users of digital technology, such as ', { q: 34 }],
                ['are becoming ', { q: 35 }, ' very quickly'],
                ['are having discussions using only English while they are in the ', { q: 36 }, ' at school'],
                ['are better able to identify the content of a ', { q: 37 }, ' in English than in Icelandic'],
              ],
            },
            {
              heading: 'Technology and internet companies',
              items: [
                ['write very little in Icelandic because of the small number of speakers and because of how complicated its ', { q: 38 }, ' is'],
              ],
            },
            {
              heading: 'The Icelandic government',
              items: [
                ['has set up a fund to support the production of more digital content in the language'],
                ['believes that Icelandic has a secure future'],
                ['is worried that young Icelanders may lose their ', { q: 39 }, ' as Icelanders'],
                ['is worried about the consequences of children not being ', { q: 40 }, ' in either Icelandic or English'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 17 GT · Test 2',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You want to organise a surprise birthday party for your English-speaking friend, Chris, and would like to invite his parents.',
      instructionLead: "Write a letter to Chris's parents. In your letter:",
      bullets: [
        'explain what kind of party you want to organise',
        'suggest how his parents could help with the preparations',
        'say why you think Chris would enjoy this party.',
      ],
      salutation: 'Dear Mr and Mrs Collins,',
      placeholder:
        'Dear Mr and Mrs Collins,\n\nWith Chris’s birthday coming up next month, I am planning to organise a surprise dinner party for him...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'Nowadays many people pay a personal fitness trainer to help them get fit rather than joining a sports team or attending group exercise classes.',
      questions: [
        'What are the reasons for this?',
        'Is this a positive or a negative development?',
      ],
      placeholder:
        'Hiring a one-to-one fitness coach has become increasingly popular among busy adults who once exercised in clubs or group classes...',
    },
  },
};
