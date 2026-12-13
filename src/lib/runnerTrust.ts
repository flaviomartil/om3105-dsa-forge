// Settings and imported backups may choose a server, but only the build can trust one.
export function trustsRunner(url: string, configured?: string): boolean {
  const trim = (s: string) => s.replace(/\/+$/, '');
  if (!configured || trim(url) !== trim(configured)) return false;
  try {
    const u = new URL(url);
    return !u.username && !u.password && !u.search && !u.hash &&
      (u.protocol === 'https:' ||
        (u.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)));
  } catch {
    return false;
  }
}
