import type { Problem } from '../../types';
export interface BuildTask extends Problem {
  goal: string;
  ref: { python: string; java: string };
}
export const BUILD_TASKS: BuildTask[] = [
  {
    id: 'build-lang-basics',
    title: 'Build · secondLargest',
    topic: 'lang-basics',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Return the second largest distinct reading, or -1 if fewer than two values occur. Inputs are nonnegative.',
    goal: 'Return the second largest distinct reading, or -1 if fewer than two values occur. Inputs are nonnegative.',
    statement:
      'Return the second largest distinct reading, or -1 if fewer than two values occur. Inputs are nonnegative.',
    signature: {
      kind: 'function',
      name: 'secondLargest',
      params: [{ name: 'nums', type: 'int[]' }],
      returns: 'int',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[8, 8, 3]], sample: true },
      { input: [[5, 5]], sample: true },
      { input: [[7, 4, 12, 11]], sample: false },
      { input: [[0, 1]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int secondLargest(int[] nums) {\n    int first = -1,\n      second = -1;\n    for (int x : nums) {\n      if (x > first) {\n        second = first;\n        first = x;\n      } else if (x < first) second = Math.max(second, x);\n    }\n    return second;\n  }\n}\n',
      python:
        'def second_largest(nums):\n    best = runner = -1\n    for v in nums:\n        if v > best:\n            best, runner = v, best\n        elif runner < v < best:\n            runner = v\n    return runner\n',
    },
  },
  {
    id: 'build-lang-collections',
    title: 'Build · topWords',
    topic: 'lang-collections',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'List the k most frequent words in a space-separated lowercase message. Break ties alphabetically.',
    goal: 'List the k most frequent words in a space-separated lowercase message. Break ties alphabetically.',
    statement: 'List the k most frequent words in a space-separated lowercase message. Break ties alphabetically.',
    signature: {
      kind: 'function',
      name: 'topWords',
      params: [
        { name: 'text', type: 'string' },
        { name: 'k', type: 'int' },
      ],
      returns: 'list<string>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: ['red tan tan red blue', 2], sample: true },
      { input: ['x z x a', 3], sample: true },
      { input: ['jet', 1], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<String> topWords(String text, int k) {\n    Map<String, Integer> freq = new HashMap<>();\n    for (String w : text.split(" ")) freq.merge(w, 1, Integer::sum);\n    List<String> words = new ArrayList<>(freq.keySet());\n    words.sort(\n      Comparator.<String>comparingInt(freq::get)\n        .reversed()\n        .thenComparing(Comparator.naturalOrder())\n    );\n    return words.subList(0, k);\n  }\n}\n',
      python:
        'def top_words(text, k):\n    counts = {}\n    for w in text.split():\n        counts[w] = counts.get(w, 0) + 1\n    return sorted(counts, key=lambda w: (-counts[w], w))[:k]\n',
    },
  },
  {
    id: 'build-complexity',
    title: 'Build · maxPairProduct',
    topic: 'complexity',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Find the greatest product of two entries at distinct positions. At least two entries are supplied.',
    goal: 'Find the greatest product of two entries at distinct positions. At least two entries are supplied.',
    statement: 'Find the greatest product of two entries at distinct positions. At least two entries are supplied.',
    signature: {
      kind: 'function',
      name: 'maxPairProduct',
      params: [{ name: 'nums', type: 'int[]' }],
      returns: 'long',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[-8, 3, -6, 7]], sample: true },
      { input: [[9, 9, 1]], sample: true },
      { input: [[8, -3]], sample: false },
      { input: [[90000, 70000]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public long maxPairProduct(int[] nums) {\n    long a = Long.MAX_VALUE,\n      b = a,\n      c = Long.MIN_VALUE,\n      d = c;\n    for (long x : nums) {\n      b = Math.min(b, Math.max(x, a));\n      a = Math.min(a, x);\n      d = Math.max(d, Math.min(x, c));\n      c = Math.max(c, x);\n    }\n    return Math.max(a * b, c * d);\n  }\n}\n',
      python:
        'def max_pair_product(nums):\n    from heapq import nsmallest, nlargest\n\n    a, b = nsmallest(2, nums)\n    c, d = nlargest(2, nums)\n    return max(a * b, c * d)\n',
    },
  },
  {
    id: 'build-arrays',
    title: 'Build · DynamicArray',
    topic: 'arrays',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Create a resizable sequence with push at the end, indexed get and set, pop returning the last value and size. Indices are valid.',
    goal: 'Create a resizable sequence with push at the end, indexed get and set, pop returning the last value and size. Indices are valid.',
    statement:
      'Create a resizable sequence with push at the end, indexed get and set, pop returning the last value and size. Indices are valid.',
    signature: {
      kind: 'design',
      className: 'DynamicArray',
      ctor: [],
      methods: [
        { name: 'push', params: [{ name: 'val', type: 'int' }], returns: 'void' },
        { name: 'get', params: [{ name: 'i', type: 'int' }], returns: 'int' },
        {
          name: 'set',
          params: [
            { name: 'i', type: 'int' },
            { name: 'val', type: 'int' },
          ],
          returns: 'void',
        },
        { name: 'pop', params: [], returns: 'int' },
        { name: 'size', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['DynamicArray', 'push', 'push', 'push', 'set', 'get', 'pop', 'size'],
          [[], [4], [8], [6], [0, 12], [0], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['DynamicArray', 'size', 'push', 'pop', 'size'],
          [[], [], [7], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['DynamicArray', 'push', 'push', 'push', 'push', 'push', 'get'],
          [[], [9], [8], [7], [6], [5], [4]],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass DynamicArray {\n\n  int[] slots = new int[1];\n  int used;\n\n  public void push(int v) {\n    if (used == slots.length) slots = Arrays.copyOf(slots, 2 * used);\n    slots[used++] = v;\n  }\n\n  public int size() {\n    return used;\n  }\n\n  public int get(int i) {\n    return slots[i];\n  }\n\n  public void set(int i, int v) {\n    slots[i] = v;\n  }\n\n  public int pop() {\n    return slots[--used];\n  }\n}\n',
      python:
        'class DynamicArray:\n    def __init__(self):\n        self.items = [0]\n        self.n = 0\n\n    def push(self, val):\n        if self.n == len(self.items):\n            self.items += [0] * self.n\n        self.items[self.n] = val\n        self.n += 1\n\n    def pop(self):\n        self.n -= 1\n        return self.items[self.n]\n\n    def get(self, i):\n        return self.items[i]\n\n    def set(self, i, val):\n        self.items[i] = val\n\n    def size(self):\n        return self.n\n',
    },
  },
  {
    id: 'build-prefix-sum',
    title: 'Build · PrefixSums',
    topic: 'prefix-sum',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Preprocess an array and answer rangeSum(left,right) with both zero-based endpoints included.',
    goal: 'Preprocess an array and answer rangeSum(left,right) with both zero-based endpoints included.',
    statement: 'Preprocess an array and answer rangeSum(left,right) with both zero-based endpoints included.',
    signature: {
      kind: 'design',
      className: 'PrefixSums',
      ctor: [{ name: 'nums', type: 'int[]' }],
      methods: [
        {
          name: 'rangeSum',
          params: [
            { name: 'left', type: 'int' },
            { name: 'right', type: 'int' },
          ],
          returns: 'int',
        },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['PrefixSums', 'rangeSum', 'rangeSum'],
          [[[6, -2, 5]], [1, 2], [0, 2]],
        ],
        sample: true,
      },
      {
        input: [
          ['PrefixSums', 'rangeSum'],
          [[[7]], [0, 0]],
        ],
        sample: true,
      },
      {
        input: [
          ['PrefixSums', 'rangeSum'],
          [[[4, -4]], [0, 1]],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass PrefixSums {\n\n  int[] sums;\n\n  public PrefixSums(int[] a) {\n    sums = new int[a.length + 1];\n    for (int i = 0; i < a.length; i++) sums[i + 1] = sums[i] + a[i];\n  }\n\n  public int rangeSum(int l, int r) {\n    return sums[r + 1] - sums[l];\n  }\n}\n',
      python:
        'class PrefixSums:\n    def __init__(self, nums):\n        self.boundary = [0]\n        for x in nums:\n            self.boundary.append(self.boundary[-1] + x)\n\n    def range_sum(self, left, right):\n        return self.boundary[right + 1] - self.boundary[left]\n',
    },
  },
  {
    id: 'build-strings',
    title: 'Build · compress',
    topic: 'strings',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Encode each consecutive run of letters as its letter followed by the decimal run length, including singleton runs.',
    goal: 'Encode each consecutive run of letters as its letter followed by the decimal run length, including singleton runs.',
    statement:
      'Encode each consecutive run of letters as its letter followed by the decimal run length, including singleton runs.',
    signature: { kind: 'function', name: 'compress', params: [{ name: 's', type: 'string' }], returns: 'string' },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: ['mmnmm'], sample: true },
      { input: [''], sample: true },
      { input: ['qqqqqqqqqqq'], sample: false },
      { input: ['bead'], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public String compress(String s) {\n    StringBuilder out = new StringBuilder();\n    for (int i = 0, j; i < s.length(); i = j) {\n      j = i + 1;\n      while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;\n      out.append(s.charAt(i)).append(j - i);\n    }\n    return out.toString();\n  }\n}\n',
      python:
        'def compress(s):\n    from itertools import groupby\n\n    return "".join(ch + str(len(list(run))) for ch, run in groupby(s))\n',
    },
  },
  {
    id: 'build-hashing',
    title: 'Build · MyHashMap',
    topic: 'hashing',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Implement put, get and remove for integer keys. Overwrite existing values and return -1 for absent keys.',
    goal: 'Implement put, get and remove for integer keys. Overwrite existing values and return -1 for absent keys.',
    statement:
      'Implement put, get and remove for integer keys. Overwrite existing values and return -1 for absent keys.',
    signature: {
      kind: 'design',
      className: 'MyHashMap',
      ctor: [],
      methods: [
        {
          name: 'put',
          params: [
            { name: 'key', type: 'int' },
            { name: 'value', type: 'int' },
          ],
          returns: 'void',
        },
        { name: 'get', params: [{ name: 'key', type: 'int' }], returns: 'int' },
        { name: 'remove', params: [{ name: 'key', type: 'int' }], returns: 'void' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['MyHashMap', 'put', 'put', 'remove', 'get', 'get'],
          [[], [4, 7], [21, 8], [4], [21], [4]],
        ],
        sample: true,
      },
      {
        input: [
          ['MyHashMap', 'put', 'put', 'get'],
          [[], [5, 2], [5, 9], [5]],
        ],
        sample: true,
      },
      {
        input: [
          ['MyHashMap', 'remove', 'get'],
          [[], [7], [7]],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass MyHashMap {\n\n  List<List<int[]>> rows = new ArrayList<>();\n\n  public MyHashMap() {\n    for (int i = 0; i < 17; i++) rows.add(new ArrayList<>());\n  }\n\n  List<int[]> row(int k) {\n    return rows.get(Math.floorMod(k, 17));\n  }\n\n  public void put(int k, int v) {\n    remove(k);\n    row(k).add(new int[] { k, v });\n  }\n\n  public int get(int k) {\n    for (int[] p : row(k)) if (p[0] == k) return p[1];\n    return -1;\n  }\n\n  public void remove(int k) {\n    row(k).removeIf(p -> p[0] == k);\n  }\n}\n',
      python:
        'class MyHashMap:\n    def __init__(self):\n        self.rows = [[] for _ in range(17)]\n\n    def put(self, key, value):\n        self.remove(key)\n        self.rows[key % 17].append((key, value))\n\n    def get(self, key):\n        return next((v for k, v in self.rows[key % 17] if k == key), -1)\n\n    def remove(self, key):\n        i = key % 17\n        self.rows[i] = [entry for entry in self.rows[i] if entry[0] != key]\n',
    },
  },
  {
    id: 'build-two-pointers',
    title: 'Build · mergeSorted',
    topic: 'two-pointers',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Interleave two ascending arrays into one ascending result. Keep ties.',
    goal: 'Interleave two ascending arrays into one ascending result. Keep ties.',
    statement: 'Interleave two ascending arrays into one ascending result. Keep ties.',
    signature: {
      kind: 'function',
      name: 'mergeSorted',
      params: [
        { name: 'a', type: 'int[]' },
        { name: 'b', type: 'int[]' },
      ],
      returns: 'int[]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          [2, 8],
          [4, 6],
        ],
        sample: true,
      },
      { input: [[], [7]], sample: true },
      { input: [[4, 4], [4]], sample: false },
      { input: [[], []], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] mergeSorted(int[] a, int[] b) {\n    int[] out = new int[a.length + b.length];\n    int i = 0,\n      j = 0;\n    while (i + j < out.length)\n      out[i + j] =\n        j == b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++];\n    return out;\n  }\n}\n',
      python:
        'def merge_sorted(a, b):\n    i = j = 0\n    result = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            result.append(a[i])\n            i += 1\n        else:\n            result.append(b[j])\n            j += 1\n    return result + a[i:] + b[j:]\n',
    },
  },
  {
    id: 'build-sliding-window',
    title: 'Build · distinctInWindows',
    topic: 'sliding-window',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'For every consecutive block of k entries report how many different values occur. The width fits the input.',
    goal: 'For every consecutive block of k entries report how many different values occur. The width fits the input.',
    statement:
      'For every consecutive block of k entries report how many different values occur. The width fits the input.',
    signature: {
      kind: 'function',
      name: 'distinctInWindows',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returns: 'int[]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[4, 4, 9, 8], 3], sample: true },
      { input: [[8, 8, 8], 1], sample: true },
      { input: [[7, 6, 5], 3], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] distinctInWindows(int[] nums, int k) {\n    Map<Integer, Integer> live = new HashMap<>();\n    int[] out = new int[nums.length - k + 1];\n    for (int i = 0; i < nums.length; i++) {\n      live.merge(nums[i], 1, Integer::sum);\n      if (i >= k && live.merge(nums[i - k], -1, Integer::sum) == 0) live.remove(\n        nums[i - k]\n      );\n      if (i + 1 >= k) out[i + 1 - k] = live.size();\n    }\n    return out;\n  }\n}\n',
      python:
        'def distinct_in_windows(nums, k):\n    from collections import Counter\n\n    counts = Counter()\n    result = []\n    for i, x in enumerate(nums):\n        counts[x] += 1\n        if i >= k:\n            y = nums[i - k]\n            counts[y] -= 1\n            if not counts[y]:\n                del counts[y]\n        if i + 1 >= k:\n            result.append(len(counts))\n    return result\n',
    },
  },
  {
    id: 'build-recursion',
    title: 'Build · hanoi',
    topic: 'recursion',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Move n stacked disks from peg 1 to peg 3 using peg 2. Move only a top disk and never place a larger disk on a smaller one. Return minimum moves as [from,to] pairs.',
    goal: 'Move n stacked disks from peg 1 to peg 3 using peg 2. Move only a top disk and never place a larger disk on a smaller one. Return minimum moves as [from,to] pairs.',
    statement:
      'Move n stacked disks from peg 1 to peg 3 using peg 2. Move only a top disk and never place a larger disk on a smaller one. Return minimum moves as [from,to] pairs.',
    signature: { kind: 'function', name: 'hanoi', params: [{ name: 'n', type: 'int' }], returns: 'int[][]' },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [2], sample: true },
      { input: [1], sample: true },
      { input: [4], sample: false },
      { input: [3], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[][] hanoi(int n) {\n    List<int[]> moves = new ArrayList<>();\n    class Tower {\n\n      void go(int n, int a, int b) {\n        if (n == 0) return;\n        go(n - 1, a, 6 - a - b);\n        moves.add(new int[] { a, b });\n        go(n - 1, 6 - a - b, b);\n      }\n    }\n    new Tower().go(n, 1, 3);\n    return moves.toArray(new int[0][]);\n  }\n}\n',
      python:
        'def hanoi(n):\n    def shift(count, src, dst):\n        if count == 0:\n            return []\n        other = 6 - src - dst\n        return (\n            shift(count - 1, src, other) + [[src, dst]] + shift(count - 1, other, dst)\n        )\n\n    return shift(n, 1, 3)\n',
    },
  },
  {
    id: 'build-sorting',
    title: 'Build · quickSort',
    topic: 'sorting',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Implement quicksort and return the values in ascending order.',
    goal: 'Implement quicksort and return the values in ascending order.',
    statement: 'Implement quicksort and return the values in ascending order.',
    signature: { kind: 'function', name: 'quickSort', params: [{ name: 'nums', type: 'int[]' }], returns: 'int[]' },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[8, 3, 8, 5]], sample: true },
      { input: [[]], sample: true },
      { input: [[1, 1, 1]], sample: false },
      { input: [[0, -7, 4, 3]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] quickSort(int[] nums) {\n    if (nums.length < 2) return nums;\n    int pivot = nums[nums.length / 2];\n    int[] low = quickSort(\n      Arrays.stream(nums)\n        .filter(x -> x < pivot)\n        .toArray()\n    );\n    int[] high = quickSort(\n      Arrays.stream(nums)\n        .filter(x -> x > pivot)\n        .toArray()\n    );\n    Arrays.fill(nums, pivot);\n    System.arraycopy(low, 0, nums, 0, low.length);\n    System.arraycopy(high, 0, nums, nums.length - high.length, high.length);\n    return nums;\n  }\n}\n',
      python:
        'def quick_sort(nums):\n    if len(nums) < 2:\n        return nums\n    p = nums[len(nums) // 2]\n    low = quick_sort([v for v in nums if v < p])\n    high = quick_sort([v for v in nums if v > p])\n    return low + [v for v in nums if v == p] + high\n',
    },
  },
  {
    id: 'build-binary-search',
    title: 'Build · lowerBound',
    topic: 'binary-search',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Return the first index whose value is at least target in sorted data. If none exists return the length.',
    goal: 'Return the first index whose value is at least target in sorted data. If none exists return the length.',
    statement:
      'Return the first index whose value is at least target in sorted data. If none exists return the length.',
    signature: {
      kind: 'function',
      name: 'lowerBound',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returns: 'int',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[2, 5, 5, 9], 5], sample: true },
      { input: [[], 8], sample: true },
      { input: [[1, 4], 9], sample: false },
      { input: [[7, 9], 3], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int lowerBound(int[] nums, int target) {\n    int from = 0,\n      to = nums.length;\n    while (from < to) {\n      int m = from + (to - from) / 2;\n      if (nums[m] >= target) to = m;\n      else from = m + 1;\n    }\n    return from;\n  }\n}\n',
      python:
        'def lower_bound(nums, target):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n',
    },
  },
  {
    id: 'build-linked-list',
    title: 'Build · MyLinkedList',
    topic: 'linked-list',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Support addFirst, addLast, removeFirst returning the removed value, zero-based get and size on a chain. Calls use valid indices and removals.',
    goal: 'Support addFirst, addLast, removeFirst returning the removed value, zero-based get and size on a chain. Calls use valid indices and removals.',
    statement:
      'Support addFirst, addLast, removeFirst returning the removed value, zero-based get and size on a chain. Calls use valid indices and removals.',
    signature: {
      kind: 'design',
      className: 'MyLinkedList',
      ctor: [],
      methods: [
        { name: 'addFirst', params: [{ name: 'val', type: 'int' }], returns: 'void' },
        { name: 'addLast', params: [{ name: 'val', type: 'int' }], returns: 'void' },
        { name: 'removeFirst', params: [], returns: 'int' },
        { name: 'get', params: [{ name: 'index', type: 'int' }], returns: 'int' },
        { name: 'size', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['MyLinkedList', 'addFirst', 'addFirst', 'addLast', 'get', 'removeFirst', 'size'],
          [[], [4], [7], [9], [1], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['MyLinkedList', 'addLast', 'removeFirst', 'addLast', 'get'],
          [[], [8], [], [3], [0]],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass MyLinkedList {\n\n  class Link {\n\n    int x;\n    Link next;\n\n    Link(int v, Link n) {\n      x = v;\n      next = n;\n    }\n  }\n\n  Link head;\n  int n;\n\n  public void addFirst(int v) {\n    head = new Link(v, head);\n    n++;\n  }\n\n  Link at(int i) {\n    Link p = head;\n    while (i-- > 0) p = p.next;\n    return p;\n  }\n\n  public void addLast(int v) {\n    if (n == 0) addFirst(v);\n    else {\n      at(n - 1).next = new Link(v, null);\n      n++;\n    }\n  }\n\n  public int removeFirst() {\n    int x = head.x;\n    head = head.next;\n    n--;\n    return x;\n  }\n\n  public int get(int i) {\n    return at(i).x;\n  }\n\n  public int size() {\n    return n;\n  }\n}\n',
      python:
        'class MyLinkedList:\n    def __init__(self):\n        self.head = None\n        self.n = 0\n\n    def add_first(self, val):\n        self.head = [val, self.head]\n        self.n += 1\n\n    def add_last(self, val):\n        if not self.n:\n            return self.add_first(val)\n        self.at(self.n - 1)[1] = [val, None]\n        self.n += 1\n\n    def at(self, i):\n        p = self.head\n        for _ in range(i):\n            p = p[1]\n        return p\n\n    def remove_first(self):\n        x, self.head = self.head\n        self.n -= 1\n        return x\n\n    def size(self):\n        return self.n\n\n    def get(self, index):\n        return self.at(index)[0]\n',
    },
  },
  {
    id: 'build-stack',
    title: 'Build · MyStack',
    topic: 'stack',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Provide push, pop, peek, size and isEmpty. Peek observes the most recent item. Pop returns and removes it. Both require a live item.',
    goal: 'Provide push, pop, peek, size and isEmpty. Peek observes the most recent item. Pop returns and removes it. Both require a live item.',
    statement:
      'Provide push, pop, peek, size and isEmpty. Peek observes the most recent item. Pop returns and removes it. Both require a live item.',
    signature: {
      kind: 'design',
      className: 'MyStack',
      ctor: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returns: 'void' },
        { name: 'pop', params: [], returns: 'int' },
        { name: 'peek', params: [], returns: 'int' },
        { name: 'isEmpty', params: [], returns: 'bool' },
        { name: 'size', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['MyStack', 'push', 'push', 'pop', 'peek', 'size'],
          [[], [4], [9], [], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['MyStack', 'isEmpty', 'push', 'pop', 'isEmpty'],
          [[], [], [8], [], []],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass MyStack {\n\n  Deque<Integer> undo = new ArrayDeque<>();\n\n  public void push(int x) {\n    undo.addLast(x);\n  }\n\n  public int pop() {\n    return undo.removeLast();\n  }\n\n  public int peek() {\n    return undo.getLast();\n  }\n\n  public int size() {\n    return undo.size();\n  }\n\n  public boolean isEmpty() {\n    return undo.isEmpty();\n  }\n}\n',
      python:
        'class MyStack:\n    def __init__(self):\n        self.a = []\n\n    def push(self, x):\n        self.a.append(x)\n\n    def pop(self):\n        return self.a.pop()\n\n    def peek(self):\n        return self.a[-1]\n\n    def size(self):\n        return len(self.a)\n\n    def is_empty(self):\n        return not self.a\n',
    },
  },
  {
    id: 'build-monotonic-stack',
    title: 'Build · nextGreater',
    topic: 'monotonic-stack',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'For each position return the first strictly larger value anywhere to its right or -1.',
    goal: 'For each position return the first strictly larger value anywhere to its right or -1.',
    statement: 'For each position return the first strictly larger value anywhere to its right or -1.',
    signature: {
      kind: 'function',
      name: 'nextGreater',
      params: [{ name: 'nums', type: 'int[]' }],
      returns: 'int[]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[6, 4, 5, 9]], sample: true },
      { input: [[7, 7, 8]], sample: true },
      { input: [[2]], sample: false },
      { input: [[9, 4, 1]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] nextGreater(int[] nums) {\n    Deque<Integer> pending = new ArrayDeque<>();\n    int[] out = new int[nums.length];\n    Arrays.fill(out, -1);\n    for (int i = 0; i < nums.length; i++) {\n      while (!pending.isEmpty() && nums[pending.peek()] < nums[i])\n        out[pending.pop()] = nums[i];\n      pending.push(i);\n    }\n    return out;\n  }\n}\n',
      python:
        'def next_greater(nums):\n    waiting = []\n    out = [-1] * len(nums)\n    for i, x in enumerate(nums):\n        while waiting and nums[waiting[-1]] < x:\n            out[waiting.pop()] = x\n        waiting.append(i)\n    return out\n',
    },
  },
  {
    id: 'build-queue',
    title: 'Build · CircularQueue',
    topic: 'queue',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Build a bounded FIFO buffer. Enqueue returns false when full, true on success. Front and dequeue return -1 when empty. Provide size.',
    goal: 'Build a bounded FIFO buffer. Enqueue returns false when full, true on success. Front and dequeue return -1 when empty. Provide size.',
    statement:
      'Build a bounded FIFO buffer. Enqueue returns false when full, true on success. Front and dequeue return -1 when empty. Provide size.',
    signature: {
      kind: 'design',
      className: 'CircularQueue',
      ctor: [{ name: 'capacity', type: 'int' }],
      methods: [
        { name: 'enqueue', params: [{ name: 'x', type: 'int' }], returns: 'bool' },
        { name: 'dequeue', params: [], returns: 'int' },
        { name: 'front', params: [], returns: 'int' },
        { name: 'size', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['CircularQueue', 'enqueue', 'enqueue', 'enqueue', 'dequeue', 'enqueue', 'front', 'size'],
          [[2], [5], [7], [9], [], [8], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['CircularQueue', 'front', 'dequeue', 'enqueue', 'dequeue', 'size'],
          [[1], [], [], [3], [], []],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass CircularQueue {\n\n  int[] ring;\n  int first, n;\n\n  public CircularQueue(int capacity) {\n    ring = new int[capacity];\n  }\n\n  public boolean enqueue(int x) {\n    if (n == ring.length) return false;\n    ring[(first + n) % ring.length] = x;\n    n++;\n    return true;\n  }\n\n  public int front() {\n    return n == 0 ? -1 : ring[first];\n  }\n\n  public int dequeue() {\n    if (n == 0) return -1;\n    int x = front();\n    first = (first + 1) % ring.length;\n    n--;\n    return x;\n  }\n\n  public int size() {\n    return n;\n  }\n}\n',
      python:
        'class CircularQueue:\n    def __init__(self, capacity):\n        self.a = [0] * capacity\n        self.head = self.used = 0\n\n    def enqueue(self, x):\n        if self.used == len(self.a):\n            return False\n        self.a[(self.head + self.used) % len(self.a)] = x\n        self.used += 1\n        return True\n\n    def dequeue(self):\n        if not self.used:\n            return -1\n        result = self.front()\n        self.head = (self.head + 1) % len(self.a)\n        self.used -= 1\n        return result\n\n    def front(self):\n        return self.a[self.head] if self.used else -1\n\n    def size(self):\n        return self.used\n',
    },
  },
  {
    id: 'build-intervals',
    title: 'Build · intervalIntersections',
    topic: 'intervals',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Return all overlaps between two sorted lists of internally disjoint closed ranges. Include point intersections.',
    goal: 'Return all overlaps between two sorted lists of internally disjoint closed ranges. Include point intersections.',
    statement:
      'Return all overlaps between two sorted lists of internally disjoint closed ranges. Include point intersections.',
    signature: {
      kind: 'function',
      name: 'intervalIntersections',
      params: [
        { name: 'a', type: 'int[][]' },
        { name: 'b', type: 'int[][]' },
      ],
      returns: 'int[][]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          [
            [3, 7],
            [10, 12],
          ],
          [[7, 11]],
        ],
        sample: true,
      },
      { input: [[], [[4, 5]]], sample: true },
      {
        input: [
          [[1, 9]],
          [
            [2, 3],
            [5, 8],
          ],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[][] intervalIntersections(int[][] a, int[][] b) {\n    List<int[]> out = new ArrayList<>();\n    int i = 0,\n      j = 0;\n    while (i < a.length && j < b.length) {\n      int x = Math.max(a[i][0], b[j][0]),\n        y = Math.min(a[i][1], b[j][1]);\n      if (x <= y) out.add(new int[] { x, y });\n      if (a[i][1] < b[j][1]) i++;\n      else j++;\n    }\n    return out.toArray(new int[0][]);\n  }\n}\n',
      python:
        'def interval_intersections(a, b):\n    i = j = 0\n    out = []\n    while i < len(a) and j < len(b):\n        lo, hi = max(a[i][0], b[j][0]), min(a[i][1], b[j][1])\n        if lo <= hi:\n            out.append([lo, hi])\n        if a[i][1] <= b[j][1]:\n            i += 1\n        else:\n            j += 1\n    return out\n',
    },
  },
  {
    id: 'build-trees',
    title: 'Build · traversals',
    topic: 'trees',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Return three rows containing preorder, inorder and postorder values of the binary tree, in that order.',
    goal: 'Return three rows containing preorder, inorder and postorder values of the binary tree, in that order.',
    statement:
      'Return three rows containing preorder, inorder and postorder values of the binary tree, in that order.',
    signature: {
      kind: 'function',
      name: 'traversals',
      params: [{ name: 'root', type: 'TreeNode' }],
      returns: 'list<list<int>>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[7, 4, 9, null, 6, 8]], sample: true },
      { input: [[4, null, 5, null, 11]], sample: true },
      { input: [[18]], sample: false },
      { input: [[]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<List<Integer>> traversals(TreeNode root) {\n    List<List<Integer>> rows = Arrays.asList(\n      new ArrayList<Integer>(),\n      new ArrayList<Integer>(),\n      new ArrayList<Integer>()\n    );\n    class Walk {\n\n      void visit(TreeNode t) {\n        if (t == null) return;\n        rows.get(0).add(t.val);\n        visit(t.left);\n        rows.get(1).add(t.val);\n        visit(t.right);\n        rows.get(2).add(t.val);\n      }\n    }\n    new Walk().visit(root);\n    return rows;\n  }\n}\n',
      python:
        'def traversals(root):\n    rows = [[], [], []]\n\n    def visit(t):\n        if t is None:\n            return\n        rows[0].append(t.val)\n        visit(t.left)\n        rows[1].append(t.val)\n        visit(t.right)\n        rows[2].append(t.val)\n\n    visit(root)\n    return rows\n',
    },
  },
  {
    id: 'build-bst',
    title: 'Build · BST',
    topic: 'bst',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Maintain distinct keys with insert, contains and inorder. Return ascending keys for inorder.',
    goal: 'Maintain distinct keys with insert, contains and inorder. Return ascending keys for inorder.',
    statement: 'Maintain distinct keys with insert, contains and inorder. Return ascending keys for inorder.',
    signature: {
      kind: 'design',
      className: 'BST',
      ctor: [],
      methods: [
        { name: 'insert', params: [{ name: 'val', type: 'int' }], returns: 'void' },
        { name: 'contains', params: [{ name: 'val', type: 'int' }], returns: 'bool' },
        { name: 'inorder', params: [], returns: 'list<int>' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['BST', 'insert', 'insert', 'insert', 'contains', 'contains', 'inorder'],
          [[], [8], [4], [6], [6], [1], []],
        ],
        sample: true,
      },
      {
        input: [
          ['BST', 'inorder', 'insert', 'insert', 'inorder'],
          [[], [], [7], [7], []],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass BST {\n\n  class Node {\n\n    int k;\n    Node l, r;\n\n    Node(int v) {\n      k = v;\n    }\n  }\n\n  Node root;\n\n  Node add(Node t, int x) {\n    if (t == null) return new Node(x);\n    if (x < t.k) t.l = add(t.l, x);\n    if (x > t.k) t.r = add(t.r, x);\n    return t;\n  }\n\n  public void insert(int v) {\n    root = add(root, v);\n  }\n\n  public boolean contains(int v) {\n    Node p = root;\n    while (p != null && p.k != v) p = v < p.k ? p.l : p.r;\n    return p != null;\n  }\n\n  void walk(Node t, List<Integer> a) {\n    if (t != null) {\n      walk(t.l, a);\n      a.add(t.k);\n      walk(t.r, a);\n    }\n  }\n\n  public List<Integer> inorder() {\n    List<Integer> a = new ArrayList<>();\n    walk(root, a);\n    return a;\n  }\n}\n',
      python:
        'class BST:\n    def __init__(self):\n        self.root = []\n\n    def slot(self, x):\n        p = self.root\n        while p and p[0] != x:\n            p = p[1 if x < p[0] else 2]\n        return p\n\n    def insert(self, val):\n        p = self.slot(val)\n        if not p:\n            p.extend([val, [], []])\n\n    def contains(self, val):\n        return bool(self.slot(val))\n\n    def inorder(self):\n        def read(p):\n            return read(p[1]) + [p[0]] + read(p[2]) if p else []\n\n        return read(self.root)\n',
    },
  },
  {
    id: 'build-heaps',
    title: 'Build · MinHeap',
    topic: 'heaps',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Support push, size and minimum peek and pop. Pop removes one minimum. Only nonempty heaps are read.',
    goal: 'Support push, size and minimum peek and pop. Pop removes one minimum. Only nonempty heaps are read.',
    statement:
      'Support push, size and minimum peek and pop. Pop removes one minimum. Only nonempty heaps are read.',
    signature: {
      kind: 'design',
      className: 'MinHeap',
      ctor: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returns: 'void' },
        { name: 'pop', params: [], returns: 'int' },
        { name: 'peek', params: [], returns: 'int' },
        { name: 'size', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['MinHeap', 'push', 'push', 'push', 'pop', 'peek', 'size'],
          [[], [9], [2], [2], [], [], []],
        ],
        sample: true,
      },
      {
        input: [
          ['MinHeap', 'push', 'push', 'pop', 'pop', 'size'],
          [[], [-7], [3], [], [], []],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass MinHeap {\n\n  PriorityQueue<Integer> data = new PriorityQueue<>();\n\n  public void push(int v) {\n    data.add(v);\n  }\n\n  public int pop() {\n    return data.remove();\n  }\n\n  public int peek() {\n    return data.element();\n  }\n\n  public int size() {\n    return data.size();\n  }\n}\n',
      python:
        'class MinHeap:\n    def __init__(self):\n        self.h = []\n\n    def push(self, x):\n        import heapq\n\n        heapq.heappush(self.h, x)\n\n    def pop(self):\n        import heapq\n\n        return heapq.heappop(self.h)\n\n    def peek(self):\n        return self.h[0]\n\n    def size(self):\n        return len(self.h)\n',
    },
  },
  {
    id: 'build-graphs',
    title: 'Build · bfsOrder',
    topic: 'graphs',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Traverse an undirected graph from start in breadth-first order. Vertices are numbered from zero. Consider each adjacency list in edge input order.',
    goal: 'Traverse an undirected graph from start in breadth-first order. Vertices are numbered from zero. Consider each adjacency list in edge input order.',
    statement:
      'Traverse an undirected graph from start in breadth-first order. Vertices are numbered from zero. Consider each adjacency list in edge input order.',
    signature: {
      kind: 'function',
      name: 'bfsOrder',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
        { name: 'start', type: 'int' },
      ],
      returns: 'list<int>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          4,
          [
            [0, 2],
            [0, 1],
            [2, 3],
          ],
          0,
        ],
        sample: true,
      },
      { input: [3, [], 2], sample: true },
      {
        input: [
          4,
          [
            [1, 0],
            [1, 2],
            [0, 2],
          ],
          1,
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<Integer> bfsOrder(int n, int[][] edges, int start) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) {\n      adj.get(e[0]).add(e[1]);\n      adj.get(e[1]).add(e[0]);\n    }\n    boolean[] seen = new boolean[n];\n    List<Integer> order = new ArrayList<>();\n    order.add(start);\n    seen[start] = true;\n    for (int i = 0; i < order.size(); i++) for (int j : adj.get(order.get(i)))\n      if (!seen[j]) {\n        seen[j] = true;\n        order.add(j);\n      }\n    return order;\n  }\n}\n',
      python:
        'def bfs_order(n, edges, start):\n    adj = [[] for _ in range(n)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n    order, seen = [start], {start}\n    for i in order:\n        for j in adj[i]:\n            if j not in seen:\n                seen.add(j)\n                order.append(j)\n    return order\n',
    },
  },
  {
    id: 'build-topo-sort',
    title: 'Build · topoOrder',
    topic: 'topo-sort',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Order vertices 0 through n minus one so each edge [a,b] puts a before b. Choose the smallest available key first. Return an empty list for a cycle.',
    goal: 'Order vertices 0 through n minus one so each edge [a,b] puts a before b. Choose the smallest available key first. Return an empty list for a cycle.',
    statement:
      'Order vertices 0 through n minus one so each edge [a,b] puts a before b. Choose the smallest available key first. Return an empty list for a cycle.',
    signature: {
      kind: 'function',
      name: 'topoOrder',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
      ],
      returns: 'list<int>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          3,
          [
            [2, 0],
            [1, 0],
          ],
        ],
        sample: true,
      },
      {
        input: [
          2,
          [
            [1, 0],
            [0, 1],
          ],
        ],
        sample: true,
      },
      { input: [4, []], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<Integer> topoOrder(int n, int[][] edges) {\n    int[] deg = new int[n];\n    List<List<Integer>> out = new ArrayList<>();\n    for (int i = 0; i < n; i++) out.add(new ArrayList<>());\n    for (int[] e : edges) {\n      out.get(e[0]).add(e[1]);\n      deg[e[1]]++;\n    }\n    List<Integer> order = new ArrayList<>();\n    while (order.size() < n) {\n      int i = 0;\n      while (i < n && deg[i] != 0) i++;\n      if (i == n) return Collections.emptyList();\n      deg[i] = -1;\n      order.add(i);\n      for (int j : out.get(i)) deg[j]--;\n    }\n    return order;\n  }\n}\n',
      python:
        'def topo_order(n, edges):\n    incoming = [0] * n\n    out = [[] for _ in incoming]\n    for a, b in edges:\n        incoming[b] += 1\n        out[a].append(b)\n    order = []\n    while 0 in incoming:\n        v = incoming.index(0)\n        incoming[v] = -1\n        order.append(v)\n        for w in out[v]:\n            incoming[w] -= 1\n    return order if len(order) == n else []\n',
    },
  },
  {
    id: 'build-shortest-path',
    title: 'Build · dijkstra',
    topic: 'shortest-path',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Compute minimum costs from src over directed edges [from,to,cost] with nonnegative costs and zero-based vertices. Return -1 for unreachable destinations.',
    goal: 'Compute minimum costs from src over directed edges [from,to,cost] with nonnegative costs and zero-based vertices. Return -1 for unreachable destinations.',
    statement:
      'Compute minimum costs from src over directed edges [from,to,cost] with nonnegative costs and zero-based vertices. Return -1 for unreachable destinations.',
    signature: {
      kind: 'function',
      name: 'dijkstra',
      params: [
        { name: 'n', type: 'int' },
        { name: 'edges', type: 'int[][]' },
        { name: 'src', type: 'int' },
      ],
      returns: 'int[]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          3,
          [
            [0, 1, 9],
            [0, 2, 3],
            [2, 1, 4],
          ],
          0,
        ],
        sample: true,
      },
      { input: [4, [[2, 3, 0]], 2], sample: true },
      { input: [1, [], 0], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] dijkstra(int n, int[][] edges, int src) {\n    List<List<int[]>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) adj.get(e[0]).add(e);\n    int[] d = new int[n];\n    Arrays.fill(d, -1);\n    d[src] = 0;\n    boolean[] done = new boolean[n];\n    for (;;) {\n      int u = -1;\n      for (int i = 0; i < n; i++) if (\n        !done[i] && d[i] >= 0 && (u < 0 || d[i] < d[u])\n      ) u = i;\n      if (u < 0) return d;\n      done[u] = true;\n      for (int[] e : adj.get(u))\n        if (d[e[1]] < 0 || d[e[1]] > d[u] + e[2]) d[e[1]] = d[u] + e[2];\n    }\n  }\n}\n',
      python:
        'def dijkstra(n, edges, src):\n    adj = [[] for _ in range(n)]\n    for a, b, w in edges:\n        adj[a].append((b, w))\n    costs = [float("inf")] * n\n    costs[src] = 0\n    live = set(range(n))\n    while live:\n        v = min(live, key=costs.__getitem__)\n        live.remove(v)\n        for j, w in adj[v]:\n            costs[j] = min(costs[j], costs[v] + w)\n    return [-1 if x == float("inf") else x for x in costs]\n',
    },
  },
  {
    id: 'build-union-find',
    title: 'Build · UnionFind',
    topic: 'union-find',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Start with n separate zero-based items. Union joins two groups and returns whether they merged. Connected checks membership and count returns the number of groups.',
    goal: 'Start with n separate zero-based items. Union joins two groups and returns whether they merged. Connected checks membership and count returns the number of groups.',
    statement:
      'Start with n separate zero-based items. Union joins two groups and returns whether they merged. Connected checks membership and count returns the number of groups.',
    signature: {
      kind: 'design',
      className: 'UnionFind',
      ctor: [{ name: 'n', type: 'int' }],
      methods: [
        {
          name: 'union',
          params: [
            { name: 'a', type: 'int' },
            { name: 'b', type: 'int' },
          ],
          returns: 'bool',
        },
        {
          name: 'connected',
          params: [
            { name: 'a', type: 'int' },
            { name: 'b', type: 'int' },
          ],
          returns: 'bool',
        },
        { name: 'count', params: [], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['UnionFind', 'union', 'union', 'connected', 'union', 'count'],
          [[4], [0, 1], [1, 2], [0, 2], [0, 2], []],
        ],
        sample: true,
      },
      {
        input: [
          ['UnionFind', 'connected', 'union', 'count'],
          [[2], [0, 1], [1, 1], []],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass UnionFind {\n\n  int[] p;\n  int groups;\n\n  public UnionFind(int n) {\n    groups = n;\n    p = new int[n];\n    for (int i = 0; i < n; i++) p[i] = i;\n  }\n\n  int root(int i) {\n    while (i != p[i]) {\n      p[i] = p[p[i]];\n      i = p[i];\n    }\n    return i;\n  }\n\n  public boolean connected(int a, int b) {\n    return root(a) == root(b);\n  }\n\n  public int count() {\n    return groups;\n  }\n\n  public boolean union(int a, int b) {\n    a = root(a);\n    b = root(b);\n    if (a == b) return false;\n    p[a] = b;\n    groups--;\n    return true;\n  }\n}\n',
      python:
        'class UnionFind:\n    def __init__(self, n):\n        self.p = list(range(n))\n        self.groups = n\n\n    def root(self, i):\n        while i != self.p[i]:\n            self.p[i] = self.p[self.p[i]]\n            i = self.p[i]\n        return i\n\n    def union(self, a, b):\n        x, y = self.root(a), self.root(b)\n        if x == y:\n            return False\n        self.p[x] = y\n        self.groups -= 1\n        return True\n\n    def connected(self, a, b):\n        return self.root(a) == self.root(b)\n\n    def count(self):\n        return self.groups\n',
    },
  },
  {
    id: 'build-greedy',
    title: 'Build · makeChange',
    topic: 'greedy',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Pay a nonnegative amount using as few tokens of values 16, 8, 4, 2 and 1 as possible. Return five counts in that order.',
    goal: 'Pay a nonnegative amount using as few tokens of values 16, 8, 4, 2 and 1 as possible. Return five counts in that order.',
    statement:
      'Pay a nonnegative amount using as few tokens of values 16, 8, 4, 2 and 1 as possible. Return five counts in that order.',
    signature: {
      kind: 'function',
      name: 'makeChange',
      params: [{ name: 'amount', type: 'int' }],
      returns: 'int[]',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [27], sample: true },
      { input: [0], sample: true },
      { input: [32], sample: false },
      { input: [15], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int[] makeChange(int amount) {\n    int[] out = new int[5];\n    for (int i = 0; i < 5; i++) {\n      int v = 16 >> i;\n      out[i] = amount / v;\n      amount %= v;\n    }\n    return out;\n  }\n}\n',
      python:
        'def make_change(amount):\n    out = []\n    for token in (16, 8, 4, 2, 1):\n        copies, amount = divmod(amount, token)\n        out.append(copies)\n    return out\n',
    },
  },
  {
    id: 'build-dp-1d',
    title: 'Build · countWays',
    topic: 'dp-1d',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Count ordered step sequences totaling n. Allowed steps are distinct positive integers. Count the empty route for n equal to zero.',
    goal: 'Count ordered step sequences totaling n. Allowed steps are distinct positive integers. Count the empty route for n equal to zero.',
    statement:
      'Count ordered step sequences totaling n. Allowed steps are distinct positive integers. Count the empty route for n equal to zero.',
    signature: {
      kind: 'function',
      name: 'countWays',
      params: [
        { name: 'n', type: 'int' },
        { name: 'steps', type: 'int[]' },
      ],
      returns: 'int',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [4, [1, 3]], sample: true },
      { input: [0, [3]], sample: true },
      { input: [7, [2, 4]], sample: false },
      { input: [9, [2, 3]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int countWays(int n, int[] steps) {\n    int[] dp = new int[n + 1];\n    dp[0] = 1;\n    for (int i = 1; i <= n; i++) for (int step : steps)\n      if (step <= i) dp[i] += dp[i - step];\n    return dp[n];\n  }\n}\n',
      python:
        'def count_ways(n, steps):\n    count = [1]\n    for i in range(1, n + 1):\n        count.append(sum(count[i - v] for v in steps if v <= i))\n    return count[n]\n',
    },
  },
  {
    id: 'build-dp-2d',
    title: 'Build · longestCommonSubstring',
    topic: 'dp-2d',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'Measure the longest common contiguous block in two strings.',
    goal: 'Measure the longest common contiguous block in two strings.',
    statement: 'Measure the longest common contiguous block in two strings.',
    signature: {
      kind: 'function',
      name: 'longestCommonSubstring',
      params: [
        { name: 'a', type: 'string' },
        { name: 'b', type: 'string' },
      ],
      returns: 'int',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: ['mint', 'tint'], sample: true },
      { input: ['fern', 'oak'], sample: true },
      { input: ['xaby', 'ab'], sample: false },
      { input: ['', 'wave'], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int longestCommonSubstring(String a, String b) {\n    int[] row = new int[b.length() + 1];\n    int best = 0;\n    for (char c : a.toCharArray())\n      for (int j = b.length(); j > 0; j--) {\n        row[j] = c == b.charAt(j - 1) ? row[j - 1] + 1 : 0;\n        best = Math.max(best, row[j]);\n      }\n    return best;\n  }\n}\n',
      python:
        'def longest_common_substring(a, b):\n    prev = [0] * (len(b) + 1)\n    best = 0\n    for x in a:\n        row = [0]\n        for j, y in enumerate(b):\n            row.append(prev[j] + 1 if x == y else 0)\n        best = max(best, max(row))\n        prev = row\n    return best\n',
    },
  },
  {
    id: 'build-dp-knapsack',
    title: 'Build · knapsack',
    topic: 'dp-knapsack',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Choose items at most once. Return the largest total value within the weight capacity. Weights are positive.',
    goal: 'Choose items at most once. Return the largest total value within the weight capacity. Weights are positive.',
    statement:
      'Choose items at most once. Return the largest total value within the weight capacity. Weights are positive.',
    signature: {
      kind: 'function',
      name: 'knapsack',
      params: [
        { name: 'weights', type: 'int[]' },
        { name: 'values', type: 'int[]' },
        { name: 'capacity', type: 'int' },
      ],
      returns: 'int',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[3], [8], 6], sample: true },
      { input: [[2, 3, 6], [5, 6, 9], 6], sample: true },
      { input: [[7, 9], [2, 4], 0], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public int knapsack(int[] weights, int[] values, int capacity) {\n    int[] best = new int[capacity + 1];\n    for (int i = 0; i < weights.length; i++) for (\n      int j = capacity;\n      j >= weights[i];\n      j--\n    ) best[j] = Math.max(best[j], best[j - weights[i]] + values[i]);\n    return best[capacity];\n  }\n}\n',
      python:
        'def knapsack(weights, values, capacity):\n    best = [0] * (capacity + 1)\n    for w, v in zip(weights, values):\n        for i in range(capacity, w - 1, -1):\n            best[i] = max(best[i], v + best[i - w])\n    return best[capacity]\n',
    },
  },
  {
    id: 'build-backtracking',
    title: 'Build · combine',
    topic: 'backtracking',
    pattern: 'design',
    difficulty: 'Easy',
    summary: 'List all increasing selections of k distinct numbers from 1 through n in lexicographic order.',
    goal: 'List all increasing selections of k distinct numbers from 1 through n in lexicographic order.',
    statement: 'List all increasing selections of k distinct numbers from 1 through n in lexicographic order.',
    signature: {
      kind: 'function',
      name: 'combine',
      params: [
        { name: 'n', type: 'int' },
        { name: 'k', type: 'int' },
      ],
      returns: 'list<list<int>>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [3, 2], sample: true },
      { input: [5, 3], sample: true },
      { input: [4, 0], sample: false },
      { input: [2, 2], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<List<Integer>> combine(int n, int k) {\n    List<List<Integer>> all = new ArrayList<>();\n    List<Integer> path = new ArrayList<>();\n    class Search {\n\n      void go(int start) {\n        if (path.size() == k) {\n          all.add(new ArrayList<>(path));\n          return;\n        }\n        for (int x = start; x <= n - k + path.size() + 1; x++) {\n          path.add(x);\n          go(x + 1);\n          path.remove(path.size() - 1);\n        }\n      }\n    }\n    new Search().go(1);\n    return all;\n  }\n}\n',
      python:
        'def combine(n, k):\n    result = []\n\n    def visit(path, start):\n        if len(path) == k:\n            result.append(path.copy())\n            return\n        for x in range(start, n - (k - len(path)) + 2):\n            path.append(x)\n            visit(path, x + 1)\n            path.pop()\n\n    visit([], 1)\n    return result\n',
    },
  },
  {
    id: 'build-tries',
    title: 'Build · PrefixCounter',
    topic: 'tries',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'Insert lowercase words, counting duplicates. CountWord counts exact matches and countPrefix includes all words starting with the supplied prefix.',
    goal: 'Insert lowercase words, counting duplicates. CountWord counts exact matches and countPrefix includes all words starting with the supplied prefix.',
    statement:
      'Insert lowercase words, counting duplicates. CountWord counts exact matches and countPrefix includes all words starting with the supplied prefix.',
    signature: {
      kind: 'design',
      className: 'PrefixCounter',
      ctor: [],
      methods: [
        { name: 'insert', params: [{ name: 'word', type: 'string' }], returns: 'void' },
        { name: 'countWord', params: [{ name: 'word', type: 'string' }], returns: 'int' },
        { name: 'countPrefix', params: [{ name: 'prefix', type: 'string' }], returns: 'int' },
      ],
    },
    builtin: true,
    compare: 'exact',
    tests: [
      {
        input: [
          ['PrefixCounter', 'insert', 'insert', 'countWord', 'countPrefix'],
          [[], ['art'], ['artist'], ['art'], ['art']],
        ],
        sample: true,
      },
      {
        input: [
          ['PrefixCounter', 'insert', 'insert', 'countWord', 'countPrefix', 'countWord'],
          [[], ['oak'], ['oak'], ['oak'], ['o'], ['ox']],
        ],
        sample: false,
      },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass PrefixCounter {\n\n  Map<Character, PrefixCounter> child = new HashMap<>();\n  int pass, end;\n\n  public void insert(String s) {\n    PrefixCounter p = this;\n    p.pass++;\n    for (char c : s.toCharArray()) {\n      p = p.child.computeIfAbsent(c, k -> new PrefixCounter());\n      p.pass++;\n    }\n    p.end++;\n  }\n\n  PrefixCounter read(String s) {\n    PrefixCounter p = this;\n    for (char c : s.toCharArray()) {\n      p = p.child.get(c);\n      if (p == null) break;\n    }\n    return p;\n  }\n\n  public int countWord(String w) {\n    PrefixCounter p = read(w);\n    return p == null ? 0 : p.end;\n  }\n\n  public int countPrefix(String w) {\n    PrefixCounter p = read(w);\n    return p == null ? 0 : p.pass;\n  }\n}\n',
      python:
        'class PrefixCounter:\n    def __init__(self):\n        self.children = {}\n        self.hits = self.ends = 0\n\n    def insert(self, word):\n        node = self\n        node.hits += 1\n        for c in word:\n            node = node.children.setdefault(c, PrefixCounter())\n            node.hits += 1\n        node.ends += 1\n\n    def find(self, s):\n        p = self\n        for c in s:\n            if c not in p.children:\n                return None\n            p = p.children[c]\n        return p\n\n    def count_word(self, word):\n        t = self.find(word)\n        return t.ends if t else 0\n\n    def count_prefix(self, prefix):\n        t = self.find(prefix)\n        return t.hits if t else 0\n',
    },
  },
  {
    id: 'build-bits',
    title: 'Build · subsetsByMask',
    topic: 'bits',
    pattern: 'design',
    difficulty: 'Easy',
    summary:
      'List subsets of up to ten distinct integers in increasing mask order. Bit zero selects the first element. Preserve item order within rows.',
    goal: 'List subsets of up to ten distinct integers in increasing mask order. Bit zero selects the first element. Preserve item order within rows.',
    statement:
      'List subsets of up to ten distinct integers in increasing mask order. Bit zero selects the first element. Preserve item order within rows.',
    signature: {
      kind: 'function',
      name: 'subsetsByMask',
      params: [{ name: 'nums', type: 'int[]' }],
      returns: 'list<list<int>>',
    },
    builtin: true,
    compare: 'exact',
    tests: [
      { input: [[8, 4, 7]], sample: true },
      { input: [[]], sample: true },
      { input: [[6, 9]], sample: false },
    ],
    ref: {
      java: 'import java.util.*;\n\nclass Solution {\n\n  public List<List<Integer>> subsetsByMask(int[] nums) {\n    List<List<Integer>> rows = new ArrayList<>();\n    for (int mask = 0; mask < 1 << nums.length; mask++) {\n      List<Integer> part = new ArrayList<>();\n      for (int i = 0; i < nums.length; i++) if (\n        (mask & (1 << i)) != 0\n      ) part.add(nums[i]);\n      rows.add(part);\n    }\n    return rows;\n  }\n}\n',
      python:
        'def subsets_by_mask(nums):\n    return [\n        [v for i, v in enumerate(nums) if mask & (1 << i)]\n        for mask in range(1 << len(nums))\n    ]\n',
    },
  },
];
export const BUILD_BY_TOPIC = Object.fromEntries(BUILD_TASKS.map((t) => [t.topic, t]));
export const BUILD_BY_ID = Object.fromEntries(BUILD_TASKS.map((t) => [t.id, t]));
