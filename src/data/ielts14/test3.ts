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

export const C14T3_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'the ____ room for talks', ['tesla'], 'Tesla', 'The talks are held in the Tesla Room.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'projector and ____ available', ['microphone'], 'microphone', 'Equipment includes a projector and microphone.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'area for coffee and an ____', ['exhibition'], 'exhibition', 'Space is provided for coffee breaks and an exhibition.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'free ____ throughout', ['wifi', 'wi-fi'], 'wifi', 'Free wifi/Wi-Fi is included across the venue.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'standard buffet lunch costs $____ per head', ['45'], '45', 'Buffet lunch is priced at $45 per person.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'Rooms cost $____ including breakfast', ['135'], '135', 'Overnight rooms including breakfast cost $135.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'spa and rooftop ____', ['pool'], 'pool', 'Leisure facilities include a spa and rooftop pool.'),
  lq(8, 1, 'Part 1', 'Note Completion', 'free shuttle service to the ____', ['airport'], 'airport', 'A complimentary shuttle runs to the airport.'),
  lq(9, 1, 'Part 1', 'Note Completion', 'Wilby Street (quite near the ____)', ['sea'], 'sea', 'The hotel lies near the sea.'),
  lq(10, 1, 'Part 1', 'Note Completion', 'near restaurants and many ____', ['clubs'], 'clubs', 'Nearby nightlife includes restaurants and clubs.'),

  lq(11, 2, 'Part 2', 'Choose Two', 'Activities volunteers perform (choice 1)', ['a', 'e'], 'A or E', 'Decorating (A) and childcare (E) are mentioned.', [11, 12]),
  lq(12, 2, 'Part 2', 'Choose Two', 'Activities volunteers perform (choice 2)', ['a', 'e'], 'A or E', 'Decorating (A) and childcare (E) are mentioned.', [11, 12]),
  lq(13, 2, 'Part 2', 'Choose Two', 'Benefits gained by volunteers (choice 1)', ['b', 'e'], 'B or E', 'Volunteers gain a sense of purpose (B) and boost job prospects (E).', [13, 14]),
  lq(14, 2, 'Part 2', 'Choose Two', 'Benefits gained by volunteers (choice 2)', ['b', 'e'], 'B or E', 'Volunteers gain a sense of purpose (B) and boost job prospects (E).', [13, 14]),
  lq(15, 2, 'Part 2', 'Matching', 'Habib', ['f'], 'F', 'Habib helped someone remember past times (F).'),
  lq(16, 2, 'Part 2', 'Matching', 'Consuela', ['a'], 'A', 'Consuela helped overcome physical difficulties (A).'),
  lq(17, 2, 'Part 2', 'Matching', 'Minh', ['e'], 'E', 'Minh helped someone escape isolation (E).'),
  lq(18, 2, 'Part 2', 'Matching', 'Tanya', ['g'], 'G', 'Tanya helped someone start a new hobby (G).'),
  lq(19, 2, 'Part 2', 'Matching', 'Alexei', ['d'], 'D', 'Alexei helped someone solve problems independently (D).'),
  lq(20, 2, 'Part 2', 'Matching', 'Juba', ['c'], 'C', 'Juba helped improve communication skills (C).'),

  lq(21, 3, 'Part 3', 'Note Completion', 'Around ____ students in the marching band', ['50', 'fifty'], '50', 'About 50 students take part in the marching band.'),
  lq(22, 3, 'Part 3', 'Note Completion', 'Playing in a ____ band competition', ['regional'], 'regional', 'They are entering a regional band competition.'),
  lq(23, 3, 'Part 3', 'Note Completion', "Invited to perform at the town's ____", ['carnival'], 'carnival', 'The band received an invitation to the local carnival.'),
  lq(24, 3, 'Part 3', 'Note Completion', 'Listened to a talk by a ____', ['drummer'], 'drummer', 'A guest drummer spoke to the students.'),
  lq(25, 3, 'Part 3', 'Note Completion', 'Joe will discuss a ____ with the band', ['film'], 'film', 'Joe plans to discuss a film with them.'),
  lq(26, 3, 'Part 3', 'Note Completion', 'Hopes the band attends a ____ next month', ['parade'], 'parade', 'Joe hopes they can participate in a parade next month.'),
  lq(27, 3, 'Part 3', 'Matching', 'flautist', ['d'], 'D', 'The flautist misses too many rehearsals (D).'),
  lq(28, 3, 'Part 3', 'Matching', 'trumpeter', ['b'], 'B', 'The trumpeter keeps making unhelpful suggestions (B).'),
  lq(29, 3, 'Part 3', 'Matching', 'trombonist', ['e'], 'E', 'The trombonist has a health problem (E).'),
  lq(30, 3, 'Part 3', 'Matching', 'percussionist', ['f'], 'F', 'The percussionist does not mix well with other students (F).'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Liza Lim studied piano and ____', ['violin'], 'violin', 'She trained on piano and violin before composing.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Her works show considerable ____', ['energy'], 'energy', 'Her compositions display strong energy.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Expressive and also ____', ['complex'], 'complex', 'The speaker calls her music expressive and complex.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Festival features her ____ The Oresteia', ['opera'], 'opera', 'The Oresteia is an opera composed by Lim.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Sounds described as ____', ['disturbing'], 'disturbing', 'Lim herself called those sounds disturbing.'),
  lq(36, 4, 'Part 4', 'Note Completion', 'Tower of Remoteness: piano and ____', ['clarinet'], 'clarinet', 'It is scored for piano and clarinet.'),
  lq(37, 4, 'Part 4', 'Note Completion', "Celebrates Australia's cultural ____", ['diversity'], 'diversity', 'His work honours cultural diversity.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Carl Vine studied ____ before music', ['physics'], 'physics', 'Vine studied physics prior to music.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Known for composing music for ____', ['dance'], 'dance', 'He built his reputation composing for dance.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Music written for the 1996 ____', ['olympics'], 'Olympics', 'The programme includes his 1996 Olympics music.'),
];

