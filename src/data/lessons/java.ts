import { pack } from './pack';
export const JAVA = pack('java', [
  {
    title: 'Widen before multiplying',
    body: 'Assigning a product to long cannot repair overflow that already happened in int.',
    bad: 'long area = width * height;',
    good: 'long area = (long) width * height;',
  },
  {
    title: 'Compare text by value',
    body: 'Different objects can carry identical text.',
    bad: 'key == target',
    good: 'Objects.equals(key, target)',
  },
  {
    title: 'Copy a completed branch',
    body: 'The next recursive step may change the list you just saved.',
    bad: 'rows.add(path);',
    good: 'rows.add(new ArrayList<>(path));',
  },
  {
    title: 'Choose an ordering safely',
    body: 'Subtracting distant integers may overflow and reverse their ordering.',
    bad: '(a, b) -> a - b',
    good: 'Integer::compare',
  },
]);
