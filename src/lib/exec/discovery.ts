import type { EngineState } from './types';

type Status = Pick<EngineState, 'server' | 'serverRuntimes'>;

// Only the most recently selected endpoint can publish a result. A Run click
// during an existing probe waits for the same result as the status indicator.
export function createDiscovery(probe: (url: string) => Promise<string[]>, publish: (status: Status) => void) {
  let generation = 0;
  let active: { url: string; result: Promise<boolean>; expires: number } | undefined;

  function invalidate() {
    generation++;
    active = undefined;
    publish({ server: 'offline', serverRuntimes: [] });
  }

  function check(url: string, force = false): Promise<boolean> {
    if (!url) {
      invalidate();
      return Promise.resolve(false);
    }
    if (!force && active?.url === url && Date.now() < active.expires) return active.result;
    const token = ++generation;
    const result = Promise.resolve()
      .then(() => probe(url))
      .then(
        (runtimes) => {
          if (token !== generation) return false;
          publish({ server: 'online', serverRuntimes: runtimes });
          return true;
        },
        () => {
          if (token === generation) invalidate();
          return false;
        },
      );
    active = { url, result, expires: Date.now() + 30000 };
    publish({ server: 'checking', serverRuntimes: [] });
    return result;
  }
  return { check, invalidate };
}
