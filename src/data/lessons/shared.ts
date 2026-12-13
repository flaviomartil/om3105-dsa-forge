/* Language-neutral concept content. Templates, idioms and language notes live in python.ts / java.ts. */

export type VisualId =
  | 'two-pointers'
  | 'sliding-window'
  | 'binary-search'
  | 'prefix-sum'
  | 'recursion-tree'
  | 'graph-bfs'
  | 'monotonic-stack'
  | 'dp-table'
  | 'linked-list-reverse'
  | 'kadane';

export interface Card {
  front: string;
  back: string;
}

export interface ConceptLesson {
  topic: string;
  intuition: string;
  approach: string[];
  signals: string[];
  complexity: { what: string; time: string; space: string }[];
  mistakes: string[];
  visual?: VisualId;
  cards: Card[];
}

import { units } from './units';
import { TOPIC_BY_ID } from '../topics';
import { BUILD_BY_TOPIC } from '../flow/build';

export const CONCEPTS: Record<string, ConceptLesson> = Object.fromEntries(
  Object.entries(units).map(([topic, u]) => {
    const name = TOPIC_BY_ID[topic].title;
    return [
      topic,
      {
        topic,
        intuition: u.plan,
        approach: [u.idea, u.plan],
        signals: [u.example],
        complexity: [{ what: BUILD_BY_TOPIC[topic].title, time: u.time, space: u.space }],
        mistakes: [u.trap],
        visual: u.visual ?? undefined,
        cards: [
          { front: 'What is the key idea behind ' + name + '?', back: u.idea },
          { front: 'How would you start this exercise? ' + BUILD_BY_TOPIC[topic].goal, back: u.plan },
          { front: 'Which mistake should you check for in ' + name + '?', back: u.trap },
        ],
      },
    ];
  }),
);
