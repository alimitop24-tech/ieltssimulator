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

export const C14T4_LISTENING_META: QuestionMeta[] = [
  lq(1, 1, 'Part 1', 'Note Completion', 'Adelphi Room seated capacity: ____', ['85', 'eighty-five', 'eighty five'], '85', 'The Adelphi Room seats 85 diners.'),
  lq(2, 1, 'Part 1', 'Note Completion', 'see the ____ in pots on the terrace', ['roses'], 'roses', 'Potted roses decorate the outdoor terrace.'),
  lq(3, 1, 'Part 1', 'Note Completion', 'view of a group of ____', ['trees'], 'trees', 'The terrace overlooks a cluster of trees.'),
  lq(4, 1, 'Part 1', 'Note Completion', 'Carlton Room has a ____', ['stage'], 'stage', 'The Carlton Room includes a stage.'),
  lq(5, 1, 'Part 1', 'Note Completion', 'Master of Ceremonies can give a ____', ['speech'], 'speech', 'He can deliver a speech while guests eat.'),
  lq(6, 1, 'Part 1', 'Note Completion', 'will provide ____ if problems occur', ['support'], 'support', 'He provides practical support if issues arise.'),
  lq(7, 1, 'Part 1', 'Note Completion', 'Accommodation in hotel rooms or ____', ['cabins'], 'cabins', 'Guests can stay in rooms or separate cabins.'),
  lq(8, 1, 'Part 1', 'Matching', 'outdoor swimming pool', ['c'], 'C', 'The outdoor pool is not available (C).'),
  lq(9, 1, 'Part 1', 'Matching', 'gym', ['a'], 'A', 'Gym access is included in room hire cost (A).'),
  lq(10, 1, 'Part 1', 'Matching', 'tennis courts', ['b'], 'B', 'Tennis courts are available at an extra charge (B).'),

  lq(11, 2, 'Part 2', 'Matching', 'dolphin watching', ['g'], 'G', 'Dolphin watching is fully booked today (G).'),
  lq(12, 2, 'Part 2', 'Matching', 'forest walk', ['d'], 'D', 'Food is included on the forest walk (D).'),
  lq(13, 2, 'Part 2', 'Matching', 'cycle trip', ['a'], 'A', 'The cycle trip route is all downhill (A).'),
  lq(14, 2, 'Part 2', 'Matching', 'local craft tour', ['e'], 'E', 'There is no charge for the craft tour (E).'),
  lq(15, 2, 'Part 2', 'Matching', 'observatory trip', ['f'], 'F', 'Swimming is possible on that outing (F).'),
  lq(16, 2, 'Part 2', 'Matching', 'horse riding', ['b'], 'B', 'Horse riding is suitable for beginners (B).'),
  lq(17, 2, 'Part 2', 'Choose Two', 'Musical Favourites facts (choice 1)', ['b', 'd'], 'B or D', 'Advance booking is required (B) and guests can meet performers (D).', [17, 18]),
  lq(18, 2, 'Part 2', 'Choose Two', 'Musical Favourites facts (choice 2)', ['b', 'd'], 'B or D', 'Advance booking is required (B) and guests can meet performers (D).', [17, 18]),
  lq(19, 2, 'Part 2', 'Choose Two', 'Castle Feast facts (choice 1)', ['a', 'd'], 'A or D', 'Dancing follows the meal (A) and knives/forks are not used (D).', [19, 20]),
  lq(20, 2, 'Part 2', 'Choose Two', 'Castle Feast facts (choice 2)', ['a', 'd'], 'A or D', 'Dancing follows the meal (A) and knives/forks are not used (D).', [19, 20]),

  lq(21, 3, 'Part 3', 'Multiple Choice', "What interests Trevor about children's literature's purpose?", ['a'], 'A', 'Authors may not realise what values they pass on.'),
  lq(22, 3, 'Part 3', 'Multiple Choice', 'Effect of the module on Trevor', ['c'], 'C', 'It prompted him to start writing children’s stories.'),
  lq(23, 3, 'Part 3', 'Multiple Choice', 'Why Stephanie likes the Pictures module', ['a'], 'A', 'She aims to become an illustrator.'),
  lq(24, 3, 'Part 3', 'Multiple Choice', 'Agreement about comics', ['b'], 'B', 'Both agree comics hold potential educational value.'),
  lq(25, 3, 'Part 3', 'Multiple Choice', 'What surprised Trevor about gendered books', ['b'], 'B', 'He was surprised how few targeted both boys and girls.'),
  lq(26, 3, 'Part 3', 'Matching', "Perrault's fairy tales", ['f'], 'F', 'Started a new genre (F).'),
  lq(27, 3, 'Part 3', 'Matching', 'The Swiss Family Robinson', ['e'], 'E', 'Original title refers to another book (E).'),
  lq(28, 3, 'Part 3', 'Matching', 'The Nutcracker and The Mouse King', ['c'], 'C', 'Inspired a work in another art form (C).'),
  lq(29, 3, 'Part 3', 'Matching', 'The Lord of the Rings', ['b'], 'B', 'Described as hard to read (B).'),
  lq(30, 3, 'Part 3', 'Matching', 'War Horse', ['g'], 'G', 'Noted for its unlikely topic (G).'),

  lq(31, 4, 'Part 4', 'Note Completion', 'Semicircle of stones around a ____', ['spring'], 'spring', 'Large stones encircled a fresh-water spring.'),
  lq(32, 4, 'Part 4', 'Note Completion', 'Research into structures, ____ and remains', ['tools'], 'tools', 'Teams examined buildings, tools, and human remains.'),
  lq(33, 4, 'Part 4', 'Note Completion', 'Used in oil industry to create ____', ['maps'], 'maps', 'Traditional AUVs helped produce seabed maps.'),
  lq(34, 4, 'Part 4', 'Note Completion', 'Problems: expensive and ____', ['heavy'], 'heavy', 'Older models were costly and heavy.'),
  lq(35, 4, 'Part 4', 'Note Completion', 'Architectural pieces carved from ____', ['marble'], 'marble', 'Wrecks carried marble architectural elements.'),
  lq(36, 4, 'Part 4', 'Note Completion', '____ used for short-range underwater comms', ['light'], 'light', 'Light transmits data short distances underwater.'),
  lq(37, 4, 'Part 4', 'Note Completion', 'Relay data to an AUV with better ____', ['camera', 'cameras'], 'camera(s)', 'Both singular and plural camera(s) are accepted.'),
  lq(38, 4, 'Part 4', 'Note Completion', 'Wreck carrying ____ supplies', ['medical'], 'medical', 'One vessel carried medical cargo.'),
  lq(39, 4, 'Part 4', 'Note Completion', 'Tablets possibly for cleaning ____', ['eyes'], 'eyes', 'Ancient tablets may have been used for treating eyes.'),
  lq(40, 4, 'Part 4', 'Note Completion', 'Containers of olive oil or ____', ['wine'], 'wine', 'Other vessels transported olive oil or wine.'),
];

