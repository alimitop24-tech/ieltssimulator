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

export const TEST3_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'True / False / Not Given', 'Participants are required to create a new item of clothing for the competition.', ['false'], 'FALSE', 'Entrants submit coursework they are already working on rather than producing new pieces.'),
  rq(2, 1, 'Section 1', 'True / False / Not Given', 'Participants must send information about the thoughts that led to the item.', ['true'], 'TRUE', 'Entries must include three A3 copies showing initial ideas about the clothing.'),
  rq(3, 1, 'Section 1', 'True / False / Not Given', 'The shortlist will consist of a fixed number of finalists.', ['not given'], 'NOT GIVEN', 'The text mentions selecting a shortlist of finalists but states no fixed quota.'),
  rq(4, 1, 'Section 1', 'True / False / Not Given', 'Finalists can choose how to present their work to the judges on their stand.', ['true'], 'TRUE', 'Finalists are invited to add as much creativity to their stand as possible.'),
  rq(5, 1, 'Section 1', 'True / False / Not Given', 'It is strongly recommended that finalists support their entry with additional photographs.', ['false'], 'FALSE', 'The text cautions that extra slideshows or images may not improve chances of success.'),
  rq(6, 1, 'Section 1', 'True / False / Not Given', 'Questions that the students ask the judges may count towards the final decisions.', ['not given'], 'NOT GIVEN', 'Entrants are welcome to ask questions, but there is no mention of this affecting scoring.'),
  rq(7, 1, 'Section 1', 'True / False / Not Given', 'Extra prizes may be awarded depending on the standard of the entries submitted.', ['true'], 'TRUE', 'Judges can award special prizes if the work merits them.'),

  rq(8, 1, 'Section 1', 'Matching', 'This keyboard may not suit users who prefer the keys to be almost silent.', ['b'], 'B', 'Review B warns the Cherry MX 3.0 is rather loud while typing.'),
  rq(9, 1, 'Section 1', 'Matching', 'This keyboard is easily portable because it can be made to fit into a small space.', ['e'], 'E', 'Review E notes the Microsoft Bluetooth keyboard folds in half to fit in a pocket or bag.'),
  rq(10, 1, 'Section 1', 'Matching', 'This keyboard includes a special place to put small devices.', ['c'], 'C', 'Review C describes an integrated stand for smartphones and tablets.'),
  rq(11, 1, 'Section 1', 'Matching', 'This keyboard is designed to prevent injury to those who spend a lot of time on the computer.', ['d'], 'D', 'Review D highlights ergonomic wrist support and posture for lengthy typing periods.'),
  rq(12, 1, 'Section 1', 'Matching', 'This keyboard offers good value for money.', ['a'], 'A', 'Review A describes Logitech K120 as a tempting choice for the price.'),
  rq(13, 1, 'Section 1', 'Matching', 'This keyboard is primarily aimed at people who use their computer for entertainment.', ['f'], 'F', 'Review F explains Corsair Strafe RGB is designed specifically for gamers.'),
  rq(14, 1, 'Section 1', 'Matching', "It shouldn't take long for users to get used to the shape of the keys on this keyboard.", ['c'], 'C', 'Review C says the circular keys on the Logitech K780 are easy to familiarise yourself with.'),

  rq(15, 2, 'Section 2', 'Sentence Completion', 'In a small business it is easy to become ____ with colleagues and other departments.', ['familiar'], 'familiar', "The text notes it won't be long before you are familiar with staff and departments."),
  rq(16, 2, 'Section 2', 'Sentence Completion', 'You may find you have ____ you were not aware of.', ['abilities'], 'abilities', 'Working across departments helps reveal hidden abilities.'),
  rq(17, 2, 'Section 2', 'Sentence Completion', 'Finding that your work is ____ will make you enjoy doing it.', ['stimulating'], 'stimulating', 'Variety in tasks helps make work stimulating and motivating.'),
  rq(18, 2, 'Section 2', 'Sentence Completion', 'Other people are likely to realise that you have ____.', ['potential'], 'potential', 'Smaller teams make it easier for senior staff to notice your potential.'),
  rq(19, 2, 'Section 2', 'Sentence Completion', 'Opportunities for ____ will come sooner than in a larger business.', ['promotion'], 'promotion', 'Noticeable initiative typically means promotion arrives faster.'),
  rq(20, 2, 'Section 2', 'Sentence Completion', 'You can benefit from a small company being more ____ than a large one.', ['flexible'], 'flexible', 'Small businesses are usually more flexible and adaptable to economic changes.'),

  rq(21, 2, 'Section 2', 'Matching Information', 'the emotions that new employees are likely to experience at first', ['c'], 'C', 'Paragraph C notes newcomers often feel uncertain and confused.'),
  rq(22, 2, 'Section 2', 'Matching Information', 'a warning to be patient at first', ['f'], 'F', 'Paragraph F advises not trying to do the job too soon and taking early weeks to learn.'),
  rq(23, 2, 'Section 2', 'Matching Information', 'how colleagues might react to certain behaviour', ['c'], 'C', 'Paragraph C warns that praising your old employer can seriously annoy new colleagues.'),
  rq(24, 2, 'Section 2', 'Matching Information', 'travelling to your new workplace before you start working there', ['a'], 'A', 'Paragraph A suggests making a practice run along an unfamiliar commute before day one.'),
  rq(25, 2, 'Section 2', 'Matching Information', 'an example of observing an activity carried out within an organisation', ['e'], 'E', 'Paragraph E describes staff visiting a TV studio to watch programmes being made.'),
  rq(26, 2, 'Section 2', 'Matching Information', 'some things that the organisation should arrange for when you begin', ['b'], 'B', 'Paragraph B lists induction items like a security pass, visits and key meetings.'),
  rq(27, 2, 'Section 2', 'Matching Information', 'a division of jobs within an organisation into two categories', ['d'], 'D', 'Paragraph D distinguishes core product/service staff from those in support roles.'),

  rq(28, 3, 'Section 3', 'Multiple Choice', 'The writer discusses marathon runners and barnacle geese to introduce the idea that', ['d'], 'D', 'Geese achieve huge migrations without formal training, challenging the assumption exercise is always needed.'),
  rq(29, 3, 'Section 3', 'Multiple Choice', 'The writer says that human muscles', ['a'], 'A', 'Muscles consume 10–15 kcal per kg per day even while resting — ~20% of our resting energy budget.'),
  rq(30, 3, 'Section 3', 'Multiple Choice', 'The writer says that in order to survive, early humans developed the ability to', ['b'], 'B', 'Lieberman explains early humans adapted to run slower but over long distances to outlast prey.'),
  rq(31, 3, 'Section 3', 'Summary Completion', 'becoming more powerful and ____', ['efficient'], 'efficient', 'Biologically, fitness means body adaptations making it stronger and more efficient.'),
  rq(32, 3, 'Section 3', 'Summary Completion', 'colder weather or a lack of ____', ['food'], 'food', 'Falling temperatures or insufficient food appear to trigger seasonal adaptation in bears.'),
  rq(33, 3, 'Section 3', 'Summary Completion', 'which during ____ causes certain compounds', ['hibernation'], 'hibernation', 'These molecular changes act during the months of hibernation.'),
  rq(34, 3, 'Section 3', 'Summary Completion', 'to be released into their ____', ['blood'], 'blood', 'Muscle-protecting compounds travel to the bears’ muscles in their blood.'),
  rq(35, 3, 'Section 3', 'Summary Completion', 'due to a variation in ____', ['temperature'], 'temperature', 'Halsey suggests barnacle geese respond to an environmental cue such as temperature.'),
  rq(36, 3, 'Section 3', 'Matching', 'One belief about how animals stay fit is possibly untrue.', ['a'], 'A', 'Lewis Halsey questions the assumption that wild animals stay fit purely through active exercise.'),
  rq(37, 3, 'Section 3', 'Matching', 'It may not be possible to train all animals to improve their speed.', ['d'], 'D', 'Ross Tucker says we do not know whether training would improve performance in all animals.'),
  rq(38, 3, 'Section 3', 'Matching', 'One type of bird has demonstrated fitness when exposed to a stimulus in experimental conditions.', ['b'], 'B', 'Chris Guglielmo exposed songbirds to altered daylight schedules and tested them in a wind tunnel.'),
  rq(39, 3, 'Section 3', 'Matching', 'Human energy use developed in a different way from that of animals.', ['c'], 'C', 'Daniel Lieberman explains human physiology evolved to let muscle mass fluctuate with food availability.'),
  rq(40, 3, 'Section 3', 'Matching', 'One type of bird may develop more strength when the weather becomes warmer or cooler.', ['a'], 'A', 'Halsey proposes barnacle geese build muscle ahead of migration in response to temperature cues.'),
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
  readingSections: [
    {
      part: 1,
      label: 'Section 1',
      title: 'Fashion Competition & Keyboards',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'tfng',
          title: 'Questions 1–7 · Young Fashion Designer UK competition',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 1, text: 'Participants are required to create a new item of clothing for the Young Fashion Designer UK competition.' },
            { q: 2, text: 'Participants must send information about the thoughts that led to the item they are entering for the competition.' },
            { q: 3, text: 'The shortlist will consist of a fixed number of finalists.' },
            { q: 4, text: 'Finalists can choose how to present their work to the judges on their stand.' },
            { q: 5, text: 'It is strongly recommended that finalists support their entry with additional photographs.' },
            { q: 6, text: 'Questions that the students ask the judges may count towards the final decisions.' },
            { q: 7, text: 'Extra prizes may be awarded depending on the standard of the entries submitted.' },
          ],
        },
        {
          type: 'match',
          title: 'Questions 8–14 · Which keyboard should you buy?',
          instruction: 'Look at the six reviews of computer keyboards, A–F. For which keyboard are the following statements true?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'A' },
            { key: 'B', label: 'B' },
            { key: 'C', label: 'C' },
            { key: 'D', label: 'D' },
            { key: 'E', label: 'E' },
            { key: 'F', label: 'F' },
          ],
          items: [
            { q: 8, label: 'This keyboard may not suit users who prefer the keys to be almost silent.' },
            { q: 9, label: 'This keyboard is easily portable because it can be made to fit into a small space.' },
            { q: 10, label: 'This keyboard includes a special place to put small devices.' },
            { q: 11, label: 'This keyboard is designed to prevent injury to those who spend a lot of time on the computer.' },
            { q: 12, label: 'This keyboard offers good value for money.' },
            { q: 13, label: 'This keyboard is primarily aimed at people who use their computer for entertainment.' },
            { q: 14, label: "It shouldn't take long for users to get used to the shape of the keys on this keyboard." },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Small Companies & Starting a New Job',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'sentences',
          title: 'Questions 15–20 · Working for a small company may be better than you think',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 15, segments: ['In a small business it is easy to become ', { q: 15 }, ' with colleagues and other departments.'] },
            { q: 16, segments: ['You may find you have ', { q: 16 }, ' you were not aware of.'] },
            { q: 17, segments: ['Finding that your work is ', { q: 17 }, ' will make you enjoy doing it.'] },
            { q: 18, segments: ['Other people are likely to realise that you have ', { q: 18 }, '.'] },
            { q: 19, segments: ['Opportunities for ', { q: 19 }, ' will come sooner than in a larger business.'] },
            { q: 20, segments: ['You can benefit from a small company being more ', { q: 20 }, ' than a large one.'] },
          ],
        },
        {
          type: 'match',
          title: 'Questions 21–27 · Starting a new job',
          instruction: 'Which paragraph, A–G, mentions the following?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'A' },
            { key: 'B', label: 'B' },
            { key: 'C', label: 'C' },
            { key: 'D', label: 'D' },
            { key: 'E', label: 'E' },
            { key: 'F', label: 'F' },
            { key: 'G', label: 'G' },
          ],
          items: [
            { q: 21, label: 'the emotions that new employees are likely to experience at first' },
            { q: 22, label: 'a warning to be patient at first' },
            { q: 23, label: 'how colleagues might react to certain behaviour' },
            { q: 24, label: 'travelling to your new workplace before you start working there' },
            { q: 25, label: 'an example of observing an activity carried out within an organisation' },
            { q: 26, label: 'some things that the organisation should arrange for when you begin' },
            { q: 27, label: 'a division of jobs within an organisation into two categories' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'How Animals Keep Fit',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 28–30',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 28,
              prompt: 'The writer discusses marathon runners and barnacle geese to introduce the idea that',
              options: [
                { key: 'A', label: 'marathon runners may be using inefficient training methods.' },
                { key: 'B', label: 'the role of diet in achieving fitness has been underestimated.' },
                { key: 'C', label: 'barnacle geese spend much longer preparing to face a challenge.' },
                { key: 'D', label: 'serious training is not always necessary for physical achievement.' },
              ],
            },
            {
              q: 29,
              prompt: 'The writer says that human muscles',
              options: [
                { key: 'A', label: 'use up a lot of energy even when resting.' },
                { key: 'B', label: 'are heavier than other types of body tissue.' },
                { key: 'C', label: 'were more efficiently used by our ancestors.' },
                { key: 'D', label: 'have become weaker than they were in the past.' },
              ],
            },
            {
              q: 30,
              prompt: 'The writer says that in order to survive, early humans developed the ability to',
              options: [
                { key: 'A', label: 'hide from their prey.' },
                { key: 'B', label: 'run long distances.' },
                { key: 'C', label: 'adapt their speeds to different situations.' },
                { key: 'D', label: 'predict different types of animal movements.' },
              ],
            },
          ],
        },
        {
          type: 'notes',
          title: 'What is the key to physical fitness?',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['In biological terms, when an animal is physically fit, its body changes, becoming more powerful and ', { q: 31 }, '.'],
                ['For bears, this change may be initially caused by colder weather or a lack of ', { q: 32 }, ', which during ', { q: 33 }, ' causes certain compounds to be released into their ', { q: 34 }, ' and to travel around the body.'],
                ['These compounds appear to prevent muscle loss. In the case of barnacle geese, the change may be due to a variation in ', { q: 35 }, '.'],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 36–40',
          boxTitle: 'List of Researchers',
          instruction: 'Match each statement with the correct researcher, A, B, C or D.',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Lewis Halsey' },
            { key: 'B', label: 'Chris Guglielmo' },
            { key: 'C', label: 'Daniel Lieberman' },
            { key: 'D', label: 'Ross Tucker' },
          ],
          items: [
            { q: 36, label: 'One belief about how animals stay fit is possibly untrue.' },
            { q: 37, label: 'It may not be possible to train all animals to improve their speed.' },
            { q: 38, label: 'One type of bird has demonstrated fitness when exposed to a stimulus in experimental conditions.' },
            { q: 39, label: 'Human energy use developed in a different way from that of animals.' },
            { q: 40, label: 'One type of bird may develop more strength when the weather becomes warmer or cooler.' },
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
