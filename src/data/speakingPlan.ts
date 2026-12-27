import { TestId } from '../types/exam';

export type SpeakingPlanPhase =
  | 'People Themes'
  | 'Places & Events'
  | 'Objects & Media'
  | 'Skills & Solutions';

export interface SpeakingPlanTask {
  id: string;
  label: string;
  duration: string;
}

export interface SpeakingCueCardMapping {
  cueCard: string;
  angle: string;
}

export interface SpeakingPlanDay {
  day: number;
  phase: SpeakingPlanPhase;
  themeTitle: string;
  shortTitle: string;
  summary: string;
  masterIdeaPrompt: string;
  noteChecklist: string[];
  cueCardMappings: SpeakingCueCardMapping[];
  exampleSnippet: string;
  comboTip: string;
  speakingTip: string;
  notePlaceholder: string;
  tasks: SpeakingPlanTask[];
}

export interface CambridgeSpeakingExamLink {
  testId: TestId;
  shortTitle: string;
  book: 'Cambridge IELTS 14' | 'Cambridge IELTS 15' | 'Cambridge IELTS 16' | 'Cambridge IELTS 17';
  title: string;
  primaryDay: number;
  linkedDays: number[];
  part1Topic: string;
  part1Questions: string[];
  part2Title: string;
  part2Bullets: string[];
  part3Topic: string;
  part3Questions: string[];
  bridgeTip: string;
}

