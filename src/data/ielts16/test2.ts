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

export const C16T2_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Photos must not be in a ____ or an album', ['frame'], 'frame', 'Photos must be removed from frames before sending.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'Cost for 360 photos is £____', ['195', '£195'], '195', 'The basic service for 300–400 photos costs £195.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'Before the completed order is sent, ____ is required', ['payment'], 'payment', 'Orders are dispatched once payment has been received.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Folder e.g. with the name ____', ['grandparents'], 'Grandparents', 'The caller suggests naming a folder “Grandparents”.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'The ____ and contrast can be improved', ['colour', 'color'], 'colour / color', 'Staff can touch up the colour/color and improve contrast.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Very fragile photos will be scanned by ____', ['hand'], 'hand', 'Fragile photos are scanned by hand to avoid damage.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Remove an object, or change the ____', ['background'], 'background', 'The restore service can alter the background.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'A photo not correctly in ____ cannot be fixed', ['focus'], 'focus', 'Out-of-focus photos cannot be repaired.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Orders are completed within ____', ['ten days', '10 days'], 'ten / 10 days', 'They aim to complete copying within ten days.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'Send photos in a box (not ____)', ['plastic'], 'plastic', 'Avoid plastic boxes because they break in the post.'),

  lq(11, 2, 'Part 2', 'Multiple Choice', 'Dartfield House school used to be', ['c'], 'C', 'It was sold to the local council and used as offices before becoming a school.'),
  lq(12, 2, 'Part 2', 'Multiple Choice', 'Plan for the lower school', ['b'], 'B', 'Developers will build houses on the existing lower school site.'),
  lq(13, 2, 'Part 2', 'Multiple Choice', 'Why catering has changed', ['a'], 'A', 'Only one serving point caused long queues.'),
  lq(14, 2, 'Part 2', 'Multiple Choice', 'Parents are asked to', ['a'], 'A', 'Discuss with children each morning which serving point they want to use.'),
  lq(15, 2, 'Part 2', 'Multiple Choice', 'About the existing canteen', ['c'], 'C', 'Tables and chairs stay so pupils can eat food brought into it.'),
  lq(16, 2, 'Part 2', 'Matching', 'World Adventures', ['d'], 'D', 'Serves a different country’s cuisine each day.'),
  lq(17, 2, 'Part 2', 'Matching', 'Street Life', ['a'], 'A', 'Pupils are asked to make menu suggestions.'),
  lq(18, 2, 'Part 2', 'Matching', 'Speedy Italian', ['b'], 'B', 'Serves food suitable for pupils who eat no meat or fish (vegetarian).'),
  lq(19, 2, 'Part 2', 'Choose Two', 'New after-school lesson (choice 1)', ['b', 'c'], 'B or C', 'Piano (B) and acting/drama (C) are new additions.', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'New after-school lesson (choice 2)', ['b', 'c'], 'B or C', 'Piano (B) and acting/drama (C) are new additions.', [19, 20]),

  lq(21, 3, 'Part 3', 'Multiple Choice', 'One reason why we often forget dreams', ['b'], 'B', 'Otherwise we might confuse what actually happened with what we dreamed.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'What both agree about dreams predicting the future', ['a'], 'A', 'Just coincidence / chance when a dream matches reality.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'Study on pre-school children napping', ['c'], 'C', 'The results showed no obvious patterns or clear answer.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'Problem both students had in their last assignment', ['c'], 'C', 'Both lost marks on the self-assessment stage.'),
  lq(25, 3, 'Part 3', 'Note Completion', 'Twelve students from the ____ department', ['history'], 'history', 'They decide to recruit from the history department.'),
  lq(26, 3, 'Part 3', 'Note Completion', 'Answers on ____', ['paper'], 'paper', 'Paper is better right after waking up than online.'),
  lq(27, 3, 'Part 3', 'Note Completion', 'Ethical guidelines for working with ____', ['humans', 'people'], 'humans / people', 'Special rules apply because the study involves humans.'),
  lq(28, 3, 'Part 3', 'Note Completion', '____ is kept to a minimum', ['stress'], 'stress', 'Participants must not be placed under unnecessary stress.'),
  lq(29, 3, 'Part 3', 'Note Completion', 'Calculate the correlation and make a ____', ['graph'], 'graph', 'Present the results visually in a graph.'),
  lq(30, 3, 'Part 3', 'Note Completion', '____ the research', ['evaluate'], 'evaluate', 'Final step is to evaluate the research.'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Dance increases ____', ['creativity'], 'creativity', 'Students who danced showed more creativity in problem-solving.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Used as a form of ____', ['therapy'], 'therapy', 'Suggested as therapy for mental health conditions.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Low levels of ____', ['fitness'], 'fitness', 'Accessible even to those with low standards of fitness.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Better ____ reduces the risk of accidents', ['balance'], 'balance', 'Improves balance and lowers the risk of falls.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Improves ____ function by making it work faster', ['brain'], 'brain', 'Forces the brain to process things more quickly.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Gives people more ____ to take exercise', ['motivation'], 'motivation', 'Participants report greater motivation to stay active.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Lessens the feeling of ____', ['isolation'], 'isolation', 'Group dancing helps reduce older people’s isolation.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Uses up as many ____ as intense exercise', ['calories'], 'calories', '40 minutes of Zumba burns about 370 calories.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Women suffering from ____ benefited', ['obesity'], 'obesity', 'Study focused on women with obesity.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Zumba became a ____ for participants', ['habit'], 'habit', 'Participants made Zumba a weekly habit.'),
];

export const C16T2_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'True / False / Not Given', 'After selecting a builder, decide on the design.', ['false'], 'FALSE', 'You should settle on clear plans and a design before narrowing your builder shortlist.'),
  rq(2, 1, 'Section 1', 'True / False / Not Given', 'In Australia you can verify a builder holds the right licence.', ['true'], 'TRUE', 'Most states have a building authority to check residential building licences.'),
  rq(3, 1, 'Section 1', 'True / False / Not Given', 'The best builders usually belong to the HIA.', ['not given'], 'NOT GIVEN', 'The text advises checking HIA membership but never says the best builders usually belong.'),
  rq(4, 1, 'Section 1', 'True / False / Not Given', 'The HIA gives an award for high customer service standards.', ['true'], 'TRUE', 'Its awards include a category recognising customer service.'),
  rq(5, 1, 'Section 1', 'True / False / Not Given', 'Smaller-project builders are more likely to have display homes.', ['false'], 'FALSE', 'Display homes are usually offered by large-scale major project builders.'),
  rq(6, 1, 'Section 1', 'True / False / Not Given', 'It is advisable to use a contract complying with the Act.', ['true'], 'TRUE', 'Ask for a standard contract complying with the Domestic Building Contracts Act.'),
  rq(7, 1, 'Section 1', 'True / False / Not Given', 'A contract is legally binding from the moment it is signed.', ['false'], 'FALSE', 'You have five business days after signing to withdraw.'),

  rq(8, 1, 'Section 1', 'Matching', 'You will be provided with safety equipment.', ['f'], 'F', 'Tree climbing supplies a rope and harness.'),
  rq(9, 1, 'Section 1', 'Matching', 'You may get some minor injuries doing this activity.', ['h'], 'H', 'Mountain boarding mentions “a few bruises” while learning.'),
  rq(10, 1, 'Section 1', 'Matching', 'You can see a disused, isolated building.', ['c'], 'C', 'Kayaking circles an abandoned military fort on a rocky outcrop.'),
  rq(11, 1, 'Section 1', 'Matching', 'You can relax and look down from above in an unusual spot.', ['f'], 'F', 'Rest in a treetop hammock enjoying views from 25 metres up.'),
  rq(12, 1, 'Section 1', 'Matching', 'Exciting trip in rough water close to big ships.', ['a'], 'A', 'RIB riding crosses choppy seas beside massive cruise liners.'),
  rq(13, 1, 'Section 1', 'Matching', 'Choose easy options or more difficult ones.', ['d'], 'D', 'Cycling offers tough southern hills or flat former-railway tracks.'),
  rq(14, 1, 'Section 1', 'Matching', 'May find this harder than you expect.', ['e'], 'E', 'Segway riding looks simple in theory but requires practice in reality.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Events such as ____ for local and visiting schools', ['festivals'], 'festivals', 'Organises events including festivals uniting choirs and soloists.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Responsible for keeping to the ____', ['budget'], 'budget', 'Ensures spending does not exceed its £1m annual budget.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Build ____ with other organisations', ['partnerships'], 'partnerships', 'Expected to expand partnerships with schools and community groups.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Increase the focus on ____ in school music lessons', ['diversity'], 'diversity', 'Broaden lessons to strengthen diversity with world styles.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'Make sure records and a ____ is kept up-to-date', ['database'], 'database', 'Maintain a database of teachers, students and instruments.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Basic knowledge of ____', ['accounting'], 'accounting', 'Needs non-specialist understanding of accounting.'),

  rq(21, 2, 'Section 2', 'Sentence Completion', 'Managers do not have enough relevant ____', ['knowledge'], 'knowledge', 'Many lack adequate knowledge of health and safety issues.'),
  rq(22, 2, 'Section 2', 'Sentence Completion', 'Too many ____ to deal with', ['regulations'], 'regulations', 'Countless regulations complicate running small firms.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'May not fully understand their ____', ['responsibilities'], 'responsibilities', 'Many are simply unaware of their responsibilities.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', 'Inspectors give them far too many ____', ['leaflets'], 'leaflets', 'Rather than swamping employers with irrelevant leaflets.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'Must produce a written ____ of their policy', ['statement'], 'statement', 'Firms with over five staff need a written policy statement.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', 'Relevant to both employees and its ____', ['contractors'], 'contractors', 'Inform others including external contractors.'),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'Problems of ____ among their employees', ['stress'], 'stress', 'Guidance covers managing work-related stress.'),

  rq(28, 3, 'Section 3', 'Multiple Choice', 'What does the writer say about scribes?', ['b'], 'B', 'They wrote about very varied topics, from grain stocks to tax records.'),
  rq(29, 3, 'Section 3', 'Multiple Choice', 'What is the writer doing in paragraph 2?', ['a'], 'A', 'Explaining why everyday handmade goods created abundant jobs.'),
  rq(30, 3, 'Section 3', 'Multiple Choice', 'What is the writer doing in paragraph 5?', ['c'], 'C', 'Rejecting the popular myth that slaves built the pyramids.'),
  rq(31, 3, 'Section 3', 'Multiple Choice', "Why does the writer mention ma'at?", ['b'], 'B', 'To explain how Egyptians viewed contributing to the common good.'),
  rq(32, 3, 'Section 3', 'Multiple Choice', "Government's attitude toward its workers", ['d'], 'D', 'Appreciative—staged festivals to show gratitude and offer rest.'),
  rq(33, 3, 'Section 3', 'Matching', 'Was unable to work at certain times', ['c'], 'C', 'Farmers could not farm during the two-month annual Nile flood.'),
  rq(34, 3, 'Section 3', 'Matching', 'Divided workers into groups', ['f'], 'F', 'Overseers organised men into hauling teams.'),
  rq(35, 3, 'Section 3', 'Matching', 'Faced daily hazards', ['b'], 'B', 'Reed cutters along the Nile risked deadly wildlife.'),
  rq(36, 3, 'Section 3', 'Matching', 'Underwent a long period of training', ['a'], 'A', 'Scribes trained for many years memorising hieroglyphics.'),
  rq(37, 3, 'Section 3', 'Note Completion', 'Participate in ____ or receive payment', ['community service'], 'community service', 'Labourers either donated time as community service or were paid.'),
  rq(38, 3, 'Section 3', 'Note Completion', 'Sleds moved easily over the ____', ['shifting sand'], 'shifting sand', 'Sleds worked better than wheels across shifting sand.'),
  rq(39, 3, 'Section 3', 'Note Completion', 'Tools made of ____ and wood', ['copper'], 'copper', 'Masons used copper chisels and wooden mallets.'),
  rq(40, 3, 'Section 3', 'Note Completion', 'Moving stone was often done by ____', ['farmers'], 'farmers', 'Mostly farmers hauled quarried blocks during the flood season.'),
];

