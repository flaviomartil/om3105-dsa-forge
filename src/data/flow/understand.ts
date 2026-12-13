/* Stage 1 (Understand) content: real-world analogy, formal definition and a 3-question concept check.
   MCQ format: [question, options, index of the correct option, explanation shown after answering]. */
import type { CourseId } from '../../types';

export type Mcq = [string, string[], number, string];
export interface UnderstandContent {
  analogy: string;
  definition: string;
  mcq: Mcq[];
}

import { units } from '../lessons/units';
import { TOPIC_BY_ID } from '../topics';
const questions: Record<string, string[]> = {
  'lang-basics': [
    'Which pair retains the two largest distinct values after 5, 2, 5, 4?',
    '5 and 4',
    '5 and 5',
    '4 and 2',
  ],
  'lang-collections': [
    'Which structure directly associates a word with its count?',
    'A map',
    'A set of words',
    'A stack of letters',
  ],
  complexity: [
    'How does a single scan change when the input doubles?',
    'Roughly twice the work',
    'About four times the work',
    'The same number of reads',
  ],
  arrays: ['Which index receives an append when three slots are occupied from index zero?', '3', '2', '4'],
  'prefix-sum': [
    'Which boundaries give the inclusive sum from index 2 through 5?',
    '6 minus 2',
    '5 minus 2',
    '6 minus 3',
  ],
  strings: ['How many runs occur in aabbbaa?', '3', '2', '7'],
  hashing: [
    'Which test distinguishes keys in the same bucket?',
    'Compare the entire keys',
    'Compare only their hashes',
    'Compare insertion times',
  ],
  'two-pointers': [
    'What remains when one sorted input runs out?',
    'Copy the other tail',
    'Drop the other tail',
    'Reverse the output',
  ],
  'sliding-window': [
    'A count falls from two to one. What happens to the distinct total?',
    'It stays the same',
    'It falls by one',
    'It grows by one',
  ],
  recursion: ['How many moves does a stack of zero disks need?', '0', '1', '2'],
  sorting: [
    'Which inputs challenge a partition that sends ties back into the same call?',
    'All entries equal',
    'One empty list',
    'One isolated element',
  ],
  'binary-search': [
    'The midpoint matches. Where might an earlier match still be?',
    'To its left',
    'Only to its right',
    'Nowhere',
  ],
  'linked-list': [
    'Which link should a prepended node hold?',
    'The previous head',
    'Itself',
    'The previous tail in every case',
  ],
  stack: ['What is the next pop after push 6, push 8, pop, push 3?', '3', '6', '8'],
  'monotonic-stack': [
    'Does 9 resolve a pending 9 when seeking a strictly greater value?',
    'No',
    'Always',
    'Only at the last position',
  ],
  queue: ['Which position follows index 4 in a ring of capacity 5?', '0', '5', '1'],
  intervals: ['What is the closed overlap of [1,6] and [4,8]?', '[4,6]', '[1,8]', '[1,4]'],
  trees: [
    'When does postorder process a parent?',
    'After both children',
    'Before either child',
    'Between children',
  ],
  bst: ['Which traversal produces ascending keys in a search tree?', 'Inorder', 'Preorder', 'Level order'],
  heaps: [
    'Which position always contains a minimum in a nonempty min-heap?',
    'The root',
    'The newest leaf',
    'The final slot',
  ],
  graphs: [
    'Which container processes vertices in discovery order?',
    'A queue',
    'A stack',
    'A sorted set of vertex labels',
  ],
  'topo-sort': [
    'What indicates that a vertex has no outstanding prerequisites?',
    'Zero incoming edges',
    'Zero outgoing edges',
    'The largest vertex label',
  ],
  'shortest-path': ['Which edge cost invalidates the standard Dijkstra guarantee?', '-2', '0', '7'],
  'union-find': [
    'What happens to the component count when both roots match?',
    'It stays unchanged',
    'It drops by one',
    'It resets to zero',
  ],
  greedy: [
    'Which pair can always be exchanged for one larger token in the exercise?',
    'Two fours',
    'A two and a four',
    'A one and an eight',
  ],
  'dp-1d': ['How many ordered routes reach 3 using steps 1 and 2?', '3', '2', '4'],
  'dp-2d': [
    'What happens to the common suffix length on a mismatch?',
    'It resets to zero',
    'It keeps the preceding maximum',
    'It increases by one',
  ],
  'dp-knapsack': ['Which capacity order prevents reusing the current item?', 'Descending', 'Ascending', 'Random'],
  backtracking: [
    'What should be stored at a complete selection?',
    'A copy of the path',
    'A shared mutable path',
    'Only its final value',
  ],
  tries: [
    'Which count distinguishes a full word from a longer word sharing its prefix?',
    'The terminal count',
    'The number of children',
    'The depth',
  ],
  bits: ['Which zero-based positions does binary 1010 select?', '1 and 3', '0 and 2', '2 and 4'],
};
function quiz(question: string, answers: string[], offset: number, why: string): Mcq {
  const choices = [...new Set(answers)];
  const correct = choices.shift()!;
  const i = offset % (choices.length + 1);
  choices.splice(i, 0, correct);
  return [question, choices, i, why];
}
export function understandFor(_course: CourseId, topic: string): UnderstandContent | undefined {
  const u = units[topic];
  if (!u) return;
  const [question, ...answers] = questions[topic];
  const i = Object.keys(units).indexOf(topic);
  const other = Object.values(units).filter((v) => v !== u);
  return {
    analogy: TOPIC_BY_ID[topic].blurb,
    definition: u.idea,
    mcq: [
      quiz(question, answers, i, u.example + ' ' + u.plan),
      quiz(
        'Which strategy fits the build exercise?',
        [u.plan, other[i % other.length].plan, other[(i + 7) % other.length].plan],
        i + 2,
        u.idea,
      ),
      quiz(
        'Which time estimate does the lesson give for this operation?',
        [
          u.time,
          ...['O(n²)', 'O(1)', 'O(log n)', 'O(n)'].filter((x) => !u.time.startsWith(x)).slice(-2),
        ],
        i + 1,
        u.plan + ' Time cost — ' + u.time,
      ),
    ],
  };
}