export const C14T3_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching Information', 'Payment is voluntary/optional at this attraction.', ['b'], 'B', 'Westhaven Lifeboat Museum charges nothing; donations are welcomed.'),
  rq(2, 1, 'Section 1', 'Matching Information', 'Professional instructors offer lessons here.', ['e'], 'E', 'Westhaven Golf Club has three professionals giving affordable coaching.'),
  rq(3, 1, 'Section 1', 'Matching Information', 'Rules restrict what visitors must wear.', ['d'], 'D', "Lloyd's Lanes requires suitable footwear on bowling lanes."),
  rq(4, 1, 'Section 1', 'Matching Information', 'Basic details such as prices appear elsewhere.', ['c'], 'C', 'Star Leisure Centre directs visitors to its website for current rates.'),
  rq(5, 1, 'Section 1', 'Matching Information', 'Special programme provided for very young children.', ['c'], 'C', 'Star Leisure Centre runs activities specifically for under-fives.'),
  rq(6, 1, 'Section 1', 'Matching Information', 'Includes a feature recommended for school groups.', ['b'], 'B', 'Lifeboat Museum highlights its simulator as ideal for school groups.'),
  rq(7, 1, 'Section 1', 'Matching Information', 'Can open outside normal hours if pre-arranged.', ['a'], 'A', 'Trax Karting offers later times by appointment.'),

  rq(8, 1, 'Section 1', 'True / False / Not Given', 'Applications are open right now for Dosoco grants.', ['false'], 'FALSE', 'The next funding round will open shortly, not currently.'),
  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Grants can fund music education for a learner.', ['true'], 'TRUE', 'Music education supporting talented students is explicitly listed.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Alexia Sloane lost her sight after the summer school.', ['false'], 'FALSE', 'She already had sight loss when awarded the grant for the course.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'Alexia plays several instruments in the orchestra.', ['false'], 'FALSE', 'She was appointed as a composer, not an instrumentalist.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Alexia won an award for her music.', ['true'], 'TRUE', 'She won Young Composer of the Year.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Forms can be submitted online.', ['not given'], 'NOT GIVEN', 'It mentions a simple form but does not say whether it is online.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Dosoco occasionally pays 100% of project costs.', ['false'], 'FALSE', 'Grants contribute at most 50% of project costs.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Checking letters and ____', ['emails'], 'emails', 'Automated software checks incoming work emails.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Must conduct an ____ before monitoring', ['impact assessment'], 'impact assessment', 'Data protection requires an impact assessment beforehand.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'Staff are using ____ supplied for work', ['equipment'], 'equipment', 'Monitoring applies to work-provided equipment.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'To assess the ____ of employee work', ['quality'], 'quality', 'Call monitoring may evaluate work quality.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'To prevent or identify ____', ['crime'], 'crime', 'Monitoring is legal to prevent or detect crime.'),
  rq(20, 2, 'Section 2', 'Note Completion', 'Guard systems against ____', ['computer viruses', 'viruses'], 'computer viruses / viruses', 'Monitoring helps block computer viruses from entering.'),
  rq(21, 2, 'Section 2', 'Note Completion', 'Listening to calls to ____ (no recording)', ['confidential helplines', 'helplines'], 'confidential helplines / helplines', 'Employers may listen to, not record, confidential helpline calls.'),

  rq(22, 2, 'Section 2', 'Note Completion', 'Complete the online ____ to obtain a code', ['questionnaire'], 'questionnaire', 'An online ten-minute questionnaire checks eligibility.'),
  rq(23, 2, 'Section 2', 'Note Completion', 'Set up your online ____ and profile', ['account'], 'account', 'Use the reference code to create your online account.'),
  rq(24, 2, 'Section 2', 'Note Completion', 'Accept the invitation within ____', ['10 days', 'ten days'], '10 days', 'Candidates have 10 days to accept an invitation.'),
  rq(25, 2, 'Section 2', 'Note Completion', 'Limited window to ____ the application', ['complete'], 'complete', 'You then get 20 days to complete the application.'),
  rq(26, 2, 'Section 2', 'Note Completion', 'Your ____ provides an employment offer number', ['employer'], 'employer', 'The Canadian employer sends the offer of employment number.'),
  rq(27, 2, 'Section 2', 'Note Completion', 'Eligible for a ____ if you withdraw later', ['refund'], 'refund', 'Withdrawing within 56 days entitles you to a refund.'),

  rq(28, 3, 'Section 3', 'Multiple Choice', 'Main issue facing Ethiopian cattle farmers (Wood)?', ['b'], 'B', 'New breeds are more susceptible to bovine TB than traditional zebu cattle.'),
  rq(29, 3, 'Section 3', 'Multiple Choice', 'What does the text note about cabbages in Ghana?', ['a'], 'A', 'Cabbages are not native to Africa; they were introduced.'),
  rq(30, 3, 'Section 3', 'Multiple Choice', 'What did Fening link the cabbage disease to?', ['c'], 'C', 'Outbreaks coincided with heavy aphid insect infestations.'),
  rq(31, 3, 'Section 3', 'Multiple Choice', 'Why did Fening suspect a virus caused total loss?', ['d'], 'D', 'Sap-sucking aphids alone rarely cause total crop devastation.'),
  rq(32, 3, 'Section 3', 'Multiple Choice', 'What did Cambridge tests reveal about the virus?', ['a'], 'A', 'The virus was unfamiliar rather than expected European/US types.'),
  rq(33, 3, 'Section 3', 'Matching', 'A crop strongly boosts local rural livelihoods.', ['b'], 'B', 'Ken Fening describes how cabbage income buys equipment and pays school fees.'),
  rq(34, 3, 'Section 3', 'Matching', 'Local staff will run tests inside the country.', ['d'], 'D', 'Theresa Manful operates a DNA lab locally in Ghana.'),
  rq(35, 3, 'Section 3', 'Matching', 'Diverse specialists must collaborate on solutions.', ['a'], 'A', 'James Wood emphasises combining vets, scientists, and social scientists.'),
  rq(36, 3, 'Section 3', 'Matching', 'A plant pest was previously unrecorded in Ghana.', ['b'], 'B', 'Ken Fening noted the green aphid was a first-ever sighting in Ghana.'),
  rq(37, 3, 'Section 3', 'Summary Completion', 'Spread by the ____', ['tsetse fly'], 'tsetse fly', 'The parasite is carried by the tsetse fly.'),
  rq(38, 3, 'Section 3', 'Summary Completion', "Evades the host's ____", ['immune system'], 'immune system', 'It avoids attack by the host’s immune system.'),
  rq(39, 3, 'Section 3', 'Summary Completion', 'Alters ____ on its outer coat', ['proteins'], 'proteins', 'It modifies proteins in its outer coat to stay hidden.'),
  rq(40, 3, 'Section 3', 'Summary Completion', 'Detected in nearly all ____ in Ghana', ['cattle'], 'cattle', 'Field testing found nearly all cattle carried the infection.'),
];

