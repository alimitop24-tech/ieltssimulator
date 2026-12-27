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


export const TEST3_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Administrative assistant in a company that produces ____', ['furniture'], 'furniture', 'Sally explains Home Solutions designs and makes furniture.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'go to ____ and take notes', ['meetings'], 'meetings', 'The assistant must attend meetings and take notes.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'management of ____', ['diary'], 'diary', 'Joe mentions managing the diary in his last job, which they also require.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'attention to ____', ['detail', 'details'], 'detail(s)', 'They look for someone careful who takes care with details.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'need a minimum of ____ of experience of teleconferencing', ['1', '1 year', 'one year'], '1 / one year', 'Sally confirms they only ask for at least one year of experience.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'stock management; managing ____', ['deliveries'], 'deliveries', 'The warehouse assistant manages stock and also deliveries.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'very organised and ____', ['tidy'], 'tidy', 'They require someone who is well organised and tidy.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'used to working in a ____', ['team'], 'team', 'Working closely as part of a team is essential for the role.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'able to cope with items that are ____', ['heavy'], 'heavy', 'Warehouse equipment includes heavy sinks, stoves and fridges.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Need experience of: ____ service', ['customer'], 'customer', 'The third experience requirement listed is customer service.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'When did the Street Play Scheme first take place?', ['b'], 'B', 'Alice explains the scheme has been up and running for three years now.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'How often is Beechwood Road closed to traffic now?', ['a'], 'A', 'At the moment Beechwood Road is closed once a week.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Who is responsible for closing the road?', ['c'], 'C', 'Volunteer local wardens block off the road at either end.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'Residents who want to use their cars', ['b'], 'B', 'Residents may drive in or out as long as they keep under 20 kilometres per hour.'),
  lq(15, 2, 'Part 2', 'Multiple Choice', 'Alice says that Street Play Schemes are most needed in', ['c'], 'C', 'Demand is greatest for children living on busy city roads with heavy traffic.'),
  lq(16, 2, 'Part 2', 'Multiple Choice', 'What has been the reaction of residents who are not parents?', ['b'], 'B', 'Non-parent residents are supportive and happy to see children out playing on the street.'),
  lq(17, 2, 'Part 2', 'Choose Two', 'Most important benefits for children (choice 1)', ['b', 'd'], 'B or D', 'Alice highlights developing independence (B) and getting to know adults in a community (D).', [17, 18]),
  lq(18, 2, 'Part 2', 'Choose Two', 'Most important benefits for children (choice 2)', ['b', 'd'], 'B or D', 'Alice highlights developing independence (B) and getting to know adults in a community (D).', [17, 18]),
  lq(19, 2, 'Part 2', 'Choose Two', 'Surprising results of King Street experiment (choice 1)', ['a', 'e'], 'A or E', 'Shop sales rose unexpectedly (A) and the street was surprisingly much quieter (E).', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'Surprising results of King Street experiment (choice 2)', ['a', 'e'], 'A or E', 'Shop sales rose unexpectedly (A) and the street was surprisingly much quieter (E).', [19, 20]),

  lq(21, 3, 'Part 3', 'Note Completion', 'what ____ the item is on', ['page'], 'page', 'Tom advises comparing which page of the newspaper the item appears on.'),
  lq(22, 3, 'Part 3', 'Note Completion', 'the ____ of the item, including the headline', ['size'], 'size', 'Tom notes checking the size, including column inches and headline.'),
  lq(23, 3, 'Part 3', 'Note Completion', 'any ____ accompanying the item', ['graphic', 'graphics'], 'graphic(s)', 'Hazel suggests analysing accompanying graphics or visuals.'),
  lq(24, 3, 'Part 3', 'Note Completion', "the ____ of the item, e.g. what's made prominent", ['structure'], 'structure', 'Tom mentions looking at how the story is put together — its structure.'),
  lq(25, 3, 'Part 3', 'Note Completion', "the writer's main ____", ['purpose'], 'purpose', 'Students need to identify the writer’s primary purpose.'),
  lq(26, 3, 'Part 3', 'Note Completion', 'the ____ the writer may make about the reader', ['assumption', 'assumptions'], 'assumption(s)', 'Hazel suggests checking assumptions made about readers’ knowledge and views.'),
  lq(27, 3, 'Part 3', 'Matching', 'national news item', ['a'], 'A', 'Hazel says she will definitely try to find a national news topic on politics.'),
  lq(28, 3, 'Part 3', 'Matching', 'editorial', ['c'], 'C', 'After Tom explains he struggled to find two matching editorials, Hazel decides not to look.'),
  lq(29, 3, 'Part 3', 'Matching', 'human interest', ['c'], 'C', 'Hazel says emotional human interest stories affect her too strongly, so she will avoid them.'),
  lq(30, 3, 'Part 3', 'Matching', 'arts', ['b'], 'B', 'Hazel says she will think about doing an arts topic such as film reviews or arts funding.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'water was used to wash off ____', ['mud'], 'mud', 'Prehistoric people rinsed mud off their hands near water sources.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'soap-like material found in ____ cylinders', ['clay'], 'clay', 'Archaeologists in ancient Babylon found inscriptions on cylinders made of clay.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'used a strigil – scraper made of ____', ['metal'], 'metal', 'Early Greeks scraped away oil and dirt with a metal instrument called a strigil.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'used soap to colour their ____', ['hair'], 'hair', 'Ancient Germans and Gauls used early soap to tint their hair red.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'water carried to Roman ____ by aqueducts', ['bath', 'baths'], 'bath(s)', 'Aqueducts supplied water to the famous Roman baths starting around 312 BC.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'decline in bathing contributed to occurrence of ____', ['disease', 'diseases'], 'disease(s)', 'Unsanitary conditions after Rome fell contributed to outbreaks of disease.'),
  lq(37, 4, 'Part 4', 'Note Completion', '____ began to be added to soap', ['perfume'], 'perfume', 'Medieval European soapmakers began adding perfume alongside plant ashes and oils.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Leblanc invented a way of making soda ash from ____', ['salt'], 'salt', 'In 1791, Nicholas Leblanc patented a method turning salt into soda ash.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Chevreul turned soapmaking into a ____', ['science'], 'science', 'Michel Eugène Chevreul’s fat and fatty-acid chemistry turned soapmaking into a science.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'from 1800s, there was no longer a ____ on soap', ['tax'], 'tax', 'Soap became affordable for ordinary people once the high tax was removed.'),
];