export const C14T4_READING_META: QuestionMeta[] = [
  rq(1, 1, 'Section 1', 'Matching Information', 'Suits buyers preferring natural materials.', ['d'], 'D', "Ted Baker Voyager's is crafted from smooth leather."),
  rq(2, 1, 'Section 1', 'Matching Information', 'Safe to carry outdoors in rainy weather.', ['b'], 'B', 'Lifeventure Mini is explicitly waterproof.'),
  rq(3, 1, 'Section 1', 'Matching Information', 'Inside sections carry labels in a single colour.', ['c'], 'C', 'Cath Kidston features labels printed in silver lettering.'),
  rq(4, 1, 'Section 1', 'Matching Information', 'Fits several passports together.', ['f'], 'F', 'Gotravel Organiser holds at least four passports.'),
  rq(5, 1, 'Section 1', 'Matching Information', 'Includes a writing implement.', ['d'], 'D', "Ted Baker Voyager's includes a compact navy-blue pen."),
  rq(6, 1, 'Section 1', 'Matching Information', 'Easy to locate quickly inside luggage.', ['g'], 'G', 'Gotravel Glo uses bright colours specifically to be spotted easily.'),
  rq(7, 1, 'Section 1', 'Matching Information', 'Comes with its own storage pouch/bag.', ['e'], 'E', 'Radley Abbey arrives in a drawstring bag.'),
  rq(8, 1, 'Section 1', 'Matching Information', 'Blocks electronic reading of card numbers.', ['b'], 'B', 'Lifeventure Mini incorporates anti-RFID shielding.'),

  rq(9, 1, 'Section 1', 'True / False / Not Given', 'Compensation procedures differ between operators.', ['true'], 'TRUE', 'Each train company applies different rules.'),
  rq(10, 1, 'Section 1', 'True / False / Not Given', 'Delay Repay pays only when the operator caused the delay.', ['false'], 'FALSE', 'Delay Repay pays even if the operator was not at fault.'),
  rq(11, 1, 'Section 1', 'True / False / Not Given', 'London Underground and mainline operators pay identical amounts.', ['false'], 'FALSE', 'Underground refunds 100% after 15 mins vs 30/60 mins elsewhere.'),
  rq(12, 1, 'Section 1', 'True / False / Not Given', 'Growing numbers of operators compensate non-fault delays.', ['not given'], 'NOT GIVEN', 'Trends in operator adoption are not stated.'),
  rq(13, 1, 'Section 1', 'True / False / Not Given', 'Older schemes rarely pay for strike-related delays.', ['true'], 'TRUE', 'Strike action is listed among exclusions unlikely to be paid.'),
  rq(14, 1, 'Section 1', 'True / False / Not Given', 'Vouchers may be issued if travellers do not request cash.', ['true'], 'TRUE', 'Operators may use vouchers unless cash is specifically requested.'),

  rq(15, 2, 'Section 2', 'Note Completion', 'Restaurant located inside a ____', ['stadium'], 'stadium', 'The restaurant operates within Locksley Stadium.'),
  rq(16, 2, 'Section 2', 'Note Completion', 'Must enjoy working within a ____', ['team'], 'team', 'Staff must thrive as supportive members of a team.'),
  rq(17, 2, 'Section 2', 'Note Completion', 'High standards of ____ and quality', ['hygiene'], 'hygiene', 'Hygiene is named the top priority.'),
  rq(18, 2, 'Section 2', 'Note Completion', 'Learn the food ____ procedure', ['storage'], 'storage', 'Assistants learn the storage system for supplies.'),
  rq(19, 2, 'Section 2', 'Note Completion', 'Weekly hours are not ____', ['guaranteed'], 'guaranteed', 'The average 18 hours per week is not guaranteed.'),

  rq(20, 2, 'Section 2', 'Sentence Completion', 'Lacks its own separate legal ____', ['status'], 'status', 'Partnerships do not have separate legal status.'),
  rq(21, 2, 'Section 2', 'Sentence Completion', 'Partners personally pay unpaid business ____', ['debts'], 'debts', 'Partners cover business debts if the firm cannot pay.'),
  rq(22, 2, 'Section 2', 'Sentence Completion', 'Partners split business ____', ['profits'], 'profits', 'Profits are shared between partners.'),
  rq(23, 2, 'Section 2', 'Sentence Completion', 'Prevents rivals using your name when ____', ['trading'], 'trading', 'A trademark stops competitors trading under your name.'),
  rq(24, 2, 'Section 2', 'Sentence Completion', 'Check existing names via the ____', ['internet'], 'internet', 'Search the internet to avoid duplicate names.'),
  rq(25, 2, 'Section 2', 'Sentence Completion', 'List all names on official paperwork such as ____', ['invoices'], 'invoices', 'Invoices must carry all partner and business names.'),
  rq(26, 2, 'Section 2', 'Sentence Completion', 'Nominate a partner or appoint an ____', ['agent'], 'agent', 'An agent may handle HMRC filings on your behalf.'),
  rq(27, 2, 'Section 2', 'Sentence Completion', 'Late registration incurs a ____', ['penalty'], 'penalty', 'Missing the 5 October deadline triggers a penalty.'),

  rq(28, 3, 'Section 3', 'Multiple Choice', 'What does the tree metaphor emphasise?', ['c'], 'C', 'It shows the postbus network is central to holding the system together.'),
  rq(29, 3, 'Section 3', 'Multiple Choice', 'Point stated about village bus services?', ['d'], 'D', 'Service frequency reflects local population density.'),
  rq(30, 3, 'Section 3', 'Multiple Choice', 'Original 19th-century use of three-tone horns?', ['a'], 'A', 'Horn blasts told stations how many horses needed feeding.'),
  rq(31, 3, 'Section 3', 'Multiple Choice', 'Point made about postbus drivers?', ['a'], 'A', 'Many voluntarily share commentary on scenery and sights.'),
  rq(32, 3, 'Section 3', 'Multiple Choice', 'Language used in automated announcements?', ['b'], 'B', 'By law it switches to match the current canton.'),
  rq(33, 3, 'Section 3', 'True / False / Not Given', 'Some post-WWI buses began as military vehicles.', ['true'], 'TRUE', 'Swiss Post converted decommissioned military trucks into postbuses.'),
  rq(34, 3, 'Section 3', 'True / False / Not Given', 'Driverless bus numbers rose steadily after 2015.', ['not given'], 'NOT GIVEN', 'Only the 2015 Sion launch is mentioned; growth trend is unstated.'),
  rq(35, 3, 'Section 3', 'True / False / Not Given', 'Passengers must change buses on the longest route.', ['false'], 'FALSE', 'The entire eight-hour route uses a single postbus.'),
  rq(36, 3, 'Section 3', 'True / False / Not Given', 'Extreme weather occurs along the longest route.', ['true'], 'TRUE', 'It spans intense sunshine through heavy snowfalls.'),
  rq(37, 3, 'Section 3', 'True / False / Not Given', 'Part of the longest route has a popular nickname.', ['true'], 'TRUE', "The Gotthard Pass is nicknamed 'the People's Road'."),
  rq(38, 3, 'Section 3', 'True / False / Not Given', 'Experienced bus drivers complete shorter training.', ['false'], 'FALSE', 'Full training applies irrespective of prior driving experience.'),
  rq(39, 3, 'Section 3', 'True / False / Not Given', 'Schoolchildren form the majority of rural riders.', ['not given'], 'NOT GIVEN', 'The text says schoolchildren ride, not that they are the majority.'),
  rq(40, 3, 'Section 3', 'True / False / Not Given', 'Buses transport solely recyclable rubbish.', ['not given'], 'NOT GIVEN', 'Recyclability is never specified in the text.'),
];

