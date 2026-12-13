import { COURSES } from '../types';

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

// Check both courses before the first destructive write. Older optional fields are defaulted on load.
export function checkBackup(data: unknown): void {
  if (!record(data) || data.app !== 'dsa-forge' || data.version !== 1 ||
      !record(data.settings) || !record(data.courses) || !record(data.code)) {
    throw new Error('Expected a complete DSA Forge v1 backup.');
  }
  for (const id of COURSES) {
    const course = data.courses[id];
    const code = data.code[id];
    if (!record(course) || course.course !== id || course.version !== 1 ||
        !record(course.problems) || !record(course.reviews) || !record(course.completedDays) ||
        !record(code) || Object.entries(code).some(([key, entry]) =>
          !key || key.includes('/') || !record(entry) ||
          typeof entry.current !== 'string' || !Array.isArray(entry.snapshots))) {
      throw new Error('Incomplete or invalid ' + id + ' course or code in backup.');
    }
  }
}