export const CAMBRIDGE_SPEAKING_LINKS: CambridgeSpeakingExamLink[] = [
  // Cambridge IELTS 14
  {
    testId: 'c14t1',
    shortTitle: 'I14 T1',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 · Test 1',
    primaryDay: 7,
    linkedDays: [7, 8],
    part1Topic: 'Future Plans & English',
    part1Questions: [
      'What kind of job or field do you hope to work in over the coming years?',
      'How useful do you expect English to be in your career or daily life?',
      'Are there any places you plan to travel to in the near future?',
      'In what ways do you think your daily life might change over the next five years?',
    ],
    part2Title: 'Describe a book that you enjoyed reading because it made you think carefully.',
    part2Bullets: [
      'What the book was and what topic it covered',
      'Why you decided to pick it up and read it',
      'What ideas or questions it made you reflect on',
      'And explain why you enjoyed reading it so much.',
    ],
    part3Topic: "Children's Reading & E-Books vs Print",
    part3Questions: [
      'What kinds of books are most popular with children in your country today?',
      'Why is it valuable for parents to read aloud to young children?',
      'Do you think electronic books will ever replace printed books completely?',
    ],
    bridgeTip:
      'Use your Day 7 anchor book straight away — highlight one thought-provoking chapter instead of summarizing the entire plot.',
  },
  {
    testId: 'c14t2',
    shortTitle: 'I14 T2',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 · Test 2',
    primaryDay: 5,
    linkedDays: [5, 6],
    part1Topic: 'Social Media',
    part1Questions: [
      'Which social media platforms do you check most often?',
      'Roughly how much time do you spend on social media on a typical day?',
      'What kinds of updates or details do you feel comfortable sharing online?',
      'Is there anything about social media that you find frustrating?',
    ],
    part2Title: 'Describe something you bought for your home that you really liked.',
    part2Bullets: [
      'What item you bought',
      'When and where you purchased it',
      'Why you chose that particular item',
      'And explain why you like having it at home.',
    ],
    part3Topic: 'Home Design & Future Housing',
    part3Questions: [
      'Why do many people enjoy spending money decorating or upgrading their homes?',
      'What are the main pros and cons of living in an apartment versus a house?',
      'How do people’s housing priorities tend to change as they get older?',
    ],
    bridgeTip:
      'Connect your Day 6 device (a smart speaker, lamp, or monitor for home) or pair it with a Day 5 family/housewarming gift.',
  },
  {
    testId: 'c14t3',
    shortTitle: 'I14 T3',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 · Test 3',
    primaryDay: 3,
    linkedDays: [3, 8, 10],
    part1Topic: 'Neighbours',
    part1Questions: [
      'How often do you chat with or see the people who live near you?',
      'Have you ever invited neighbours into your home or shared a meal?',
      'What qualities do you think make someone a good neighbour?',
      'Have your neighbours ever helped you out with a small problem?',
    ],
    part2Title: 'Describe a demanding task you managed to complete at work or in your studies.',
    part2Bullets: [
      'What the task or assignment was',
      'Why it felt particularly difficult at the time',
      'How you approached and worked through it',
      'And explain how you felt once you finished it successfully.',
    ],
    part3Topic: 'Challenging Careers & Motivation',
    part3Questions: [
      'What types of jobs do people in your country generally consider the hardest?',
      'Why are some people drawn to high-pressure or demanding professions?',
      'Should the most difficult jobs always receive the highest salaries?',
    ],
    bridgeTip:
      'Reuse your Day 3 school/college achievement story or your Day 10 presentation computer-crash rescue.',
  },
  {
    testId: 'c14t4',
    shortTitle: 'I14 T4',
    book: 'Cambridge IELTS 14',
    title: 'Cambridge IELTS 14 · Test 4',
    primaryDay: 6,
    linkedDays: [6, 9],
    part1Topic: 'Your Neighbourhood',
    part1Questions: [
      'What do you like most about the neighbourhood you live in now?',
      'What local activities or facilities can people enjoy in your area?',
      'If you could add one new facility nearby, what would it be?',
      'Would you consider moving to a different part of town in the future?',
    ],
    part2Title: 'Describe an online store or website where you purchased something.',
    part2Bullets: [
      'Which website or app you used',
      'What item you ordered from it',
      'How pleased you were with the product when it arrived',
      'And explain what you liked or disliked about using that website.',
    ],
    part3Topic: 'Online Shopping & High-Street Retail',
    part3Questions: [
      'What kinds of items do shoppers in your country buy online most frequently?',
      'What drawbacks of online shopping still push people towards physical stores?',
      'How might traditional high-street shops stay competitive in the future?',
    ],
    bridgeTip:
      'Use your Day 6 phone/laptop story ("I bought accessories or my device through this website") + your Day 9 local neighbourhood notes for Part 1.',
  },

  // Cambridge IELTS 15
  {
    testId: 'test1',
    shortTitle: 'I15 T1',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 · Test 1',
    primaryDay: 4,
    linkedDays: [4, 2],
    part1Topic: 'Emails & Digital Messages',
    part1Questions: [
      'What types of emails do you usually receive for work or study?',
      'When contacting friends, do you prefer messaging, calling, or emailing?',
      'Do you normally reply to messages straight away, or wait until later?',
      'How do you feel about receiving promotional or advertising emails?',
    ],
    part2Title: 'Describe a hotel that you know or have stayed in.',
    part2Bullets: [
      'Where the hotel is located',
      'What the building and rooms look like',
      'What facilities or services it offers guests',
      'And explain whether you think it is a good place to stay.',
    ],
    part3Topic: 'Hotels & Holiday Accommodation',
    part3Questions: [
      'What features matter most to travellers when picking a hotel?',
      'How have booking apps changed the way people choose holiday accommodation?',
      'Why do some tourists prefer staying in guesthouses or rentals rather than large hotels?',
    ],
    bridgeTip:
      'Drop straight into your Day 4 travel sheet — tell the story of searching online for a hotel during your mountain trip and how comfortable it turned out.',
  },
  {
    testId: 'test2',
    shortTitle: 'I15 T2',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 · Test 2',
    primaryDay: 6,
    linkedDays: [6, 8],
    part1Topic: 'Languages',
    part1Questions: [
      'How many languages are you able to speak or understand?',
      'What do you remember about studying a second language at school?',
      'How helpful will strong English skills be for your future plans?',
      'Which language do you think would be hardest for you to learn, and why?',
    ],
    part2Title: 'Describe a website you used to buy an item online.',
    part2Bullets: [
      'What website you visited',
      'What product you purchased there',
      'Whether the item met your expectations',
      'And explain what made the website enjoyable or inconvenient to use.',
    ],
    part3Topic: 'Online Shopping & Consumer Habits',
    part3Questions: [
      'Why has online shopping grown so rapidly compared with a decade ago?',
      'Why do many shoppers keep buying items they rarely end up using?',
      'Do the conveniences of a consumer-driven society outweigh its downsides?',
    ],
    bridgeTip:
      'Use Day 8 (learning English) for Part 1, then talk about ordering your Day 6 phone/laptop gear or a Day 5 wedding/birthday gift online.',
  },
  {
    testId: 'test3',
    shortTitle: 'I15 T3',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 · Test 3',
    primaryDay: 1,
    linkedDays: [1, 2],
    part1Topic: 'Swimming',
    part1Questions: [
      'Did you learn how to swim when you were growing up?',
      'How regularly do you go swimming nowadays?',
      'What swimming pools or natural places to swim exist near your home?',
      'Do you prefer swimming indoors or outdoors, and why?',
    ],
    part2Title: 'Describe a well-known business leader or entrepreneur you know about.',
    part2Bullets: [
      'Who this person is',
      'What kind of company or industry they work in',
      'What you know about their journey and achievements',
      'And explain your opinion of this business person.',
    ],
    part3Topic: 'Fame, Wealth & Public Influence',
    part3Questions: [
      'Which types of people tend to become famous in your country today?',
      'Why do so many young people dream about achieving fame?',
      'How can well-known figures use their public platform to benefit society?',
    ],
    bridgeTip:
      'Frame a respected entrepreneur using the exact Day 1 achievement traits you prepared ("built a business through patience, discipline, and helping others").',
  },
  {
    testId: 'test4',
    shortTitle: 'I15 T4',
    book: 'Cambridge IELTS 15',
    title: 'Cambridge IELTS 15 · Test 4',
    primaryDay: 4,
    linkedDays: [4, 7, 10],
    part1Topic: 'Daily Routine & Evenings',
    part1Questions: [
      'How do you usually spend your weekday evenings?',
      'What part of the day do you feel most energetic or focused?',
      'Do you tend to stick to the same daily schedule or vary it?',
      'What is one thing you would like to change about your daily routine?',
    ],
    part2Title: 'Describe a memorable journey you made (or an engaging science show you watched).',
    part2Bullets: [
      'Where you went (or what the programme was about)',
      'How you travelled and who was with you (or when you watched it)',
      'What stood out during the experience',
      'And explain why it left such a strong memory.',
    ],
    part3Topic: 'Long-Distance Travel & Curiosity',
    part3Questions: [
      'Why do some people prefer slow overland journeys instead of flying?',
      'How has modern technology changed the way people plan trips or learn about science?',
      'What do people gain from experiencing unfamiliar environments?',
    ],
    bridgeTip:
      'Cover the General Training journey prompt directly with Day 4 (road trip + delay), or answer the Academic science-show variant using your Day 7 documentary/series notes.',
  },

  // Cambridge IELTS 16
  {
    testId: 'c16t1',
    shortTitle: 'I16 T1',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 · Test 1',
    primaryDay: 4,
    linkedDays: [4, 9],
    part1Topic: 'Work & Studies',
    part1Questions: [
      'Do you currently work or are you studying?',
      'What part of your job or course do you enjoy the most?',
      'What are the people you work or study with like?',
      'Is there anything about your schedule you would like to adjust?',
    ],
    part2Title: 'Describe a tourist attraction you visited and really enjoyed.',
    part2Bullets: [
      'What the attraction is and where it is located',
      'When and why you decided to visit it',
      'What you saw and did while you were there',
      'And explain why you enjoyed visiting that place.',
    ],
    part3Topic: 'Tourism & Famous Landmarks',
    part3Questions: [
      'Why do certain tourist attractions become far more crowded than equally interesting sites?',
      'How does international tourism affect local communities economically and culturally?',
      'Should governments limit visitor numbers at fragile heritage sites?',
    ],
    bridgeTip:
      'Plug in your Day 4 scenic mountain spot or your Day 9 historical hometown landmark — both match every bullet point seamlessly.',
  },
  {
    testId: 'c16t2',
    shortTitle: 'I16 T2',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 · Test 2',
    primaryDay: 6,
    linkedDays: [6, 4],
    part1Topic: 'Flowers & Plants',
    part1Questions: [
      'Do you have a favourite kind of flower or indoor plant?',
      'Are there many parks, gardens, or plants near where you live?',
      'Have you ever tried growing plants or herbs at home?',
      'On what occasions do people in your country usually give flowers?',
    ],
    part2Title: 'Describe a review you read online about a product or service.',
    part2Bullets: [
      'Where you came across the review',
      'What product or service it described',
      'What useful details the reviewer included',
      'And explain what decision you made after reading it.',
    ],
    part3Topic: 'Customer Reviews & Service Quality',
    part3Questions: [
      'Why do shoppers rely so heavily on reviews written by strangers?',
      'How can consumers tell the difference between genuine feedback and fake reviews?',
      'What is the best way for companies to respond to public complaints?',
    ],
    bridgeTip:
      'Blend Day 4 + Day 6: either reading reviews before booking your Day 4 trip hotel or comparing reviews before buying your Day 6 phone/laptop!',
  },
  {
    testId: 'c16t3',
    shortTitle: 'I16 T3',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 · Test 3',
    primaryDay: 5,
    linkedDays: [5, 6],
    part1Topic: 'Summer & Warm Weather',
    part1Questions: [
      'Is summer your favourite season of the year? Why or why not?',
      'What activities do you usually enjoy when the weather is warm?',
      'Do you prefer spending summer holidays in a busy city or in nature?',
      'How have your summer habits changed since childhood?',
    ],
    part2Title: 'Describe a luxury or high-end item you would love to own one day.',
    part2Bullets: [
      'What the item is',
      'Where you first saw or heard about it',
      'Why you would like to own it in the future',
      'And explain why it is considered a luxury item.',
    ],
    part3Topic: 'Wealth, Luxury & Money',
    part3Questions: [
      'Why do some people prefer buying expensive brands even when cheaper alternatives work well?',
      'Does earning more money automatically make someone happier?',
      'What responsibilities, if any, do wealthy individuals have towards society?',
    ],
    bridgeTip:
      'Use your Day 6 flagship laptop/phone (or a luxury watch/car gifted at a Day 5 milestone) and explain its craftsmanship and daily usefulness.',
  },
  {
    testId: 'c16t4',
    shortTitle: 'I16 T4',
    book: 'Cambridge IELTS 16',
    title: 'Cambridge IELTS 16 · Test 4',
    primaryDay: 6,
    linkedDays: [6, 8],
    part1Topic: 'Fast Food & Quick Meals',
    part1Questions: [
      'How often do you eat fast food or takeaway meals?',
      'Are fast-food restaurants very common in your neighbourhood?',
      'Do you ever use a microwave or quick appliances to prepare food?',
      'When are people most likely to choose fast food instead of home cooking?',
    ],
    part2Title: 'Describe a piece of technology or app you decided to stop using.',
    part2Bullets: [
      'What the device, app, or software was',
      'When and why you originally started using it',
      'Why you eventually decided to give it up',
      'And explain how you feel now about stopping.',
    ],
    part3Topic: 'Games & Technology in Education',
    part3Questions: [
      'Why do video and mobile games appeal to so many age groups today?',
      'Should there be stricter age limits or screen-time rules on gaming?',
      'Could digital tools and AI ever replace classroom teachers completely?',
    ],
    bridgeTip:
      'Flip your Day 6 phone/laptop sheet: describe deleting a distracting social/gaming app on your phone so you could focus on Day 8 skills (English/gym).',
  },

  // Cambridge IELTS 17
  {
    testId: 'c17t1',
    shortTitle: 'I17 T1',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 · Test 1',
    primaryDay: 9,
    linkedDays: [9, 1, 3],
    part1Topic: 'History',
    part1Questions: [
      'Did you enjoy history classes when you were at school?',
      'Do you ever watch documentaries or TV shows about historical events?',
      'Is there a particular era of history you find especially fascinating?',
      'How important is it for young people to learn local history?',
    ],
    part2Title: 'Describe the neighbourhood where you lived as a child.',
    part2Bullets: [
      'Where in your town or city that neighbourhood was',
      'What kind of people lived around you',
      'What daily life felt like growing up there',
      'And explain whether you would like to live there again in the future.',
    ],
    part3Topic: 'Neighbours & Local City Facilities',
    part3Questions: [
      'Do people today know their neighbours as well as earlier generations did?',
      'Which public facilities make a residential neighbourhood truly liveable?',
      'Do people prefer shopping in small local stores or large city-centre malls?',
    ],
    bridgeTip:
      'Walk straight through your Day 9 hometown sheet — mention the local park, market, and your Day 1–3 family/school memories nearby.',
  },
  {
    testId: 'c17t2',
    shortTitle: 'I17 T2',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 · Test 2',
    primaryDay: 9,
    linkedDays: [9, 4, 7],
    part1Topic: 'Reading & Books',
    part1Questions: [
      'Did you have a favourite book when you were younger?',
      'How much reading do you currently do for work or study?',
      'What genres do you like reading simply for pleasure?',
      'Do you prefer reading newspapers and magazines on paper or online?',
    ],
    part2Title: 'Describe a major city you would like to visit in the future.',
    part2Bullets: [
      'Which city you want to travel to',
      'How you would get there',
      'What sights, food, or activities you plan to experience',
      'And explain why that city appeals to you so much.',
    ],
    part3Topic: 'City Living & Urban Travel',
    part3Questions: [
      'What attracts millions of tourists to the world’s largest cities every year?',
      'What challenges do fast-growing cities face around housing and transit?',
      'Is a big city better for young professionals than for families with children?',
    ],
    bridgeTip:
      'Contrast your Day 9 hometown with the city you want to visit (using your Day 4 travel planning checklist) and keep Day 7 book notes handy for Part 1.',
  },
  {
    testId: 'c17t3',
    shortTitle: 'I17 T3',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 · Test 3',
    primaryDay: 9,
    linkedDays: [9, 3],
    part1Topic: 'Drinks & Hospitality',
    part1Questions: [
      'What do you usually like to drink with your evening meal?',
      'What drinks do people in your country normally offer guests?',
      'How often do you buy coffee, tea, or cold drinks outside?',
      'Are there any traditional drinks from your culture visitors should try?',
    ],
    part2Title: 'Describe a monument, statue, or sculpture that you like.',
    part2Bullets: [
      'What the monument represents',
      'Where it is situated',
      'What it looks like in appearance and size',
      'And explain why you find it impressive or meaningful.',
    ],
    part3Topic: 'Monuments, Architecture & Public Spaces',
    part3Questions: [
      'Why do cities spend public money building monuments and statues?',
      'Is it better to preserve historic buildings or replace them with modern ones?',
      'How do public squares and art change the atmosphere of a city?',
    ],
    bridgeTip:
      'Use the historical building / landmark from your Day 9 hometown sheet (or a memorable square visited near your Day 3 college).',
  },
  {
    testId: 'c17t4',
    shortTitle: 'I17 T4',
    book: 'Cambridge IELTS 17',
    title: 'Cambridge IELTS 17 · Test 4',
    primaryDay: 10,
    linkedDays: [10, 3, 4],
    part1Topic: 'Maps & Navigation',
    part1Questions: [
      'Do you ever find yourself using a map in daily life?',
      'Are you better at reading digital maps or traditional paper maps?',
      'Have you ever asked a stranger for directions when lost?',
      'Why do some people still enjoy collecting or keeping paper maps when travelling?',
    ],
    part2Title: 'Describe an occasion when you had to finish something in a hurry.',
    part2Bullets: [
      'What task or situation you had to handle quickly',
      'Why there was sudden time pressure',
      'How well you managed to complete it',
      'And explain how you felt during and after the rush.',
    ],
    part3Topic: 'Time Pressure & Planning Ahead',
    part3Questions: [
      'Why do people often end up rushing even when they know a deadline in advance?',
      'Do some individuals genuinely perform better under tight pressure?',
      'How has modern instant communication made daily schedules feel faster?',
    ],
    bridgeTip:
      'Use either Day 10 story seamlessly: fixing a frozen computer 10 minutes before a team presentation, or repairing/arranging transport when a car broke down on a trip.',
  },
];