export const TEST3_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Employment Agency: Possible Jobs',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Employment Agency: Possible Jobs',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'First Job',
              items: [
                ['Administrative assistant in a company that produces ', { q: 1 }, ' (North London)'],
              ],
            },
            {
              heading: 'Responsibilities',
              items: [
                ['data entry'],
                ['go to ', { q: 2 }, ' and take notes'],
                ['general admin'],
                ['management of ', { q: 3 }],
              ],
            },
            {
              heading: 'Requirements',
              items: [
                ['good computer skills including spreadsheets'],
                ['good interpersonal skills'],
                ['attention to ', { q: 4 }],
              ],
            },
            {
              heading: 'Experience',
              items: [
                ['need a minimum of ', { q: 5 }, ' of experience of teleconferencing'],
              ],
            },
            {
              heading: 'Second Job · Warehouse assistant in South London',
              items: [
                ['Responsibilities: stock management'],
                ['Responsibilities: managing ', { q: 6 }],
                ['Requirements: ability to work with numbers; good computer skills'],
                ['Requirements: very organised and ', { q: 7 }],
                ['Requirements: good communication skills'],
                ['Requirements: used to working in a ', { q: 8 }],
                ['Requirements: able to cope with items that are ', { q: 9 }],
                ['Need experience of: driving in London; warehouse work; ', { q: 10 }, ' service'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Street Play Scheme',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 11–16',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'When did the Street Play Scheme first take place?',
              options: [
                { key: 'A', label: 'two years ago' },
                { key: 'B', label: 'three years ago' },
                { key: 'C', label: 'six years ago' },
              ],
            },
            {
              q: 12,
              prompt: 'How often is Beechwood Road closed to traffic now?',
              options: [
                { key: 'A', label: 'once a week' },
                { key: 'B', label: 'on Saturdays and Sundays' },
                { key: 'C', label: 'once a month' },
              ],
            },
            {
              q: 13,
              prompt: 'Who is responsible for closing the road?',
              options: [
                { key: 'A', label: 'a council official' },
                { key: 'B', label: 'the police' },
                { key: 'C', label: 'local wardens' },
              ],
            },
            {
              q: 14,
              prompt: 'Residents who want to use their cars',
              options: [
                { key: 'A', label: 'have to park in another street.' },
                { key: 'B', label: 'must drive very slowly.' },
                { key: 'C', label: 'need permission from a warden.' },
              ],
            },
            {
              q: 15,
              prompt: 'Alice says that Street Play Schemes are most needed in',
              options: [
                { key: 'A', label: 'wealthy areas.' },
                { key: 'B', label: 'quiet suburban areas.' },
                { key: 'C', label: 'areas with heavy traffic.' },
              ],
            },
            {
              q: 16,
              prompt: 'What has been the reaction of residents who are not parents?',
              options: [
                { key: 'A', label: 'Many of them were unhappy at first.' },
                { key: 'B', label: 'They like seeing children play in the street.' },
                { key: 'C', label: 'They are surprised by the lack of noise.' },
              ],
            },
          ],
        },
        {
          type: 'choose_two',
          qRange: [17, 18],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO benefits for children does Alice think are the most important?',
          options: [
            { key: 'A', label: 'increased physical activity' },
            { key: 'B', label: 'increased sense of independence' },
            { key: 'C', label: 'opportunity to learn new games' },
            { key: 'D', label: 'opportunity to be part of a community' },
            { key: 'E', label: 'opportunity to make new friends' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO results of the King Street experiment surprised Alice?',
          options: [
            { key: 'A', label: 'more shoppers' },
            { key: 'B', label: 'improved safety' },
            { key: 'C', label: 'less air pollution' },
            { key: 'D', label: 'more relaxed atmosphere' },
            { key: 'E', label: 'less noise pollution' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Newspaper Media Studies Assignment',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'notes',
          title: 'What Hazel should analyse about items in newspapers:',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              items: [
                ['what ', { q: 21 }, ' the item is on'],
                ['the ', { q: 22 }, ' of the item, including the headline'],
                ['any ', { q: 23 }, ' accompanying the item'],
                ['the ', { q: 24 }, " of the item, e.g. what's made prominent"],
                ["the writer's main ", { q: 25 }],
                ['the ', { q: 26 }, ' the writer may make about the reader'],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 27–30 · Types of articles',
          instruction: 'What does Hazel decide to do about each of the following types of articles? Write the correct letter, A, B or C.',
          options: [
            { key: 'A', label: 'She will definitely look for a suitable article.' },
            { key: 'B', label: 'She may look for a suitable article.' },
            { key: 'C', label: "She definitely won't look for an article." },
          ],
          items: [
            { q: 27, label: 'national news item' },
            { q: 28, label: 'editorial' },
            { q: 29, label: 'human interest' },
            { q: 30, label: 'arts' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Early History of Keeping Clean',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Early history of keeping clean',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Prehistoric times',
              items: [['water was used to wash off ', { q: 31 }]],
            },
            {
              heading: 'Ancient Babylon',
              items: [['soap-like material found in ', { q: 32 }, ' cylinders']],
            },
            {
              heading: 'Ancient Greece',
              items: [
                ['people cleaned themselves with sand and other substances'],
                ['used a strigil – scraper made of ', { q: 33 }],
                ['washed clothes in streams'],
              ],
            },
            {
              heading: 'Ancient Germany and Gaul',
              items: [['used soap to colour their ', { q: 34 }]],
            },
            {
              heading: 'Ancient Rome',
              items: [
                ['animal fat, ashes and clay mixed through action of rain, used for washing clothes'],
                ['from about 312 BC, water carried to Roman ', { q: 35 }, ' by aqueducts'],
              ],
            },
            {
              heading: 'Europe in Middle Ages',
              items: [
                ['decline in bathing contributed to occurrence of ', { q: 36 }],
                [{ q: 37 }, ' began to be added to soap'],
              ],
            },
            {
              heading: 'Europe from 17th century',
              items: [
                ['1600s: cleanliness and bathing started becoming usual'],
                ['1791: Leblanc invented a way of making soda ash from ', { q: 38 }],
                ['early 1800s: Chevreul turned soapmaking into a ', { q: 39 }],
                ['from 1800s, there was no longer a ', { q: 40 }, ' on soap'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 15 GT · Test 3',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'A friend of yours is thinking of applying for the same course that you did at university. He/She has asked for your advice about studying this subject.',
      instructionLead: 'Write a letter to your friend. In your letter:',
      bullets: [
        'give details of the course you took at the university',
        'explain why you recommend the university',
        'give some advice about how to apply',
      ],
      salutation: 'Dear ... ,',
      placeholder:
        'Dear Sam,\n\nIt was great to hear that you are considering applying for the same degree programme I completed...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'In the future, more people will choose to go on holiday in their own country and not travel abroad on holiday.',
      questions: ['Do you agree or disagree?'],
      placeholder:
        'While international flights have made foreign holidays accessible for millions, domestic tourism may well become more appealing in the decades ahead...',
    },
  },
};
