import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { activeReviews } from '../src/lib/items';
import { newItem } from '../src/lib/srs';
import type { CourseState } from '../src/types';
import { createDiscovery } from '../src/lib/exec/discovery';
import { TOPICS } from '../src/data/topics';
import { getLesson, topicCards } from '../src/data/lessons';
import { BUILD_BY_TOPIC, BUILD_TASKS } from '../src/data/flow/build';
import { BUILD_HINTS } from '../src/data/flow/buildHints';
import { understandFor } from '../src/data/flow/understand';
import { BUILTIN_PROBLEMS, PROBLEMS } from '../src/data/problems';
import { expectedFor } from '../src/lib/harness';

test('a Run click shares pending discovery, then can retry after failure', async () => {
  let calls = 0;
  const { check } = createDiscovery(
    async () => {
      if (++calls === 1) throw new Error('offline');
      return ['java-17'];
    },
    () => {},
  );
  assert.deepEqual(await Promise.all([check('local'), check('local')]), [false, false]);
  assert.deepEqual(await Promise.all([check('local'), check('local')]), [true, true]);
  assert.equal(calls, 2);
});

test('a superseded probe cannot publish a late success or failure', async () => {
  for (const reject of [true, false]) {
    const events: string[] = [];
    let finish!: () => void;
    const { check } = createDiscovery(
      (url) =>
        url === 'new'
          ? Promise.resolve(['java-17'])
          : new Promise((yes, no) => {
              finish = () => (reject ? no(new Error('offline')) : yes(['python-3']));
            }),
      (value) => events.push(value.server + value.serverRuntimes.join()),
    );
    const old = check('old');
    assert.ok(await check('new'));
    finish();
    assert.equal(await old, false);
    assert.deepEqual(events, ['checking', 'checking', 'onlinejava-17']);
  }
});

test('both courses provide each lesson, quiz, review cards, build and hint ladder', () => {
  for (const { id } of TOPICS.filter((t) => t.id !== 'mock')) {
    assert.equal(BUILD_HINTS[id].length, 3);
    for (const lang of ['python', 'java'] as const) {
      const view = getLesson(lang, id);
      assert.ok(view.foundation?.sections.length || view.lang?.template, id);
      assert.ok(topicCards(lang, id).length > 0);
      assert.ok(BUILD_BY_TOPIC[id].ref[lang].trim());
      const items = understandFor(lang, id)!.mcq;
      assert.equal(items.length, 3);
      for (const [, choices, answer, why] of items) {
        assert.equal(new Set(choices).size, choices.length);
        assert.ok(choices.length >= 3 && choices[answer] && why);
      }
    }
  }
});

test('each local exercise has a unique key, samples, hidden tests and matching expected outputs', () => {
  const ids = [...PROBLEMS, ...BUILD_TASKS].map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of [...BUILTIN_PROBLEMS, ...BUILD_TASKS]) {
    assert.equal(expectedFor(p).length, p.tests!.length, p.id);
    assert.ok(p.tests!.some((t) => t.sample) && p.tests!.some((t) => !t.sample), p.id);
  }
});

test('service worker retires only the previous runtime cache and ignores JAR downloads', async () => {
  const deleted: string[] = [];
  const handlers: Record<string, (event: object) => void> = {};
  runInNewContext(readFileSync('public/sw.js', 'utf8'), {
    self: {
      addEventListener: (key: string, callback: (typeof handlers)[string]) => {
        handlers[key] = callback;
      },
      clients: { claim: () => {} },
    },
    caches: { delete: async (name: string) => deleted.push(name) },
  });
  let done!: Promise<unknown>;
  handlers.activate({
    waitUntil: (p: Promise<unknown>) => {
      done = p;
    },
  });
  await done;
  assert.deepEqual(deleted, ['dsaforge-runtimes-v1']);
  handlers.fetch({
    request: { method: 'GET', headers: new Headers(), url: 'https://example.org/tools.jar' },
    respondWith: () => assert.fail('Unexpected compiler cache'),
  });
});

test('retired prompts are excluded from counts without deleting history or personal cards', () => {
  const current = topicCards('java', 'arrays')[0];
  const reviews = {
    old: newItem('card', 'arrays:retired'),
    fresh: newItem('card', current.id),
    own: newItem('card', 'custom:123'),
  };
  const course = { course: 'java', reviews, customCards: [{ id: 'custom:123' }] } as unknown as CourseState;
  assert.deepEqual(
    activeReviews(course).map((r) => r.refId),
    [current.id, 'custom:123'],
  );
  assert.equal(Object.keys(course.reviews).length, 3);
});
