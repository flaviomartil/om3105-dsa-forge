/* Beginner-first explanations shown in the Understand, Visualize and Pattern stages.
   Plain language, small numbers, one idea at a time. Language-neutral unless noted (Python / Java names given side by side). */

export interface Explain {
  /** the whole topic in one plain sentence */
  oneLiner: string;
  /** why you should care: what problems it makes easy */
  whyCare: string;
  /** jargon defined in everyday words */
  terms: [string, string][];
  /** a tiny example traced by hand, one step per line */
  example: { title: string; steps: string[]; takeaway: string };
  /** mistakes in understanding (not code bugs) that beginners usually make */
  confusions: string[];
  /** what to look at in the Stage 2 animation */
  watch: string;
  /** the template explained line by line, in words */
  templateSteps: string[];
  /** problem phrase → why it points to this pattern */
  recognize: [string, string][];
}

import { units } from '../lessons/units';
import { BUILD_BY_TOPIC } from './build';
import { TOPIC_BY_ID } from '../topics';
export const EXPLAIN: Record<string, Explain> = Object.fromEntries(
  Object.entries(units).map(([topic, u]) => [
    topic,
    {
      oneLiner: u.idea,
      whyCare: BUILD_BY_TOPIC[topic].goal,
      terms: [],
      example: { title: TOPIC_BY_ID[topic].title, steps: u.example.split(/(?<=\.) /), takeaway: u.plan },
      confusions: [u.trap],
      watch: 'Pause before each update. Which values must stay unchanged for the next step?',
      templateSteps: [u.idea, u.plan],
      recognize: [[BUILD_BY_TOPIC[topic].goal, u.idea]],
    },
  ]),
);
export const BIG_O_SHEET: [string, string, string][] = [
  ['O(1)', 'Fixed work', 'Read one slot'],
  ['O(log n)', 'Discard a constant fraction each round', 'Search sorted keys'],
  ['O(n)', 'Work proportional to length', 'Count matching entries'],
  ['O(n log n)', 'Linear work on each of logarithmically many levels', 'Merge sort'],
  ['O(n²)', 'Double the size for about four times the work', 'Compare all pairs'],
  ['O(2ⁿ)', 'One more choice doubles the possibilities', 'Count include-or-skip paths'],
];