export const C16T2_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Copying Photos to Digital Format',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Copying photos to digital format (Picturerep)',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Requirements & Cost',
              items: [
                ['Maximum size 30 cm, minimum 4 cm. Photos must not be in a ', { q: 1 }, ' or an album.'],
                ['Cost for 360 photos is £', { q: 2 }, ' (including one disk).'],
                ['Before the completed order is sent, ', { q: 3 }, ' is required.'],
              ],
            },
            {
              heading: 'Services included',
              items: [
                ['Photos placed in a folder, e.g. with the name ', { q: 4 }, '.'],
                ['The ', { q: 5 }, ' and contrast can be improved if necessary.'],
                ['Very fragile photos will be scanned by ', { q: 6 }, '.'],
              ],
            },
            {
              heading: 'Special restore & delivery',
              items: [
                ['Remove an object or change the ', { q: 7 }, '.'],
                ['A photo not correctly in ', { q: 8 }, ' cannot be fixed.'],
                ['Orders completed within ', { q: 9 }, '.'],
                ['Send photos in a box (not ', { q: 10 }, ').'],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Dartfield House School Updates',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 11,
              prompt: 'Dartfield House school used to be',
              options: [
                { key: 'A', label: 'a tourist information centre.' },
                { key: 'B', label: 'a private home.' },
                { key: 'C', label: 'a local council building.' },
              ],
            },
            {
              q: 12,
              prompt: 'What is planned with regard to the lower school?',
              options: [
                { key: 'A', label: 'All buildings on the main site will be improved.' },
                { key: 'B', label: 'The lower school site will be used for new homes.' },
                { key: 'C', label: 'Additional school buildings will be constructed on the lower school site.' },
              ],
            },
            {
              q: 13,
              prompt: 'The catering has been changed because of',
              options: [
                { key: 'A', label: 'long queuing times.' },
                { key: 'B', label: 'changes to the school timetable.' },
                { key: 'C', label: 'dissatisfaction with the menus.' },
              ],
            },
            {
              q: 14,
              prompt: 'Parents are asked to',
              options: [
                { key: 'A', label: 'help their children decide in advance which serving point to use.' },
                { key: 'B', label: 'make sure their children have enough money for food.' },
                { key: 'C', label: 'advise their children on healthy food to eat.' },
              ],
            },
            {
              q: 15,
              prompt: 'What does the speaker say about the existing canteen?',
              options: [
                { key: 'A', label: 'Food will still be served there.' },
                { key: 'B', label: 'Only staff will have access to it.' },
                { key: 'C', label: 'Pupils can take their food into it.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Serving points in Food Hall',
          boxTitle: 'Comments',
          instruction: 'Choose THREE answers from the box, A–D, next to Questions 16–18.',
          options: [
            { key: 'A', label: 'pupils help to plan menus' },
            { key: 'B', label: 'only vegetarian food' },
            { key: 'C', label: 'different food every week' },
            { key: 'D', label: 'daily change in menu' },
          ],
          items: [
            { q: 16, label: 'World Adventures' },
            { q: 17, label: 'Street Life' },
            { q: 18, label: 'Speedy Italian' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO optional after-school lessons are new?',
          options: [
            { key: 'A', label: 'swimming' },
            { key: 'B', label: 'piano' },
            { key: 'C', label: 'acting' },
            { key: 'D', label: 'cycling' },
            { key: 'E', label: 'theatre sound and lighting' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'Assignment on Sleep and Dreams',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: 'Luke read that one reason why we often forget dreams is that',
              options: [
                { key: 'A', label: 'our memories cannot cope with too much information.' },
                { key: 'B', label: 'we might otherwise be confused about what is real.' },
                { key: 'C', label: 'we do not think they are important.' },
              ],
            },
            {
              q: 22,
              prompt: 'What do Luke and Susie agree about dreams predicting the future?',
              options: [
                { key: 'A', label: 'It may just be due to chance.' },
                { key: 'B', label: 'It only happens with certain types of event.' },
                { key: 'C', label: 'It happens more often than some people think.' },
              ],
            },
            {
              q: 23,
              prompt: 'Susie says a study on pre-school children having a short nap',
              options: [
                { key: 'A', label: 'had controversial results.' },
                { key: 'B', label: 'used faulty research methodology.' },
                { key: 'C', label: 'failed to reach any clear conclusions.' },
              ],
            },
            {
              q: 24,
              prompt: 'In their last assignment, both students had problems with',
              options: [
                { key: 'A', label: 'statistical analysis.' },
                { key: 'B', label: 'making an action plan.' },
                { key: 'C', label: 'self-assessment.' },
              ],
            },
          ],
        },
        {
          type: 'flowchart',
          title: 'Assignment plan',
          instruction: 'Complete the flow chart below. Write ONE WORD ONLY for each answer.',
          steps: [
            ['Decide on research question: relationship between hours of sleep and number of dreams?'],
            ['Decide on sample: Twelve students from the ', { q: 25 }, ' department'],
            ['Decide on methodology: Self-reporting'],
            ['Decide on procedure: Answers on ', { q: 26 }],
            ['Check ethical guidelines for working with ', { q: 27 }, '; ensure risk is assessed and ', { q: 28 }, ' is kept to a minimum'],
            ['Analyse results: Calculate correlation and make a ', { q: 29 }],
            [{ q: 30 }, ' the research'],
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Health Benefits of Dance',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Health benefits of dance',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Recent findings',
              items: [
                ['An experiment on university students suggested dance increases ', { q: 31 }, '.'],
                ['For those with mental illness, dance could be used as a form of ', { q: 32 }, '.'],
              ],
            },
            {
              heading: 'Benefits for older people',
              items: [
                ['Accessible for people with low levels of ', { q: 33 }, '.'],
                ['Better ', { q: 34 }, ' reduces the risk of accidents.'],
                ['Improves ', { q: 35 }, ' function by making it work faster.'],
                ['Gives people more ', { q: 36 }, ' to take exercise.'],
                ['Can lessen the feeling of ', { q: 37 }, '.'],
              ],
            },
            {
              heading: 'Benefits of Zumba',
              items: [
                ['40 minutes of Zumba uses up as many ', { q: 38 }, ' as other intense exercise.'],
                ['Women suffering from ', { q: 39 }, ' benefited from Zumba.'],
                ['Zumba became a ', { q: 40 }, ' for the participants.'],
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
      title: 'Choosing a Builder & Island Adventures',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'tfng',
          title: 'Questions 1–7 · How to choose your builder',
          instruction: 'Do the following statements agree with the information given in the text?',
          questions: [
            { q: 1, text: 'After selecting a builder, you should decide on the design of your new house.' },
            { q: 2, text: 'In Australia, you can make sure that a builder has the appropriate licence.' },
            { q: 3, text: 'The best builders usually belong to the Housing Industry Association.' },
            { q: 4, text: 'The HIA gives an award to builders whose standards of customer service are very high.' },
            { q: 5, text: 'Builders who work on smaller projects are more likely to have display homes.' },
            { q: 6, text: 'It is advisable to have a contract which is in accordance with the Domestic Building Contracts Act.' },
            { q: 7, text: 'A contract is legally binding from the time it has been signed.' },
          ],
        },
        {
          type: 'match',
          title: 'Questions 8–14 · Island adventure activities',
          boxTitle: 'Activities A–H',
          instruction: 'For which adventure sport are the following statements true?',
          note: 'NB You may use any letter more than once.',
          options: [
            { key: 'A', label: 'Rib riding' },
            { key: 'B', label: 'Horse riding' },
            { key: 'C', label: 'Kayaking' },
            { key: 'D', label: 'Cycling' },
            { key: 'E', label: 'Segway riding' },
            { key: 'F', label: 'Tree climbing' },
            { key: 'G', label: 'Coasteering' },
            { key: 'H', label: 'Mountain boarding' },
          ],
          items: [
            { q: 8, label: 'You will be provided with safety equipment.' },
            { q: 9, label: 'You may get some minor injuries doing this activity.' },
            { q: 10, label: 'You can see a disused, isolated building.' },
            { q: 11, label: 'You can relax and look down from above in an unusual location.' },
            { q: 12, label: 'You will take an exciting trip in rough water close to big ships.' },
            { q: 13, label: 'You can choose easy options or more difficult ones.' },
            { q: 14, label: 'You may find this more difficult than you expect.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Barrington Music Service & Small-Business Safety',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'notes',
          title: 'Barrington Music Service',
          instruction: 'Complete the notes below. Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              heading: 'Activities',
              items: [
                ['Events such as ', { q: 15 }, ' for local and visiting schools.'],
              ],
            },
            {
              heading: 'Post of Business and Development Manager',
              items: [
                ['Be responsible for keeping to the ', { q: 16 }, '.'],
                ['Build ', { q: 17 }, ' with other organisations.'],
                ['Increase the focus on ', { q: 18 }, ' in school music lessons.'],
                ['Make sure records and a ', { q: 19 }, ' is kept up-to-date.'],
                ['Basic knowledge of ', { q: 20 }, '.'],
              ],
            },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 21–27 · Health and safety in small businesses',
          instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 21, segments: ['One cause of problems is managers do not have enough relevant ', { q: 21 }, '.'] },
            { q: 22, segments: ['Managers complain they have too many ', { q: 22 }, ' to deal with.'] },
            { q: 23, segments: ['Managers may not fully understand their ', { q: 23 }, '.'] },
            { q: 24, segments: ['Inspectors give them far too many ', { q: 24 }, '.'] },
            { q: 25, segments: ['Businesses above a certain size must produce a written ', { q: 25 }, ' of their policy.'] },
            { q: 26, segments: ['A policy is relevant to both employees and its ', { q: 26 }, '.'] },
            { q: 27, segments: ['The HSE advises on problems of ', { q: 27 }, ' among employees.'] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Jobs in Ancient Egypt',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 28–32',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 28,
              prompt: 'What does the writer say about scribes in ancient Egypt?',
              options: [
                { key: 'A', label: 'Their working days were very long.' },
                { key: 'B', label: 'The topics they wrote about were very varied.' },
                { key: 'C', label: 'Many of them were once ordinary working people.' },
                { key: 'D', label: 'Few of them realised the true value of their occupation.' },
              ],
            },
            {
              q: 29,
              prompt: 'What is the writer doing in the second paragraph?',
              options: [
                { key: 'A', label: 'explaining why jobs were plentiful in ancient Egypt' },
                { key: 'B', label: 'pointing out how honest workers were in ancient Egypt' },
                { key: 'C', label: 'comparing manual and professional work in ancient Egypt' },
                { key: 'D', label: 'noting the range of duties an individual worker had' },
              ],
            },
            {
              q: 30,
              prompt: 'What is the writer doing in the fifth paragraph?',
              options: [
                { key: 'A', label: 'explaining a problem' },
                { key: 'B', label: 'describing a change' },
                { key: 'C', label: 'rejecting a popular view' },
                { key: 'D', label: 'criticising a past activity' },
              ],
            },
            {
              q: 31,
              prompt: "The writer refers to the value of ma'at in order to explain",
              options: [
                { key: 'A', label: 'how the work of artists reflected beliefs.' },
                { key: 'B', label: 'how ancient Egyptians viewed their role in society.' },
                { key: 'C', label: 'why the opinions of certain people were valued.' },
                { key: 'D', label: 'why ancient Egyptians expressed their views so readily.' },
              ],
            },
            {
              q: 32,
              prompt: 'Which word best describes the government attitude toward workers?',
              options: [
                { key: 'A', label: 'strict' },
                { key: 'B', label: 'patient' },
                { key: 'C', label: 'negligent' },
                { key: 'D', label: 'appreciative' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 33–36',
          boxTitle: 'List of Jobs',
          instruction: 'Match each statement with the correct job, A–G.',
          options: [
            { key: 'A', label: 'scribe' },
            { key: 'B', label: 'reed cutter' },
            { key: 'C', label: 'farmer' },
            { key: 'D', label: 'potter' },
            { key: 'E', label: 'stonemason' },
            { key: 'F', label: 'overseer' },
            { key: 'G', label: 'sculptor' },
          ],
          items: [
            { q: 33, label: 'was unable to work at certain times' },
            { q: 34, label: 'divided workers into groups' },
            { q: 35, label: 'faced daily hazards' },
            { q: 36, label: 'underwent a long period of training' },
          ],
        },
        {
          type: 'notes',
          title: "The king's building projects",
          instruction: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          sections: [
            {
              items: [
                ['Labourers chose to participate in ', { q: 37 }, ' or received payment.'],
                ['Blocks moved on sleds easily over the ', { q: 38 }, ', then were shaped using tools made of ', { q: 39 }, ' and wood.'],
                ['Moving stone into place was often done by ', { q: 40 }, ' or other unskilled workers.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 16 GT · Test 2',
    task1: {
      title: 'Writing Task 1 · Letter',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You have just read an article in a national newspaper which claims that town centres in your country all look very similar to each other. You do not fully agree with this opinion.',
      instructionLead: 'Write a letter to the editor of the newspaper. In your letter:',
      bullets: [
        'say which points in the article you agree with',
        'explain ways in which your town centre is different from most other town centres',
        'offer to give a guided tour of your town to the writer of the article',
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder:
        'Dear Sir or Madam,\n\nI am writing regarding your recent article arguing that town centres across the country look alike...',
    },
    task2: {
      title: 'Writing Task 2 · Essay',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'Some people like to try new things, for example, places to visit and types of food. Other people prefer to keep doing things they are familiar with.',
      questions: ['Discuss both these attitudes and give your own opinion.'],
      placeholder:
        'While some individuals thrive on unfamiliar experiences and cuisines, others find greater comfort in familiar routines...',
    },
  },
};
