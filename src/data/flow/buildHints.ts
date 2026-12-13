import { units } from '../lessons/units';
export const BUILD_HINTS: Record<string, [string, string, string]> = Object.fromEntries(
  Object.entries(units).map(([k, u]) => [k, [u.idea, u.example, u.plan] as [string, string, string]]),
);