export const SPEAKING_10_DAY_PLAN: SpeakingPlanDay[] = [
  {
    day: 1,
    phase: 'People Themes',
    themeTitle: 'Family Member Master Story',
    shortTitle: 'Family Member',
    summary:
      'Pick one close family member (for example, your father or mother) so you never waste your 1-minute prep time searching for a person in the exam.',
    masterIdeaPrompt:
      'Choose a family member you spend a lot of time with and know deeply — good traits, flaws, and one standout achievement.',
    noteChecklist: [
      'Who they are, their role/business, and how you spend time together',
      '3–4 strong positive qualities (e.g., genuine, patient, hard-working)',
      '1–2 realistic weak points or habits to sound natural, not scripted',
      'One memorable skill or lesson they taught you (e.g., driving)',
      'One big life achievement or turning point you admire about them',
    ],
    cueCardMappings: [
      { cueCard: 'A helpful person', angle: 'Genuine person who helps anyone at any time.' },
      { cueCard: 'Someone you admire', angle: 'Focus on their character, consistency, and values.' },
      { cueCard: 'An intelligent person', angle: 'Show how they solve real-life problems smartly.' },
      { cueCard: 'A successful person', angle: 'Describe what they built (e.g., a business or career).' },
      { cueCard: 'Someone who taught you something', angle: 'Tell the story of learning a practical skill like driving.' },
      { cueCard: 'Someone you spend time with', angle: 'Describe your shared daily routines and conversations.' },
    ],
    exampleSnippet:
      'Example anchor: "I would like to talk about my father. He is a genuine person who helps anyone whenever they need support, built his own business from scratch, and taught me how to drive."',
    comboTip:
      'Whenever a cue card asks for ANY person, check this family member sheet first — you can instantly recall specific memories instead of inventing a mediocre stranger.',
    speakingTip:
      'Students lose marks by spending the full 1-minute prep just picking a person. Pre-building this sheet frees your prep time to organize better vocabulary.',
    notePlaceholder:
      'Who is your family anchor? List 3 good traits, 1 flaw, 1 skill they taught you, and 1 proud achievement...',
    tasks: [
      { id: 'sp_d1_pick', label: 'Choose your main family member and write their background in the notebook below', duration: '10 min' },
      { id: 'sp_d1_traits', label: 'List good qualities, bad qualities, and extraordinary things about them', duration: '10 min' },
      { id: 'sp_d1_map', label: 'Practice framing all 6 person cue cards using this single family member', duration: '15 min' },
      { id: 'sp_d1_speak', label: 'Practice Cambridge I15 T3 ("business leader") or "Someone you admire" aloud for 2 min', duration: '10 min' },
      { id: 'sp_d1_reread', label: 'Re-read your Day 1 sheet twice so it pops into mind immediately', duration: '5 min' },
    ],
  },
  {
    day: 2,
    phase: 'People Themes',
    themeTitle: 'Best Friend Master Story',
    shortTitle: 'Best Friend',
    summary:
      'Build a second flexible person sheet around a best friend — ideal for lighthearted, social, or creative cue cards that fit a peer better than a parent.',
    masterIdeaPrompt:
      'Write down your friend’s personality, sense of humour, honesty, energy, and one funny or motivating memory together.',
    noteChecklist: [
      'How you met and how long you have known each other',
      'Funny habits, jokes, or moments that make people laugh',
      'Why they are trustworthy, creative, or motivating',
      'Good and imperfect qualities so your description feels real',
      'Topics you enjoy talking about together for hours',
    ],
    cueCardMappings: [
      { cueCard: 'A funny person', angle: 'Share one quick moment where they made everyone laugh.' },
      { cueCard: 'An honest person', angle: 'Describe a time they gave you straightforward advice.' },
      { cueCard: 'Someone who motivated you', angle: 'Talk about how they pushed you when you felt stuck.' },
      { cueCard: 'A creative person', angle: 'Highlight a clever idea, project, or hobby of theirs.' },
      { cueCard: 'Someone you met recently', angle: 'Remember: IELTS tests English, not fact-checking — adapt freely!' },
      { cueCard: 'Someone you enjoy talking to', angle: 'Describe your favourite hangouts and easy conversations.' },
    ],
    exampleSnippet:
      'Reminder: "You do not have to be 100% factual in the exam. Nobody fact-checks your story — adapt your best friend’s traits freely to stay fluent and confident."',
    comboTip:
      'Having both a Family Member (Day 1) and a Best Friend (Day 2) lets you answer almost every person-based cue card with zero hesitation.',
    speakingTip:
      'If a cue card says "someone you met recently", you can still reuse your best friend’s personality and story structure — just shift the timeline naturally.',
    notePlaceholder:
      'Friend’s name/profile, funny habit, creative talent, motivating moment, and favourite topic you discuss...',
    tasks: [
      { id: 'sp_d2_profile', label: 'Write down your best friend’s good, bad, and standout traits', duration: '10 min' },
      { id: 'sp_d2_stories', label: 'Add 1 funny moment and 1 motivating moment you can retell easily', duration: '10 min' },
      { id: 'sp_d2_map', label: 'Brainstorm a 30-second opening for all 6 friend cue cards above', duration: '15 min' },
      { id: 'sp_d2_speak', label: 'Speak aloud for 2 minutes on "A creative or honest person"', duration: '10 min' },
      { id: 'sp_d2_review', label: 'Quickly re-read Day 1 + Day 2 sheets together', duration: '5 min' },
    ],
  },
  {
    day: 3,
    phase: 'Places & Events',
    themeTitle: 'School or College Master Story',
    shortTitle: 'School / College',
    summary:
      'Your school or college is a goldmine of memories — one prepared page can flexibly cover places, competitions, rules, teachers, celebrations, and achievements.',
    masterIdeaPrompt:
      'Capture the campus building plus 5 quick mini-stories: an event, a competition, a rule, a teacher, and something you achieved or learned.',
    noteChecklist: [
      'A memorable place on campus (playground, library, auditorium, canteen)',
      'One competition you joined (reusable for joined, won, OR lost!)',
      'One school celebration or cultural event',
      'One strict rule (reusable for disliked, followed, broke, or want changed!)',
      'A favourite teacher (or one you disliked) and what they taught you',
      'One personal achievement and one lasting lesson from those years',
    ],
    cueCardMappings: [
      { cueCard: 'A memorable place', angle: 'Describe your school/college campus and daily atmosphere.' },
      { cueCard: 'A competition (took part / won / lost)', angle: 'Keep one competition story and just tweak the ending.' },
      { cueCard: 'An event or celebration', angle: 'Describe an annual day, sports meet, or farewell event.' },
      { cueCard: 'A rule (disliked / followed / broke / change)', angle: 'Pick one classic rule (uniform, phones, attendance) and adapt the angle.' },
      { cueCard: 'A favourite (or disliked) teacher', angle: 'Reuse their teaching style and a classroom memory.' },
      { cueCard: 'An achievement / something learned', angle: 'Highlight the proudest milestone from school or college.' },
    ],
    exampleSnippet:
      'Smart reuse: One competition memory covers three separate prompts — "took part in", "won", and "could not win" — simply by changing the final outcome sentence.',
    comboTip:
      'School stories also blend neatly with Day 2 (your best friend was on your team!) and Day 10 (a tech problem before a school presentation!).',
    speakingTip:
      'Note down exact past-tense verbs for each mini-story (participated, encouraged, enforced, realized) to boost your grammar score effortlessly.',
    notePlaceholder:
      'Campus place, 1 competition, 1 celebration, 1 school rule, 1 teacher, and 1 achievement/lesson learned...',
    tasks: [
      { id: 'sp_d3_campus', label: 'Describe your school/college place and one celebration in the notebook', duration: '10 min' },
      { id: 'sp_d3_comp', label: 'Draft one reusable competition story (adaptable to win or lose)', duration: '10 min' },
      { id: 'sp_d3_rule', label: 'Draft one school rule and note why you followed, broke, or disliked it', duration: '10 min' },
      { id: 'sp_d3_teacher', label: 'Write quick bullet points on a teacher, an achievement, and a lesson', duration: '10 min' },
      { id: 'sp_d3_speak', label: 'Practice Cambridge I14 T3 ("demanding task in your studies") for 2 min aloud', duration: '10 min' },
    ],
  },
  {
    day: 4,
    phase: 'Places & Events',
    themeTitle: 'One Trip / Travel Experience',
    shortTitle: 'Travel Trip',
    summary:
      'Prepare one vivid trip — such as a road trip to the mountains — and reuse the journey, scenic spot, hotel stay, difficulties, and company across travel prompts.',
    masterIdeaPrompt:
      'Pick one specific destination (e.g., Ladakh or another mountain/city trip) and break it into place, journey, hotel, difficulties, and highlight.',
    noteChecklist: [
      'Exact destination chosen (mountains, coastal town, or memorable city)',
      'One breathtaking scenic spot you visited there',
      'How you travelled and what happened during the journey',
      'One hotel/stay detail (e.g., struggled to find one, searched Google, loved it)',
      'One adventure or minor challenge you faced with friends',
      'Why the nature/scenery and holiday left a lasting impression',
    ],
    cueCardMappings: [
      { cueCard: 'A beautiful place', angle: 'Zoom in on the landscapes, air, and quiet mountain views.' },
      { cueCard: 'A long journey / road trip', angle: 'Tell the story from departure through stops to arrival.' },
      { cueCard: 'A hotel you stayed in', angle: 'Describe finding it online after struggling and how great it was.' },
      { cueCard: 'An adventure', angle: 'Focus on rough roads, weather, or thrilling outdoor moments.' },
      { cueCard: 'A holiday / vacation', angle: 'Frame it as a refreshing 10-day break with friends.' },
      { cueCard: 'An interesting experience / nature', angle: 'Mix the small obstacles with how rewarding nature felt.' },
    ],
    exampleSnippet:
      'Example anchor: "During a 10-day mountain trip to Ladakh, we struggled to find a hotel until searching online led us to an amazing property surrounded by unbelievable scenery."',
    comboTip:
      'Combine with Day 10: a car breakdown or detour during your mountain road trip instantly answers "a delayed journey" or "a problem you solved"!',
    speakingTip:
      'Collect 4–5 vivid scenery words (scenic, breathtaking, winding roads, peaceful, unforgettable) to make this single trip sound rich every time.',
    notePlaceholder:
      'Destination, scenic spot, journey details, hotel discovery story, holiday length, and one challenge/adventure...',
    tasks: [
      { id: 'sp_d4_dest', label: 'Choose one concrete trip destination and describe the main scenic spot', duration: '10 min' },
      { id: 'sp_d4_journey', label: 'Outline the journey, how you travelled, and the hotel story', duration: '10 min' },
      { id: 'sp_d4_twist', label: 'Add one small difficulty or adventure that made it memorable', duration: '10 min' },
      { id: 'sp_d4_speak', label: 'Practice Cambridge I15 T1 ("a hotel"), I16 T1 ("tourist attraction"), or I15 T4 ("journey")', duration: '10 min' },
      { id: 'sp_d4_review', label: 'Re-read Day 1–4 sheets in 5 minutes', duration: '5 min' },
    ],
  },
  {
    day: 5,
    phase: 'Places & Events',
    themeTitle: 'Celebrations, Weddings & Events',
    shortTitle: 'Celebrations',
    summary:
      'One prepared birthday party, wedding (e.g., your brother’s or friend’s marriage), or traditional festival easily handles events, gatherings, rituals, and gift cue cards.',
    masterIdeaPrompt:
      'Choose one lively celebration with clear details about who attended, traditions/rituals, food, atmosphere, and a gift involved.',
    noteChecklist: [
      'Event type (birthday party, brother’s/friend’s wedding, or traditional festival)',
      'Who organized it, where it took place, and which family/friends attended',
      'Traditional rituals, music, outfits, and food served',
      'A gift you received (e.g., on your birthday) OR gave (e.g., at a wedding)',
      'Why it felt auspicious, joyful, and unforgettable',
    ],
    cueCardMappings: [
      { cueCard: 'A happy event you attended', angle: 'Highlight the laughter, music, and people reuniting.' },
      { cueCard: 'A family gathering', angle: 'Frame it as your brother’s marriage with relatives meeting.' },
      { cueCard: 'A celebration organized or attended', angle: 'Shift the focus to planning decorations, food, or guests.' },
      { cueCard: 'A gift received / gift given', angle: 'Describe a meaningful gift matching the auspicious occasion.' },
      { cueCard: 'A traditional event / festival', angle: 'Explain the cultural rituals, attire, and customs.' },
      { cueCard: 'A memorable day', angle: 'Summarize why you still smile looking back at that day.' },
    ],
    exampleSnippet:
      'Combo example: "I do not attend many events, but my friend’s wedding was a truly traditional, auspicious occasion — I even gifted him something special suited to the celebration."',
    comboTip:
      'Blend ideas! Celebration (Day 5) + Family/Friend (Days 1–2) + Mobile Phone (Day 6) = "A gift I gave to my friend on his wedding" or "A gift I received on my birthday".',
    speakingTip:
      'Use sensory adjectives (vibrant, auspicious, traditional, lively, heartwarming) so the examiner can picture the event clearly.',
    notePlaceholder:
      'Which wedding/birthday/festival? Location, rituals, who attended, food/music, and the gift given or received...',
    tasks: [
      { id: 'sp_d5_event', label: 'Pick your anchor wedding, birthday, or festival and write key details', duration: '10 min' },
      { id: 'sp_d5_ritual', label: 'Note 3 cultural/traditional details (food, clothing, rituals, atmosphere)', duration: '10 min' },
      { id: 'sp_d5_gift', label: 'Pair a gift idea (given or received) with Day 1, 2, or Day 6', duration: '10 min' },
      { id: 'sp_d5_speak', label: 'Practice Cambridge I14 T2 ("home purchase") or I16 T3 ("luxury item") via gift/event angle', duration: '10 min' },
      { id: 'sp_d5_review', label: 'Re-read Day 1–5 sheets consecutively', duration: '5 min' },
    ],
  },
  {
    day: 6,
    phase: 'Objects & Media',
    themeTitle: 'Technology & Everyday Device',
    shortTitle: 'Phone / Laptop',
    summary:
      'Keep detailed ideas ready about your mobile phone or laptop — it naturally fits useful object, expensive item, gift, shopping, daily-use, and technology cue cards.',
    masterIdeaPrompt:
      'Write quick specifics about your phone or laptop: brand/features, when/why you bought or received it, daily uses, and pros/cons.',
    noteChecklist: [
      'Which device (e.g., iPhone/smartphone or laptop) and key features',
      'How you got it (bought recently after saving up, or received as a gift)',
      'Why it feels expensive or worth the investment',
      'Exact daily work, study, and personal tasks you use it for',
      'One minor drawback (e.g., screen time or battery) for balanced speaking',
    ],
    cueCardMappings: [
      { cueCard: 'A useful object', angle: 'Explain how it supports both work tasks and personal life.' },
      { cueCard: 'An expensive thing', angle: 'Discuss its price, build quality, and why you saved for it.' },
      { cueCard: 'A gift you gave or received', angle: 'Combine with Day 1 or Day 5 (a birthday/graduation phone gift).' },
      { cueCard: 'A technology item you use', angle: 'Highlight helpful apps, speed, camera, or productivity tools.' },
      { cueCard: 'Something you use daily', angle: 'Walk through morning-to-night reliance on the device.' },
      { cueCard: 'Something you bought recently', angle: 'Describe researching models, comparing prices, and buying it.' },
    ],
    exampleSnippet:
      'Prompt brainstorming rule: Because brainstorming happens on the spot in the exam, practice turning this single device sheet into 3 different opening sentences before test day.',
    comboTip:
      'Notice how Day 6 snaps onto Day 5 ("an expensive gift I received on my birthday") and Day 10 ("a device problem I fixed right before a presentation").',
    speakingTip:
      'Avoid vague lines like "it is very good". Give concrete functions: budgeting, video calls, editing notes, cloud backups, navigation.',
    notePlaceholder:
      'Phone or laptop model, how you bought/got it, price justification, 4 daily uses, and 1 small drawback...',
    tasks: [
      { id: 'sp_d6_specs', label: 'Write down specifics of your phone or laptop (features, cost, backstory)', duration: '10 min' },
      { id: 'sp_d6_uses', label: 'List 3 work/study uses and 3 personal daily uses', duration: '10 min' },
      { id: 'sp_d6_drill', label: 'Brainstorm Cambridge I14 T4, I15 T2, I16 T2, and I16 T4 in 1 min each', duration: '10 min' },
      { id: 'sp_d6_speak', label: 'Speak 2 min on Cambridge I16 T4 ("tech you stopped using") using your phone habits', duration: '10 min' },
      { id: 'sp_d6_review', label: 'Re-read Day 1–6 sheets to keep them effortless', duration: '5 min' },
    ],
  },
  {
    day: 7,
    phase: 'Objects & Media',
    themeTitle: 'One Book, Movie or Series',
    shortTitle: 'Book / Movie',
    summary:
      'Prepare one favourite book, film, or TV series — including its main lesson and lead character — to unlock media, story, inspiration, recommendation, and actor cue cards.',
    masterIdeaPrompt:
      'Pick one strong story you know well enough to summarize the plot, main character/actor, recommendation angle, and life takeaway.',
    noteChecklist: [
      'Title, genre, and brief 3-sentence plot summary (no rambling!)',
      'One core lesson or insight you learned from it',
      'Why it inspired or motivated you personally',
      'The protagonist / lead actor and why their performance stood out',
      'Who recommended it to you — or who you recommended it to',
    ],
    cueCardMappings: [
      { cueCard: 'Something you learned', angle: 'Focus on the mindset shift or practical lesson in the book.' },
      { cueCard: 'Something that inspired/motivated you', angle: 'Explain how the story changed your attitude or goals.' },
      { cueCard: 'An interesting story', angle: 'Retell the turning point of the plot concisely.' },
      { cueCard: 'A recommendation (given or received)', angle: 'Tell who suggested it to you (or why you urged a friend to watch).' },
      { cueCard: 'A free-time activity', angle: 'Talk about relaxing on weekends with books, movies, or series.' },
      { cueCard: 'An actor / character you admire', angle: 'Spotlight the lead actor or protagonist’s qualities and arc.' },
    ],
    exampleSnippet:
      'Tip: Pick a story with a clear hero so "actor", "inspiring person", and "interesting story" all flow straight out of the same plot.',
    comboTip:
      'Link with Day 2: say your best friend recommended this book/movie to you during a stressful week, and it motivated you both.',
    speakingTip:
      'Keep plot summaries under 30 seconds — spend the other 90 seconds on your reaction, favourite scene, lesson learned, and why others should watch/read it.',
    notePlaceholder:
      'Book/movie/series title, 3-line plot, lead actor/protagonist, recommendation story, and 1 big lesson...',
    tasks: [
      { id: 'sp_d7_pick', label: 'Pick 1 book, movie, or series and write a crisp 3-sentence plot summary', duration: '10 min' },
      { id: 'sp_d7_lesson', label: 'Write down the key lesson learned and why it inspired you', duration: '10 min' },
      { id: 'sp_d7_actor', label: 'Describe the protagonist/lead actor in 4 vivid adjectives', duration: '10 min' },
      { id: 'sp_d7_speak', label: 'Speak 2 min on Cambridge I14 T1 ("a book that made you think a lot")', duration: '10 min' },
      { id: 'sp_d7_review', label: 'Re-read Day 1–7 sheets together', duration: '5 min' },
    ],
  },
  {
    day: 8,
    phase: 'Skills & Solutions',
    themeTitle: 'Learning Skills: Driving, Gym, English, Cooking & Sports',
    shortTitle: 'Learning Skills',
    summary:
      'Have quick anchors ready for practical skills — driving, gym, English, cooking, or a sport — to effortlessly cover skills, challenges, achievements, goals, and routines.',
    masterIdeaPrompt:
      'Choose 1 primary skill (e.g., driving or English) plus 1 backup (gym, cooking, or sports) and outline the struggle, progress, and payoff.',
    noteChecklist: [
      'Your main skill (driving, gym, English, cooking, or a sport)',
      'Why it felt challenging or scary at the beginning',
      'How you practised regularly (daily routine / free-time habit)',
      'One achievement milestone (e.g., good English score, driving confidently, cooking well)',
      'One future goal or next level you want to reach',
    ],
    cueCardMappings: [
      { cueCard: 'A skill you learned', angle: 'Walk through starting from zero to becoming confident.' },
      { cueCard: 'A challenge (faced / future / failed)', angle: 'e.g., overcoming fear of driving, mastering English, or gym consistency.' },
      { cueCard: 'An achievement', angle: 'Scoring well in English, mastering recipes, or earning your licence.' },
      { cueCard: 'A goal or future plan', angle: 'Frame fitness, fluency, or cooking as an ongoing personal target.' },
      { cueCard: 'A free-time activity', angle: 'Describe doing this skill to unwind after work or study.' },
      { cueCard: 'A daily routine activity', angle: 'Talk about practising 30 minutes every morning or evening.' },
    ],
    exampleSnippet:
      'Mindset reminder from the lesson: "Speaking is also about positivity — if you stay enthusiastic and create a positive tone, examiners naturally respond better than to flat, robotic English."',
    comboTip:
      'Connect directly with Day 1: your father taught you driving (or your mother taught you cooking), turning one memory into multiple cue cards!',
    speakingTip:
      'Smile slightly and vary your vocal energy while speaking — warmth and confidence noticeably lift your delivery.',
    notePlaceholder:
      'Main skill + backup skill, why it was hard at first, routine used, proud milestone, and future goal...',
    tasks: [
      { id: 'sp_d8_skill', label: 'Pick 1 primary skill (driving/English/gym/cooking/sport) and map its journey', duration: '10 min' },
      { id: 'sp_d8_challenge', label: 'Write down 1 early failure or fear and how you pushed past it', duration: '10 min' },
      { id: 'sp_d8_goal', label: 'Adapt the same skill into Part 1 answers for I14 T1 / I15 T2 (English)', duration: '10 min' },
      { id: 'sp_d8_speak', label: 'Speak 2 min on "A challenge you faced" with energetic, positive tone', duration: '10 min' },
      { id: 'sp_d8_review', label: 'Re-read Day 1–8 sheets aloud or silently', duration: '5 min' },
    ],
  },
  {
    day: 9,
    phase: 'Places & Events',
    themeTitle: 'Your Hometown & Local Landmarks',
    shortTitle: 'Hometown',
    summary:
      'Because you know your hometown better than anywhere else, one structured landmark sheet easily adapts to favourite, disliked, crowded, historical, and changing-place prompts.',
    masterIdeaPrompt:
      'List 5 real spots in your hometown (a favourite spot, disliked spot, park, market, historical building) plus changes you have witnessed.',
    noteChecklist: [
      'A place you like AND a place you dislike in your hometown',
      '1 notable building, 1 park, 1 busy market, and 1 historical site',
      'A real change you witnessed over recent years (traffic, malls, green parks)',
      'Something you would like to change or improve in the future',
      'Why you enjoy spending time there — or why visitors should come',
    ],
    cueCardMappings: [
      { cueCard: 'A place you like / spend most time', angle: 'Use your favourite café, park, or quiet corner in town.' },
      { cueCard: 'A place you dislike / crowded place', angle: 'Describe a noisy local market or congested intersection.' },
      { cueCard: 'A historical place / building', angle: 'Share the story and architecture of a hometown landmark.' },
      { cueCard: 'A place you want to visit / live in', angle: 'Highlight the neighbourhood’s best lifestyle features.' },
      { cueCard: 'A beautiful place', angle: 'Zoom in on a lakefront, garden, or evening viewpoint.' },
      { cueCard: 'A change witnessed / want to change', angle: 'Compare how your hometown looked 5–10 years ago vs today.' },
    ],
    exampleSnippet:
      'Key advantage: Describing a hometown spot you genuinely know is far easier and more natural than trying to invent an unfamiliar place under exam pressure.',
    comboTip:
      'Blend with Day 1–2: mention going to that park or market every weekend with your family or best friend for effortless extra detail.',
    speakingTip:
      'Practice contrast grammar for "change" prompts: "Previously there used to be…, whereas nowadays… and I hope in the future…".',
    notePlaceholder:
      'Liked spot, disliked/crowded spot, park, market, historical building, and 1 big change you witnessed...',
    tasks: [
      { id: 'sp_d9_spots', label: 'Write down your hometown’s liked place, disliked place, park, market & landmark', duration: '10 min' },
      { id: 'sp_d9_change', label: 'Note 1 major change you saw and 1 improvement you wish for', duration: '10 min' },
      { id: 'sp_d9_grammar', label: 'Write 2 contrast sentences using "used to be… whereas now…"', duration: '10 min' },
      { id: 'sp_d9_speak', label: 'Practice Cambridge I17 T1 ("childhood neighbourhood") and I17 T3 ("monument")', duration: '10 min' },
      { id: 'sp_d9_review', label: 'Re-read Day 1–9 sheets quickly', duration: '5 min' },
    ],
  },
  {
    day: 10,
    phase: 'Skills & Solutions',
    themeTitle: 'Problem-Solving Scenarios + Full 10-Sheet Review',
    shortTitle: 'Problem-Solving',
    summary:
      'Finish your toolkit with two versatile problem-solving stories (car breakdown & presentation computer crash), then lock in all 10 master sheets with rapid-fire practice.',
    masterIdeaPrompt:
      'Prepare two go-to problem scenarios: (1) a car breaking down on a trip, and (2) a computer stopping during a team presentation.',
    noteChecklist: [
      'Scenario A (Car breakdown): where you were going, what failed, how you helped/fixed it',
      'Scenario B (Computer crash): working in a team on a presentation, checking calmly, solving it',
      'Who you helped — OR who helped you solve the issue',
      'What technical/practical skill you learned and later applied',
      'How you felt before vs after solving the crisis',
    ],
    cueCardMappings: [
      { cueCard: 'A difficult decision you took', angle: 'Deciding quickly whether to troubleshoot or call help.' },
      { cueCard: 'A challenge you faced', angle: 'Computer freezing minutes before an important presentation.' },
      { cueCard: 'An achievement', angle: 'Saving the group presentation or getting the car running again.' },
      { cueCard: 'Teamwork', angle: 'Assigning calm roles with teammates when tech stopped working.' },
      { cueCard: 'Helping someone / taking help', angle: 'Spotting a stranded driver (or teammate) and stepping in to help.' },
      { cueCard: 'Learning something & applying it', angle: 'Using basic car-engine or computer troubleshooting skills you learned.' },
    ],
    exampleSnippet:
      'Closing habit from the lesson: "Things look easy on paper, but applying them takes practice. Read all 10 idea sheets every single day until your exam for total confidence."',
    comboTip:
      'Final check: try pairing random cue cards with your Master Idea Sheet (Day 1–10) in under 20 seconds each — once you can mould them quickly, Speaking Part 2 becomes easy.',
    speakingTip:
      'From today until exam day, spend just 5–10 minutes reviewing your 10 saved notebook boxes daily instead of cramming hundreds of separate cue cards.',
    notePlaceholder:
      'Your car-breakdown story, your team-presentation tech crash story, and any final reminders before exam day...',
    tasks: [
      { id: 'sp_d10_car', label: 'Write down your car-breakdown (or travel glitch) rescue story', duration: '10 min' },
      { id: 'sp_d10_pc', label: 'Write down your team-presentation computer-crash story', duration: '10 min' },
      { id: 'sp_d10_drill', label: 'Practice Cambridge I17 T4 ("something done in a hurry") with either story', duration: '15 min' },
      { id: 'sp_d10_speak', label: 'Open "All 16 Exams" tab and frame 4 test cue cards in 1 min each', duration: '10 min' },
      { id: 'sp_d10_daily', label: 'Commit to reading all 10 notebook sheets daily until your exam date', duration: '5 min' },
    ],
  },
];