export const C14T3_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Flanders Conference Hotel',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Flanders Conference Hotel',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Conference facilities',
              items: [
                ['Customer Services Manager: Angela (Example) · Available weekend from Feb 4th'],
                ['Talks room: the ', { q: 1, placeholder: 'Name' }, ' room'],
                ['Equipment: projector and ', { q: 2, placeholder: 'One word' }, ' included'],
                ['Refreshment area for coffee plus an ', { q: 3, placeholder: 'One word' }],
                ['Free ', { q: 4, placeholder: 'One word' }, ' throughout'],
                ['Standard buffet lunch: $', { q: 5, placeholder: 'Number', width: 'sm' }, ' per person'],
              ],
            },
            {
              heading: 'Accommodation & other facilities',
              items: [
                ['Rooms cost $', { q: 6, placeholder: 'Number', width: 'sm' }, ' including breakfast'],
                ['Includes spa and rooftop ', { q: 7, placeholder: 'One word' }],
                ['Complimentary shuttle to the ', { q: 8, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Location',
              items: [
                ['Wilby Street (close to the ', { q: 9, placeholder: 'One word' }, ')'],
                ['Close to restaurants and many ', { q: 10, placeholder: 'One word' }],
              ],
            },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Volunteering',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'choose_two',
          qRange: [11, 12],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO volunteer activities are mentioned?',
          options: [
            { key: 'A', label: 'decorating' },
            { key: 'B', label: 'cleaning' },
            { key: 'C', label: 'delivering meals' },
            { key: 'D', label: 'shopping' },
            { key: 'E', label: 'childcare' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [13, 14],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO benefits of volunteering are mentioned?',
          options: [
            { key: 'A', label: 'learning teamwork' },
            { key: 'B', label: 'gaining a sense of purpose' },
            { key: 'C', label: 'realising how fortunate they are' },
            { key: 'D', label: 'better time management' },
            { key: 'E', label: 'improving employment prospects' },
          ],
        },
        {
          type: 'match',
          title: 'What volunteers helped someone do',
          instruction: 'Choose SIX answers from the box and write the correct letter, A–G, next to Questions 15–20.',
          options: [
            { key: 'A', label: 'overcome physical difficulties' },
            { key: 'B', label: 'rediscover unused skills' },
            { key: 'C', label: 'improve communication skills' },
            { key: 'D', label: 'solve problems independently' },
            { key: 'E', label: 'escape isolation' },
            { key: 'F', label: 'remember past times' },
            { key: 'G', label: 'start a new hobby' },
          ],
          items: [
            { q: 15, label: 'Habib' },
            { q: 16, label: 'Consuela' },
            { q: 17, label: 'Minh' },
            { q: 18, label: 'Tanya' },
            { q: 19, label: 'Alexei' },
            { q: 20, label: 'Juba' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: 'School marching band',
      questionRange: [21, 30],
      blocks: [
        {
          type: 'notes',
          title: 'Background on school marching band',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              items: [
                ['Size: roughly ', { q: 21, placeholder: 'Number', width: 'sm' }, ' students'],
                ['Scheduled for a ', { q: 22, placeholder: 'One word' }, ' band competition'],
                ['Invited to perform in the town’s ', { q: 23, placeholder: 'One word' }],
                ['Heard a talk given by a ', { q: 24, placeholder: 'One word' }],
                ['Joe plans to discuss a ', { q: 25, placeholder: 'One word' }, ' with members'],
                ['Hopes they join a ', { q: 26, placeholder: 'One word' }, ' next month'],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Problems mentioned for band members',
          instruction: 'Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.',
          options: [
            { key: 'A', label: 'makes many rehearsal mistakes' },
            { key: 'B', label: 'keeps making unhelpful suggestions' },
            { key: 'C', label: 'struggles with rhythm' },
            { key: 'D', label: 'misses too many rehearsals' },
            { key: 'E', label: 'has a health problem' },
            { key: 'F', label: "doesn't mix with other students" },
          ],
          items: [
            { q: 27, label: 'flautist' },
            { q: 28, label: 'trumpeter' },
            { q: 29, label: 'trombonist' },
            { q: 30, label: 'percussionist' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'Concerts in university arts festival',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Concerts in university arts festival',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Concert 1 — Liza Lim',
              items: [
                ['Studied piano and ', { q: 31, placeholder: 'One word' }, ' before composition'],
                ['Music shows great ', { q: 32, placeholder: 'One word' }, ' and diverse sources'],
                ['Expressive and also ', { q: 33, placeholder: 'One word' }],
                ['Features her ', { q: 34, placeholder: 'One word' }, ' The Oresteia'],
                ['Sounds in The Oresteia described as ', { q: 35, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Concert 2 — Ross Edwards',
              items: [
                ['The Tower of Remoteness: piano and ', { q: 36, placeholder: 'One word' }],
                ['Celebrates Australia’s cultural ', { q: 37, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Concert 3 — Carl Vine',
              items: [
                ['Studied ', { q: 38, placeholder: 'One word' }, ' prior to music'],
                ['Known for music composed for ', { q: 39, placeholder: 'One word' }],
                ['Includes music written for the 1996 ', { q: 40, placeholder: 'One word' }],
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
      title: 'Westhaven guide & Dosoco Foundation',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–7 · Entertainment in Westhaven',
          instruction: 'Which listing (A–E) matches each statement? Letters may be used more than once.',
          options: [
            { key: 'A', label: 'Trax Indoor Karting Centre' },
            { key: 'B', label: 'Westhaven Lifeboat Museum' },
            { key: 'C', label: 'Star Leisure Centre' },
            { key: 'D', label: "Lloyd's Lanes" },
            { key: 'E', label: 'Westhaven Golf Club' },
          ],
          items: [
            { q: 1, label: 'Payment at this attraction is optional.' },
            { q: 2, label: 'Expert coaches give lessons.' },
            { q: 3, label: 'Restrictions apply to what you wear.' },
            { q: 4, label: 'Some essential information is located elsewhere.' },
            { q: 5, label: 'Offers activities for very young children.' },
            { q: 6, label: 'Recommended especially for educational visits.' },
            { q: 7, label: 'Opens outside normal times by arrangement.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 8–14 · The Dosoco Foundation',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            { q: 8, text: 'You can apply to Dosoco right now for funding.' },
            { q: 9, text: 'Grants may be used to educate a musician.' },
            { q: 10, text: 'Alexia Sloane lost her sight after the summer school.' },
            { q: 11, text: 'Alexia plays multiple instruments with the National Youth Orchestra.' },
            { q: 12, text: 'Alexia has won an award for her music.' },
            { q: 13, text: 'Applications are completed using an online form.' },
            { q: 14, text: 'Dosoco sometimes funds the full cost of a project.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Workplace monitoring & IEC application',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'notes',
          title: 'Questions 15–21 · Workplace monitoring',
          instruction: 'Choose NO MORE THAN TWO WORDS from the text for each answer.',
          sections: [
            {
              items: [
                ['Checking letters and work ', { q: 15, placeholder: 'One word' }],
                ['Employers must first perform an ', { q: 16, placeholder: 'Up to 2 words', width: 'lg' }],
                ['Applies to ', { q: 17, placeholder: 'One word' }, ' provided for work'],
                ['Used to check work ', { q: 18, placeholder: 'One word' }],
                ['Permitted to stop or detect ', { q: 19, placeholder: 'One word' }],
                ['Protects systems against ', { q: 20, placeholder: 'Up to 2 words', width: 'lg' }],
                ['Allows listening to ', { q: 21, placeholder: 'Up to 2 words', width: 'lg' }, ' without recording'],
              ],
            },
          ],
        },
        {
          type: 'flowchart',
          title: 'Questions 22–27 · Applying to International Experience Canada',
          instruction: 'Choose ONE WORD AND/OR A NUMBER ONLY from the text for each answer.',
          steps: [
            ['Complete the online ', { q: 22, placeholder: 'One word' }, ' to obtain a personal code.'],
            ['Create an online ', { q: 23, placeholder: 'One word' }, ' and finish your profile.'],
            ['Accept any invitation within ', { q: 24, placeholder: 'Time', width: 'sm' }, ', then take limited time to ', { q: 25, placeholder: 'One word' }, ' the application.'],
            ['Your ', { q: 26, placeholder: 'One word' }, ' sends an offer of employment number.'],
            ['Upload certificates and pay online (may claim a ', { q: 27, placeholder: 'One word' }, ' if withdrawing).'],
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'Agricultural yields in Africa',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 28–32',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 28,
              prompt: 'Main issue facing Ethiopian cattle farmers according to Wood?',
              options: [
                { key: 'A', label: 'Humans pass TB to livestock.' },
                { key: 'B', label: 'New cattle breeds raise vulnerability to TB.' },
                { key: 'C', label: 'Traditional breeds suffer heavy TB rates.' },
                { key: 'D', label: 'TB vanished from old farming regions.' },
              ],
            },
            {
              q: 29,
              prompt: 'What does the text state about cabbages in Ghana?',
              options: [
                { key: 'A', label: 'They were introduced from outside Africa.' },
                { key: 'B', label: 'Few locals consume them.' },
                { key: 'C', label: 'Farmers grow them poorly.' },
                { key: 'D', label: 'They require special machinery.' },
              ],
            },
            {
              q: 30,
              prompt: 'Fening associated the new cabbage disease with',
              options: [
                { key: 'A', label: 'heavy pesticide use.' },
                { key: 'B', label: 'nearby vegetable diseases.' },
                { key: 'C', label: 'large insect infestations.' },
                { key: 'D', label: 'new hybrid insect breeds.' },
              ],
            },
            {
              q: 31,
              prompt: 'Why did Fening first suspect a virus?',
              options: [
                { key: 'A', label: 'Visible virus marks appeared on stems.' },
                { key: 'B', label: 'Aphids seldom attack cabbages.' },
                { key: 'C', label: 'Similar viruses struck neighbouring states.' },
                { key: 'D', label: 'Aphids alone could not explain total crop loss.' },
              ],
            },
            {
              q: 32,
              prompt: 'What did Cambridge analysis reveal about the virus?',
              options: [
                { key: 'A', label: 'It was unfamiliar to researchers.' },
                { key: 'B', label: 'Two distinct viruses attacked together.' },
                { key: 'C', label: 'Aphid DNA was unexpectedly long.' },
                { key: 'D', label: 'Green aphids were deadlier than pink.' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Questions 33–36 · Matching Researchers',
          instruction: 'Match each statement to the researcher (A–E). Letters may be used more than once.',
          options: [
            { key: 'A', label: 'James Wood' },
            { key: 'B', label: 'Ken Fening' },
            { key: 'C', label: 'John Carr' },
            { key: 'D', label: 'Theresa Manful' },
            { key: 'E', label: 'Mark Carrington' },
          ],
          items: [
            { q: 33, label: 'A crop plays an important economic role in one African country.' },
            { q: 34, label: 'Testing will be conducted locally in the focus country.' },
            { q: 35, label: 'Specialists from varied fields must collaborate for success.' },
            { q: 36, label: 'One crop pest had never been recorded in Ghana previously.' },
          ],
        },
        {
          type: 'notes',
          title: 'Questions 37–40 · Trypanosomiasis summary',
          instruction: 'Choose NO MORE THAN TWO WORDS from the text for each answer.',
          sections: [
            {
              items: [
                ['Disease parasite is carried by the ', { q: 37, placeholder: 'Up to 2 words', width: 'lg' }, '.'],
                ['Evades the host’s ', { q: 38, placeholder: 'Up to 2 words', width: 'lg' }, ' by altering coat ', { q: 39, placeholder: 'One word' }, '.'],
                ['Rare in humans but found in nearly all ', { q: 40, placeholder: 'One word' }, ' in Ghana.'],
              ],
            },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 14 GT · Test 3',
    task1: {
      title: 'Writing Task 1',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You recently attended a short cookery course, and the school has invited feedback about your experience.',
      instructionLead: 'Write a letter to the course director. In your letter:',
      bullets: [
        'describe what you enjoyed about the course',
        "say how much cooking you've done since the course",
        "suggest another cookery course you'd like the school to offer",
      ],
      salutation: 'Dear Sir or Madam,',
      placeholder: 'Dear Sir or Madam,\n\nI am writing to share my feedback following the short cookery course I completed last month...',
    },
    task2: {
      title: 'Writing Task 2',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'Some people say the main way to be happy in life is to have a lot of money.\n\nHow might having a lot of money make people happy?\nWhat other things in life can make people happy?',
      placeholder: 'People often debate how strongly financial wealth shapes overall happiness...',
    },
  },
};
