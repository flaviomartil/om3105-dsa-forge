import { pack } from './pack';
export const PYTHON = pack('python', [
  {
    title: 'Allocate independent rows',
    body: 'Multiplication repeats the same row reference. Mutating one row then changes every row.',
    bad: 'table = [[0] * w] * h',
    good: 'table = [[0] * w for _ in range(h)]',
  },
  {
    title: 'Watch the return value',
    body: 'An in-place list sort returns None.',
    bad: 'result = data.sort()',
    good: 'result = sorted(data)',
  },
  {
    title: 'Preserve a search path',
    body: 'After backtracking, a stored list reference shows the later state.',
    bad: 'rows.append(path)',
    good: 'rows.append(path.copy())',
  },
  {
    title: 'Avoid accidental negative indexing',
    body: 'A negative position reads from the end of a sequence.',
    bad: 'if i < len(a): print(a[i])',
    good: 'if 0 <= i < len(a): print(a[i])',
  },
]);
