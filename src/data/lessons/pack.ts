import type { CourseId } from '../../types';
import { BUILD_TASKS } from '../flow/build';
import { units } from './units';
import type { LanguagePack, Gotcha } from './types';

export function pack(course: CourseId, gotchas: Gotcha[]): LanguagePack {
  const py = course === 'python';
  const name = py ? 'Python' : 'Java';
  const lessons = Object.fromEntries(
    BUILD_TASKS.map((t) => [
      t.topic,
      {
        templateTitle: t.title,
        template: t.ref[course],
        notes: [
          units[t.topic].plan,
          'Trace this ' +
            name +
            ' implementation with the first sample. Then try to produce a smaller input that exposes the same decision.',
        ],
      },
    ]),
  );
  return {
    name,
    lessons,
    gotchas,
    foundations: {
      'lang-basics': {
        intro: 'A function receives inputs, keeps local state and returns a result to its caller.',
        sections: [
          {
            title: 'Count positive readings',
            body: 'Begin at zero. Scan the input and add one only when the current reading is positive. For [4, 0, -3, 2], the successive counts are 1, 1, 1 and 2.',
            code: py
              ? 'def positive(values):\n    total = 0\n    for x in values:\n        if x > 0:\n            total += 1\n    return total'
              : 'int positive(int[] values) {\n    int total = 0;\n    for (int x : values) if (x > 0) total++;\n    return total;\n}',
          },
          {
            title: 'Test the boundary',
            body: 'Replace every reading with zero. If the result changes when you add another zero, check whether you included equality in the condition.',
          },
        ],
        cards: [
          {
            front: 'Why return an answer instead of printing it?',
            back: 'The judge compares the returned value. Output is for debugging.',
          },
          { front: 'Which values satisfy x > 0?', back: 'Only positive values. Zero is excluded.' },
        ],
      },
      'lang-collections': {
        intro: 'Keep order in a sequence, membership in a set and associations in a map.',
        sections: [
          {
            title: 'Look up a count',
            body: 'Use zero as the starting count when a label has never appeared. Updating the same label twice should leave one key with value two.',
            code: py
              ? 'seen = {}\nfor label in ["ash", "oak", "ash"]:\n    seen[label] = seen.get(label, 0) + 1'
              : 'Map<String,Integer> seen = new HashMap<>();\nfor (String label : new String[]{"ash","oak","ash"}) {\n    seen.merge(label, 1, Integer::sum);\n}',
          },
          {
            title: 'Choose a container',
            body: py
              ? 'Use a list for random access. A deque provides efficient removal from the front of a queue.'
              : 'Use ArrayList for indexed reads and ArrayDeque when taking items from the front.',
          },
        ],
        cards: [
          {
            front: 'What does a set lose when recording repeated observations?',
            back: 'Multiplicity. Use a map of counts to retain it.',
          },
          {
            front: 'Which structure stores the quantity for each label?',
            back: py ? 'A dict with integer values' : 'A Map<String, Integer>',
          },
        ],
      },
    },
  };
}