export const TOTAL_SPEAKING_PLAN_TASKS = SPEAKING_10_DAY_PLAN.reduce(
  (sum, d) => sum + d.tasks.length,
  0
);

export const SPEAKING_PLAN_STORAGE_KEY = 'ielts_plan_speaking_10_day';

export interface SpeakingPlanProgress {
  completedTasks: Record<string, boolean>;
  dayNotes: Record<string, string>;
  updatedAtIso?: string;
}

export function createEmptySpeakingPlan(): SpeakingPlanProgress {
  return {
    completedTasks: {},
    dayNotes: {},
  };
}

export function loadLocalSpeakingPlan(): SpeakingPlanProgress {
  try {
    const raw = localStorage.getItem(SPEAKING_PLAN_STORAGE_KEY);
    if (!raw) return createEmptySpeakingPlan();
    const parsed = JSON.parse(raw) as Partial<SpeakingPlanProgress>;
    const completedTasks: Record<string, boolean> = {};
    if (parsed.completedTasks && typeof parsed.completedTasks === 'object') {
      for (const [k, v] of Object.entries(parsed.completedTasks)) {
        if (v === true && k.length <= 48) completedTasks[k] = true;
      }
    }
    const dayNotes: Record<string, string> = {};
    if (parsed.dayNotes && typeof parsed.dayNotes === 'object') {
      for (const [k, v] of Object.entries(parsed.dayNotes)) {
        if (/^day([1-9]|10)$/.test(k) && typeof v === 'string' && v.length > 0) {
          dayNotes[k] = v.slice(0, 1200);
        }
      }
    }
    return {
      completedTasks,
      dayNotes,
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : undefined,
    };
  } catch {
    return createEmptySpeakingPlan();
  }
}

export function saveLocalSpeakingPlan(plan: SpeakingPlanProgress): void {
  try {
    localStorage.setItem(
      SPEAKING_PLAN_STORAGE_KEY,
      JSON.stringify({
        ...plan,
        updatedAtIso: new Date().toISOString(),
      })
    );
  } catch {
    // ignore storage errors
  }
}