export const C14T4_CONTENT: StructuredTestContent = {
  listeningParts: [
    {
      part: 1,
      label: 'Part 1',
      title: 'Enquiry about booking hotel room for event',
      questionRange: [1, 10],
      blocks: [
        {
          type: 'notes',
          title: 'Hotel Event Enquiry',
          instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          sections: [
            {
              heading: 'Rooms',
              items: [
                ['Adelphi Room — seated diners: ', { q: 1, placeholder: 'Number', width: 'sm' }],
                ['Gallery for musicians; potted ', { q: 2, placeholder: 'One word' }, ' on the terrace'],
                ['Terrace overlooks a group of ', { q: 3, placeholder: 'One word' }],
                ['Carlton Room — 110 diners; includes a ', { q: 4, placeholder: 'One word' }, ' and lake view'],
              ],
            },
            {
              heading: 'Options & accommodation',
              items: [
                ['Master of Ceremonies: delivers a ', { q: 5, placeholder: 'One word' }, ' during dinner'],
                ['Provides ', { q: 6, placeholder: 'One word' }, ' if problems occur'],
                ['Stay in hotel rooms or ', { q: 7, placeholder: 'One word' }],
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Hotel facilities availability',
          instruction: 'Choose the correct letter, A, B or C, next to Questions 8–10.',
          options: [
            { key: 'A', label: 'included in cost of hiring room' },
            { key: 'B', label: 'available at extra charge' },
            { key: 'C', label: 'not available' },
          ],
          items: [
            { q: 8, label: 'outdoor swimming pool' },
            { q: 9, label: 'gym' },
            { q: 10, label: 'tennis courts' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Part 2',
      title: 'Excursions and evening entertainment',
      questionRange: [11, 20],
      blocks: [
        {
          type: 'match',
          title: 'Information about excursions',
          instruction: 'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 11–16.',
          options: [
            { key: 'A', label: 'all downhill' },
            { key: 'B', label: 'suitable for beginners' },
            { key: 'C', label: 'only in good weather' },
            { key: 'D', label: 'food included' },
            { key: 'E', label: 'no charge' },
            { key: 'F', label: 'swimming possible' },
            { key: 'G', label: 'fully booked today' },
            { key: 'H', label: 'transport not included' },
          ],
          items: [
            { q: 11, label: 'dolphin watching' },
            { q: 12, label: 'forest walk' },
            { q: 13, label: 'cycle trip' },
            { q: 14, label: 'local craft tour' },
            { q: 15, label: 'observatory trip' },
            { q: 16, label: 'horse riding' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [17, 18],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO details apply to Musical Favourites?',
          options: [
            { key: 'A', label: 'Drinks cost extra.' },
            { key: 'B', label: 'Advance booking is required.' },
            { key: 'C', label: 'Pair tickets get a discount.' },
            { key: 'D', label: 'You can meet the performers.' },
            { key: 'E', label: 'Audience members join the show.' },
          ],
        },
        {
          type: 'choose_two',
          qRange: [19, 20],
          instruction: 'Choose TWO letters, A–E.',
          prompt: 'Which TWO details apply to the Castle Feast?',
          options: [
            { key: 'A', label: 'Dancing follows dinner.' },
            { key: 'B', label: 'A menu choice is offered.' },
            { key: 'C', label: 'Guests wear historic costumes.' },
            { key: 'D', label: 'Cutlery is not used.' },
            { key: 'E', label: 'Horse races entertain guests.' },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Part 3',
      title: "Children's literature course",
      questionRange: [21, 30],
      blocks: [
        {
          type: 'mcq',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              q: 21,
              prompt: "What interests Trevor about children's literature's purpose?",
              options: [
                { key: 'A', label: 'authors may unintentionally teach values' },
                { key: 'B', label: 'stories entertain and educate simultaneously' },
                { key: 'C', label: 'adults expect imitation of characters' },
              ],
            },
            {
              q: 22,
              prompt: 'How did the module influence Trevor?',
              options: [
                { key: 'A', label: 'He reviewed stories read by his niece.' },
                { key: 'B', label: 'He questioned popularity vs quality.' },
                { key: 'C', label: "He began writing children's stories." },
              ],
            },
            {
              q: 23,
              prompt: 'Why does Stephanie like the Pictures module?',
              options: [
                { key: 'A', label: 'She plans to become an illustrator.' },
                { key: 'B', label: 'She recalls childhood illustrations fondly.' },
                { key: 'C', label: 'She ranks pictures above words.' },
              ],
            },
            {
              q: 24,
              prompt: 'What do both students agree about comics?',
              options: [
                { key: 'A', label: 'They are inferior to novels.' },
                { key: 'B', label: 'They can serve a useful purpose.' },
                { key: 'C', label: 'They stifle imagination.' },
              ],
            },
            {
              q: 25,
              prompt: 'What surprised Trevor about books aimed at boys or girls?',
              options: [
                { key: 'A', label: 'how long the divide went unquestioned' },
                { key: 'B', label: 'how few targeted both genders' },
                { key: 'C', label: 'how many crossed over in popularity' },
              ],
            },
          ],
        },
        {
          type: 'match',
          title: 'Comments about classic stories',
          instruction: 'Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
          options: [
            { key: 'A', label: 'translated into many languages' },
            { key: 'B', label: 'hard to read' },
            { key: 'C', label: 'inspired another art form' },
            { key: 'D', label: "outsold the author's other books" },
            { key: 'E', label: 'original title references another book' },
            { key: 'F', label: 'started a new genre' },
            { key: 'G', label: 'unlikely topic' },
          ],
          items: [
            { q: 26, label: "Perrault's fairy tales" },
            { q: 27, label: 'The Swiss Family Robinson' },
            { q: 28, label: 'The Nutcracker and The Mouse King' },
            { q: 29, label: 'The Lord of the Rings' },
            { q: 30, label: 'War Horse' },
          ],
        },
      ],
    },
    {
      part: 4,
      label: 'Part 4',
      title: 'The hunt for sunken settlements and ancient shipwrecks',
      questionRange: [31, 40],
      blocks: [
        {
          type: 'notes',
          title: 'Sunken settlements and ancient shipwrecks',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          sections: [
            {
              heading: 'Atlit-Yam',
              items: [
                ['Semicircle of large stones around a ', { q: 31, placeholder: 'One word' }],
                ['Investigations examined structures, ', { q: 32, placeholder: 'One word' }, ', and human remains'],
              ],
            },
            {
              heading: 'Autonomous Underwater Vehicles (AUVs)',
              items: [
                ['Earlier oil-industry models created seabed ', { q: 33, placeholder: 'One word' }],
                ['Drawbacks: costly and ', { q: 34, placeholder: 'One word' }],
                ['Sicily test wrecks carried architectural parts made of ', { q: 35, placeholder: 'One word' }],
                ['Short-range underwater comms use ', { q: 36, placeholder: 'One word' }],
                ['Data relayed to units with superior ', { q: 37, placeholder: 'One word' }],
              ],
            },
            {
              heading: 'Gulf of Baratti planned study',
              items: [
                ['Ship carrying ', { q: 38, placeholder: 'One word' }, ' supplies; tablets perhaps cleaned ', { q: 39, placeholder: 'One word' }],
                ['Other ships transported olive oil or ', { q: 40, placeholder: 'One word' }],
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
      title: 'Travel wallets & UK rail delays',
      questionRange: [1, 14],
      blocks: [
        {
          type: 'match',
          title: 'Questions 1–8 · The best travel wallets',
          instruction: 'Which wallet (A–G) matches each statement? Letters may be used more than once.',
          options: [
            { key: 'A', label: 'Kipling Travel Doc Holder' },
            { key: 'B', label: 'Lifeventure Mini Wallet' },
            { key: 'C', label: 'Cath Kidston Breton Stripe' },
            { key: 'D', label: "Ted Baker Voyager's" },
            { key: 'E', label: 'Radley Abbey Wallet' },
            { key: 'F', label: 'Gotravel Organiser' },
            { key: 'G', label: 'Gotravel Glo Wallet' },
          ],
          items: [
            { q: 1, label: 'Appeals to buyers preferring natural materials.' },
            { q: 2, label: 'Suitable for carrying outdoors in rain.' },
            { q: 3, label: 'Interior sections labelled in one colour.' },
            { q: 4, label: 'Suited to storing several passports together.' },
            { q: 5, label: 'Includes something for writing.' },
            { q: 6, label: 'Easy to spot inside packed luggage.' },
            { q: 7, label: 'Supplied with a container/bag to store it.' },
            { q: 8, label: 'Designed to stop scanners reading card numbers.' },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 9–14 · UK rail delay compensation',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            { q: 9, text: 'Claim rules differ from one rail company to another.' },
            { q: 10, text: 'Delay Repay pays only if the operator caused the delay.' },
            { q: 11, text: 'Underground and mainline operators pay identical compensation.' },
            { q: 12, text: 'More operators are beginning to pay for non-fault delays.' },
            { q: 13, text: 'Older schemes may refuse claims for strike delays.' },
            { q: 14, text: 'Vouchers may be issued if travellers do not ask for cash.' },
          ],
        },
      ],
    },
    {
      part: 2,
      label: 'Section 2',
      title: 'Catering vacancy & UK partnerships',
      questionRange: [15, 27],
      blocks: [
        {
          type: 'notes',
          title: 'Questions 15–19 · Food preparation assistant',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          sections: [
            {
              items: [
                ['Restaurant location: inside a ', { q: 15, placeholder: 'One word' }],
                ['Must enjoy working as part of a ', { q: 16, placeholder: 'One word' }],
                ['High standards of ', { q: 17, placeholder: 'One word' }, ' and quality'],
                ['Learn the food ', { q: 18, placeholder: 'One word' }, ' system'],
                ['Weekly working hours are not ', { q: 19, placeholder: 'One word' }],
              ],
            },
          ],
        },
        {
          type: 'sentences',
          title: 'Questions 20–27 · UK business partnerships',
          instruction: 'Choose ONE WORD ONLY from the text for each answer.',
          items: [
            { q: 20, segments: ['Lacks a separate legal ', { q: 20, placeholder: 'One word' }, '.'] },
            { q: 21, segments: ['Partners personally cover unpaid ', { q: 21, placeholder: 'One word' }, '.'] },
            { q: 22, segments: ['Business ', { q: 22, placeholder: 'One word' }, ' are shared among partners.'] },
            { q: 23, segments: ['Trademarking stops rivals using your name while ', { q: 23, placeholder: 'One word' }, '.'] },
            { q: 24, segments: ['Search the ', { q: 24, placeholder: 'One word' }, ' to check name availability.'] },
            { q: 25, segments: ['Names must appear on official documents like ', { q: 25, placeholder: 'One word' }, '.'] },
            { q: 26, segments: ['Appoint a nominated partner or an ', { q: 26, placeholder: 'One word' }, ' for HMRC.'] },
            { q: 27, segments: ['Missing the registration deadline risks a ', { q: 27, placeholder: 'One word' }, '.'] },
          ],
        },
      ],
    },
    {
      part: 3,
      label: 'Section 3',
      title: 'The role of the Swiss Postbus',
      questionRange: [28, 40],
      blocks: [
        {
          type: 'mcq',
          title: 'Questions 28–32',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              q: 28,
              prompt: 'Comparing Swiss transit to a tree highlights',
              options: [
                { key: 'A', label: 'the physical size of the fleet.' },
                { key: 'B', label: 'competition among operators.' },
                { key: 'C', label: 'how vital the postbus network is.' },
                { key: 'D', label: 'threats facing regional coaches.' },
              ],
            },
            {
              q: 29,
              prompt: 'What does paragraph 2 state about bus services?',
              options: [
                { key: 'A', label: 'Villages request extra buses every four years.' },
                { key: 'B', label: 'New routes open whenever populations grow.' },
                { key: 'C', label: 'Timetables shift routinely every four years.' },
                { key: 'D', label: 'Service frequency depends on local population density.' },
              ],
            },
            {
              q: 30,
              prompt: 'What did three-tone horns originally signal?',
              options: [
                { key: 'A', label: 'how many horses needed feeding' },
                { key: 'B', label: 'duration of the station stop' },
                { key: 'C', label: 'meals needed by passengers' },
                { key: 'D', label: 'estimated arrival time' },
              ],
            },
            {
              q: 31,
              prompt: 'What point is made about postbus drivers?',
              options: [
                { key: 'A', label: 'Many voluntarily tell riders about local sights.' },
                { key: 'B', label: 'Most take pride in remote mountain routes.' },
                { key: 'C', label: 'Job rules compel tour-guide commentary.' },
                { key: 'D', label: 'Drivers may not stop for photos.' },
              ],
            },
            {
              q: 32,
              prompt: 'Which rule governs automated announcements?',
              options: [
                { key: 'A', label: 'Language follows the route starting point.' },
                { key: 'B', label: 'Language matches the current canton.' },
                { key: 'C', label: 'All four languages always play.' },
                { key: 'D', label: 'Language follows the final destination.' },
              ],
            },
          ],
        },
        {
          type: 'tfng',
          title: 'Questions 33–40',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN.',
          questions: [
            { q: 33, text: 'Some post-WWI postbuses began as military vehicles.' },
            { q: 34, text: 'Driverless bus numbers rose steadily following 2015.' },
            { q: 35, text: 'Passengers must switch buses on the longest route.' },
            { q: 36, text: 'Severe weather can occur along the longest route.' },
            { q: 37, text: 'Part of the longest route carries a widely used nickname.' },
            { q: 38, text: 'Prior bus experience shortens driver training.' },
            { q: 39, text: 'Schoolchildren form most passengers in small villages.' },
            { q: 40, text: 'Buses collect only recyclable rubbish.' },
          ],
        },
      ],
    },
  ],
  writing: {
    bookLabel: 'Cambridge IELTS 14 GT · Test 4',
    task1: {
      title: 'Writing Task 1',
      timeMinutes: 20,
      minWords: 150,
      prompt:
        'You recently attended a concert and were impressed by one of the singers, and you would like to share your thoughts with him.',
      instructionLead: 'Write a letter to the singer. In your letter:',
      bullets: [
        'say how you feel about his performance',
        'give details of your musical activities',
        'explain how you would like him to help you with your musical activities',
      ],
      salutation: 'Dear ...,',
      placeholder: 'Dear ...,\n\nI attended your concert last weekend and wanted to let you know how much I enjoyed your performance...',
    },
    task2: {
      title: 'Writing Task 2',
      timeMinutes: 40,
      minWords: 250,
      prompt:
        'Many people work long hours, leaving very little time for leisure activities.\n\nDoes this situation have more advantages or more disadvantages?',
      placeholder: 'In many modern economies, long working hours have steadily squeezed the time available for rest and hobbies...',
    },
  },
};
