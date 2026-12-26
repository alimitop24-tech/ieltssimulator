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

export const C17T2_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching', 'This agency requires prospective tenants to provide letters of recommendation.', ['b'], 'B', 'Danesdale Agency checks applications accompanied by written references.'),
  rq(2, 1, 'Section 1', 'Matching', 'This agency provides information on properties held by its competitors.', ['e'], 'E', 'Leftfield Letting shares price comparisons alongside competing local agencies.'),
  rq(3, 1, 'Section 1', 'Matching', 'This agency began business in its present location.', ['a'], 'A', 'Aynho Properties still operates from its original office in Shipton Street.'),
  rq(4, 1, 'Section 1', 'Matching', 'Employees in this agency have specific roles.', ['d'], 'D', 'Kasama Letting splits enquiries and administration cleanly between named officers.'),
  rq(5, 1, 'Section 1', 'Matching', 'This agency carefully chooses the property owners that it works with.', ['c'], 'C', 'Jakesford Properties vets every landlord on its register to protect tenants.'),

  rq(6, 1, 'Section 1', 'True / False / Not Given', 'It is illegal to cycle after sunset without bike lights.', ['true'], 'TRUE', 'Law requires lit front and rear cycle lights between sunset and sunrise.'),
  rq(7, 1, 'Section 1', 'True / False / Not Given', 'Front and rear lights can be attached to the rider.', ['false'], 'FALSE', 'Lights must be fixed to the bicycle itself; rider-worn lights do not replace them.'),
  rq(8, 1, 'Section 1', 'True / False / Not Given', 'A head torch worn when cycling must have a white light.', ['not given'], 'NOT GIVEN', 'Head torches are permitted as extras, with no colour rule stated for them.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'There are some legal restrictions on flashing lights.', ['true'], 'TRUE', 'Flashing cycle lights must flash between 60 and 240 times per minute.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Reflectors are most commonly available in packs of four.', ['not given'], 'NOT GIVEN', 'The text specifies four pedal reflectors must be fitted, not how shops pack them.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Reflective heel strips are allowed instead of pedal reflectors.', ['false'], 'FALSE', 'Reflective heel strips or ankle bands are not legally accepted substitutes.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'The law concerning the design of pedals is unsatisfactory.', ['true'], 'TRUE', 'With clipless pedals too narrow for reflectors, the legislation is overdue for reform.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Cycling during the daytime is safer than cycling at night.', ['not given'], 'NOT GIVEN', 'No statistics comparing daytime and nighttime accident safety are given.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'It is against the law to cycle in daytime fog without lights.', ['false'], 'FALSE', 'Bikes are not legally required to use lights during poor daytime visibility such as fog.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Ensure there is enough room for users to alter their ____', ['position'], 'position', 'Desks should let employees adjust posture and alter their position.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Use ____ to reduce equipment noise', ['partitions'], 'partitions', 'Noise can be reduced with soundproofing or installing partitions.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Fit adjustable blinds or curtains to nearby ____', ['windows'], 'windows', 'Windows near screens should have blinds or curtains to cut glare.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Check how much ____ comes from computer equipment', ['heat'], 'heat', 'Employers must monitor excess heat produced by computer equipment.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'Involve employees in the ____ of their work', ['planning'], 'planning', 'Give staff a say in how tasks are structured and the planning behind work.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Give staff a ____ about when to take rest breaks', ['choice'], 'choice', 'Allow workers to exercise choice over break timing.'),

  rq(21, 2, 'Section 2', 'Sentence Completion', 'Keep an up-to-date ____ of regular ladder inspections.', ['record'], 'record', 'Companies must maintain a current visual inspection record.'),
  rq(22, 2, 'Section 2', 'Sentence Completion', 'Make sure the ladder has the correct ____ for the job.', ['length'], 'length', 'Choose a ladder of proper length so workers never overreach.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'During daily checks, examine the ladder carefully for loose ____.', ['steps'], 'steps', 'Daily pre-use inspections check for cracked joints and loose steps.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', 'Set up the ladder on firm ground so the ____ grip properly.', ['feet'], 'feet', 'Firm, dirt-free ground helps the ladder feet grip reliably.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'Protect the ladder base from vehicles using traffic ____.', ['cones'], 'cones', 'Place red-and-white traffic cones around the base near vehicle routes.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', "Keep passers-by clear by putting up a 'danger' ____.", ['sign'], 'sign', "Place a 'danger' sign near the base of the ladder."),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'Never try to level the ladder feet with movable ____.', ['blocks'], 'blocks', 'Do not wedge ladder feet using loose or movable blocks.'),

  rq(28, 3, 'Section 3', 'Matching Information', 'a suggestion that Fosbury should change his way of jumping', ['c'], 'C', 'His high school coach urged him to switch from scissors to the standard belly roll.'),
  rq(29, 3, 'Section 3', 'Matching Information', 'an opportunity offered to Fosbury that made him feel honoured', ['g'], 'G', 'Fosbury felt honoured to be given naming rights for his new jumping style.'),
  rq(30, 3, 'Section 3', 'Matching Information', 'a reference to the fact that Fosbury was a very influential high jumper', ['a'], 'A', 'Fosbury shattered convention in 1968 with an Olympic-record jump of 2.24 m.'),
  rq(31, 3, 'Section 3', 'Matching Information', 'conflicting explanations given by Fosbury for the way the idea for his jumping style began', ['b'], 'B', 'Fosbury teased reporters with contradictory stories before explaining its gradual evolution.'),
  rq(32, 3, 'Section 3', 'Matching Information', 'a time when Fosbury was dissatisfied with his athletic performance', ['c'], 'C', 'Disappointed by his poor belly-roll marks, he returned to adapting the scissors jump.'),
  rq(33, 3, 'Section 3', 'Multiple Choice', 'According to Section B, Fosbury’s technique was developed', ['d'], 'D', 'He admitted it evolved slowly without any deliberate master plan.'),
  rq(34, 3, 'Section 3', 'Multiple Choice', "In Section C, why did Fosbury start to adapt the 'scissors' technique?", ['a'], 'A', 'Lifting his hips and leaning back helped him clear higher bars immediately.'),
  rq(35, 3, 'Section 3', 'Multiple Choice', 'In Section D, Richard Hoffer suggests Fosbury’s process was', ['b'], 'B', 'Through instinctive biomechanics, Fosbury kept useful adjustments and shed wasted motion.'),
  rq(36, 3, 'Section 3', 'Multiple Choice', 'Section E shows that the backward style was', ['d'], 'D', 'Canadian jumper Debbie Brill and high schooler Bruce Quande discovered it independently.'),
  rq(37, 3, 'Section 3', 'Summary Completion', "Fosbury's first name for the jump was a '____'", ['back layout', 'back lay-out'], 'back layout / back lay-out', "He originally called the technique a 'back layout'."),
  rq(38, 3, 'Section 3', 'Summary Completion', 'The ____ interviewing him was unimpressed with that name', ['journalist'], 'journalist', 'The interviewing journalist seemed unimpressed with "back layout".'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Fosbury remembered fishing by a ____ near the Pacific', ['river'], 'river', "He thought of fishing along his hometown river when explaining 'flop'."),
  rq(40, 3, 'Section 3', 'Summary Completion', "A 'flop' looked like a landed ____ flapping on the bank", ['fish'], 'fish', "Fosbury said 'flop' vividly captured a landed fish flapping on the riverbank."),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Rental Agencies & Cycle Lights',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–5 · Want to rent a property?',
          boxTitle: 'Letting Agencies',
          instruction: 'Look at the five descriptions of estate agencies, A–E. Which agency does each statement refer to?',
          options: [
            { key: 'A', label: 'Aynho Properties' },
            { key: 'B', label: 'Danesdale Agency' },
            { key: 'C', label: 'Jakesford Properties' },
            { key: 'D', label: 'Kasama Letting' },
            { key: 'E', label: 'Leftfield Letting' },
          ],
          items: [
            { q: 1, label: 'This agency requires prospective tenants to provide letters of recommendation.' },
            { q: 2, label: 'This agency provides information on properties held by its competitors.' },
            { q: 3, label: 'This agency began business in its present location.' },
            { q: 4, label: 'Employees in this agency have specific roles.' },
            { q: 5, label: 'This agency carefully chooses the property owners that it works with.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 6–14 · Cycle lights',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 6, text: 'It is illegal to cycle after sunset without bike lights.' },
            { q: 7, text: 'Front and rear lights can be attached to the rider.' },
            { q: 8, text: 'A head torch worn when cycling must have a white light.' },
            { q: 9, text: 'There are some legal restrictions on flashing lights.' },
            { q: 10, text: 'Reflectors are most commonly available in packs of four.' },
            { q: 11, text: 'Reflective heel strips are allowed instead of pedal reflectors.' },
            { q: 12, text: 'The law concerning the design of pedals is unsatisfactory.' },
            { q: 13, text: 'Cycling during the daytime is safer than cycling at night.' },
            { q: 14, text: 'It is against the law to cycle in daytime fog without lights.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Computer Workstations & Portable Ladders',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'notes',
          title: 'Maintaining a safe environment for employees working on computers',
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              heading: 'Workstation furniture',
              items: [
                ['Make sure there is enough room on the desk for employees to arrange equipment and alter their ', { q: 15 }, '.'],
              ],
            },
            {
              heading: 'The working environment',
              items: [
                ['Reduce noise from equipment by moving machines or using ', { q: 16 }, '.'],
                ['Fit adjustable blinds or curtains to nearby ', { q: 17 }, ' to prevent glare.'],
                ['Check how much ', { q: 18 }, ' comes from computer equipment and ensure good ventilation.'],
              ],
            },
            {
              heading: 'Task design and rest breaks',
              items: [
                ['Give employees meaningful involvement in the ', { q: 19 }, ' of their work.'],
                ['Encourage short frequent breaks and allow workers a ', { q: 20 }, ' about when to take them.'],
              ],
            },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 21–27 · Safe ladder use',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 21, segments: ['Employers must keep an up-to-date ', { q: 21 }, ' of regular ladder inspections.'] },
            { q: 22, segments: ['Before assigning a ladder, check it has the proper ', { q: 22 }, ' for the job.'] },
            { q: 23, segments: ['During daily pre-use checks, inspect carefully for loose ', { q: 23 }, ' or cracked joints.'] },
            { q: 24, segments: ['Position the ladder on firm, level ground so the ', { q: 24 }, ' grip reliably.'] },
            { q: 25, segments: ['Protect the ladder base from vehicles using traffic ', { q: 25 }, '.'] },
            { q: 26, segments: ["Keep passers-by clear by placing a 'danger' ", { q: 26 }, ' near the base.'] },
            { q: 27, segments: ['Never wedge or support ladder feet with movable ', { q: 27 }, '.'] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'The Story of the Fosbury Flop',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'match',
          title: 'Questions 28–32',
          boxTitle: 'Sections A–G',
          instruction: 'The text has seven sections, A–G. Which section contains the following information?',
          note: 'NB You may use any letter more than once.',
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
            { q: 28, label: 'a suggestion that Fosbury should change his way of jumping' },
            { q: 29, label: 'an opportunity offered to Fosbury that made him feel honoured' },
            { q: 30, label: 'a reference to the fact that Fosbury was a very influential high jumper' },
            { q: 31, label: 'conflicting explanations given by Fosbury for the way the idea for his jumping style began' },
            { q: 32, label: 'a time when Fosbury was dissatisfied with his athletic performance' },
          ],
        },
        {
          type: 'mcq',
          title: 'Questions 33–36',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 33,
              prompt: 'In Section B, Fosbury admitted that his technique was developed',
              options: [
                { key: 'A', label: 'to win an argument with journalists.' },
                { key: 'B', label: 'following an unexpected accident in training.' },
                { key: 'C', label: 'from diagrams inspired by his engineering studies.' },
                { key: 'D', label: 'gradually over time without any overall plan.' },
              ],
            },
            {
              q: 34,
              prompt: "Why did Fosbury start to adapt the 'scissors' technique in Section C?",
              options: [
                { key: 'A', label: 'He wanted to clear higher bars after poor results with the belly roll.' },
                { key: 'B', label: 'His high school coach insisted he invent a new style.' },
                { key: 'C', label: 'He had injured his shoulder using the standard jump.' },
                { key: 'D', label: 'He wanted to copy athletes at other high schools.' },
              ],
            },
            {
              q: 35,
              prompt: 'According to Richard Hoffer in Section D, Fosbury’s development process',
              options: [
                { key: 'A', label: 'depended mainly on studying slow-motion film.' },
                { key: 'B', label: 'was more controlled and instinctive than it appeared.' },
                { key: 'C', label: 'worked only because he was shorter than most rivals.' },
                { key: 'D', label: 'required years of coaching theory beforehand.' },
              ],
            },
            {
              q: 36,
              prompt: 'What does Section E suggest about the backward jumping technique?',
              options: [
                { key: 'A', label: 'Only athletes coached by Fosbury could master it.' },
                { key: 'B', label: 'Bruce Quande copied it after watching Fosbury compete.' },
                { key: 'C', label: 'Debbie Brill adapted it from traditional gymnastics.' },
                { key: 'D', label: 'It was independently discovered by other athletes.' },
              ],
            },
          ],
        },
        {
          type: 'notes',
          title: 'How the Fosbury Flop got its name',
          instruction: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          sections: [
            {
              items: [
                ["Dick Fosbury felt honoured to name his jump. At first he described the style technically as a '", { q: 37 }, "', though the ", { q: 38 }, ' interviewing him did not seem impressed by that term.'],
                ["Fosbury instead recalled a local newspaper caption and explained how fishing by his hometown's ", { q: 39 }, " made 'flop' vivid—like a landed ", { q: 40 }, ' flapping on the riverbank.'],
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
