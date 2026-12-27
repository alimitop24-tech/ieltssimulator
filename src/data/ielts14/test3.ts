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
