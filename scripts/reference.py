"""Small-input oracles for DSA Forge. Prefer direct enumeration over optimal speed here."""

import json
import sys
from bisect import bisect_left
from collections import Counter, deque
from functools import cache
from itertools import accumulate, chain, combinations, groupby, permutations, product
from math import comb, prod, inf


def commonprefix(words):
    first = words[0]
    for i, column in enumerate(zip(*words)):
        if len(set(column)) > 1:
            return first[:i]
    return first[:min(map(len, words))]
from statistics import median


def segments(a):
    for end in range(1, len(a) + 1):
        for start in range(end):
            yield a[start:end]


def subsets(a):
    return [list(s) for n in range(len(a) + 1) for s in combinations(a, n)]


def pal(s):
    letters = [c.lower() for c in s if c.isalnum()]
    return letters == letters[::-1]


def pair(a, k, offset):
    return next(
        [i + offset, j + offset]
        for i, j in combinations(range(len(a)), 2)
        if a[i] + a[j] == k
    )


def groups(a):
    return [list(words) for _, words in groupby(sorted(a, key=sorted), sorted)]


def fib(n):
    x, y = 0, 1
    for _ in range(n):
        x, y = y, x + y
    return x


def merge(a):
    result = []
    for l, r in sorted(a):
        if result and l <= result[-1][1]:
            result[-1][1] = max(result[-1][1], r)
        else:
            result.append([l, r])
    return result


def balanced(s):
    pending = []
    for c in s:
        if c in "([{":
            pending.append(")]}"["([{".index(c)])
        elif not pending or pending.pop() != c:
            return False
    return not pending


def postfix(a):
    values = []
    for t in a:
        if t in ("+", "-", "*", "/"):
            y, x = values.pop(), values.pop()
            values.append(
                int(x / y) if t == "/" else {"+": x + y, "-": x - y, "*": x * y}[t]
            )
        else:
            values.append(int(t))
    return values.pop()


def hops(a):
    cost = [0] + [inf] * (len(a) - 1)
    for j in range(1, len(a)):
        cost[j] = min((cost[i] + 1 for i in range(j) if i + a[i] >= j), default=inf)
    return cost[-1] if cost[-1] != inf else -1


def circuit(a, b):
    delta = [x - y for x, y in zip(a, b)]
    return next(
        (i for i in range(len(a)) if min(accumulate(delta[i:] + delta[:i])) >= 0), -1
    )


def tree(a):
    if not a:
        return None
    data = iter(a)
    root = [next(data)]
    frontier = [root]
    for branch in frontier:
        for _ in range(2):
            value = next(data, None)
            child = None if value is None else [value]
            branch.append(child)
            if child:
                frontier.append(child)
    return root


def levels(a):
    row = [tree(a)] if a else []
    result = []
    while row:
        result.append([n[0] for n in row])
        row = [c for n in row for c in n[1:] if c]
    return result


def mirror(a):
    queue = [tree(a)]
    for n in queue:
        if n:
            queue.extend([n[2], n[1]])
    while queue and not queue[-1]:
        queue.pop()
    return [n and n[0] for n in queue]


def diameter(t):
    if not t:
        return 0, 0
    a, x = diameter(t[1])
    b, y = diameter(t[2])
    return 1 + max(a, b), max(a + b, x, y)


def inorder(t):
    return inorder(t[1]) + [t[0]] + inorder(t[2]) if t else []


def ancestor(t, l, h):
    while not l <= t[0] <= h:
        t = t[1 if t[0] > h else 2]
    return t[0]


def stone(a):
    while len(a) > 1:
        a = sorted(a)
        x, y = a.pop(), a.pop()
        if x != y:
            a.append(x - y)
    return sum(a)


def cells(a):
    return {(r, c): v for r, row in enumerate(a) for c, v in enumerate(row)}


def near(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1]) == 1


def region(points, start):
    found = {start}
    while True:
        more = {p for p in points - found if any(near(p, q) for q in found)}
        if not more:
            return found
        found.update(more)


def paint(a, r, c, v):
    for i, j in region({p for p, x in cells(a).items() if x == a[r][c]}, (r, c)):
        a[i][j] = v
    return a


def islands(a):
    land = {p for p, x in cells(a).items() if x == "1"}
    n = 0
    while land:
        land -= region(land, next(iter(land)))
        n += 1
    return n


def spread(a):
    d = cells(a)
    steps = 0
    while 1 in d.values():
        nxt = {
            p: 2
            for p, x in d.items()
            if x == 1 and any(y == 2 and near(p, q) for q, y in d.items())
        }
        if not nxt:
            return -1
        d.update(nxt)
        steps += 1
    return steps


def route(a):
    open_cells = {p for p, x in cells(a).items() if not x}
    visit = [((0, 0), 1)] if (0, 0) in open_cells else []
    for (i, j), size in visit:
        if i == j == len(a) - 1:
            return size
        open_cells.discard((i, j))
        neighbors = {(r, c) for r, c in open_cells if max(abs(i - r), abs(j - c)) == 1}
        open_cells -= neighbors
        visit.extend((q, size + 1) for q in neighbors)
    return -1


def acyclic(n, e):
    return any(
        all(order.index(a) > order.index(b) for a, b in e)
        for order in permutations(range(n))
    )


def delay(e, n, k):
    times = {i: inf for i in range(1, n + 1)}
    times[k] = 0
    for _ in range(n):
        for u, v, w in e:
            times[v] = min(times[v], times[u] + w)
    return -1 if inf in times.values() else max(times.values())


def components(a):
    unseen = set(range(len(a)))
    groups = 0
    while unseen:
        stack = [unseen.pop()]
        for r in stack:
            fresh = {c for c in unseen if a[r][c]}
            unseen -= fresh
            stack.extend(fresh)
        groups += 1
    return groups


def cycle(edges):
    for i in reversed(range(len(edges))):
        a = [[0] * len(edges) for _ in edges]
        for u, v in edges[:i] + edges[i + 1 :]:
            a[u - 1][v - 1] = a[v - 1][u - 1] = 1
        if components(a) == 1:
            return edges[i]


def loot(a):
    return max(
        [0]
        + [
            sum(a[i] for i in s)
            for s in subsets(range(len(a)))
            if all(i + 1 not in s for i in s)
        ]
    )


def coins(a, n):
    possible = {0}
    for i in range(n + 1):
        if n in possible:
            return i
        possible = {x + y for x in possible for y in a if x + y <= n}
    return -1


def decode(s):
    if not s:
        return 1
    if s.startswith("0"):
        return 0
    return decode(s[1:]) + (decode(s[2:]) if len(s) > 1 and int(s[:2]) <= 26 else 0)


def split_words(s, a):
    return not s or any(s.startswith(w) and split_words(s[len(w) :], a) for w in a)


def pathsum(a):
    if len(a) == 1:
        return sum(a[0])
    if len(a[0]) == 1:
        return sum(row[0] for row in a)
    return a[0][0] + min(pathsum(a[1:]), pathsum([r[1:] for r in a]))


def lcs(a, b):
    return max(len(s) for s in subsets(a) if s in subsets(b))


@cache
def distance(a, b):
    if not a or not b:
        return len(a) + len(b)
    if a[0] == b[0]:
        return distance(a[1:], b[1:])
    return 1 + min(distance(a[1:], b), distance(a, b[1:]), distance(a[1:], b[1:]))


def ways(a, k):
    if k == 0:
        return [[]]
    return [[x] + s for i, x in enumerate(a) if x <= k for s in ways(a[i:], k - x)]


def trace(a, s):
    def match(d, word, prev):
        return not word or any(
            v == word[0]
            and (prev is None or near(p, prev))
            and match({k: x for k, x in d.items() if k != p}, word[1:], p)
            for p, v in d.items()
        )

    return match(cells(a), s, None)


def queens(n):
    return sum(
        all(len({i + sign * x for i, x in enumerate(p)}) == n for sign in (1, -1))
        for p in permutations(range(n))
    )


class MinStack(list):
    push = list.append

    def top(self):
        return self[-1]

    def pop(self):
        del self[-1]

    def getMin(self):
        return min(self)


class RecentCounter(list):
    def ping(self, t):
        self.append(t)
        return sum(x >= t - 3000 for x in self)


class MedianFinder(list):
    addNum = list.append

    def findMedian(self):
        return median(self)


class Trie(set):
    insert = set.add
    search = set.__contains__

    def startsWith(self, s):
        return any(w.startswith(s) for w in self)


class WordDictionary(set):
    addWord = set.add

    def search(self, s):
        return any(
            len(w) == len(s) and all(c == "." or c == v for c, v in zip(s, w))
            for w in self
        )


class LRUCache:
    def __init__(self, n):
        self.n = n
        self.live = {}

    def get(self, k):
        if k not in self.live:
            return -1
        self.live[k] = self.live.pop(k)
        return self.live[k]

    def put(self, k, v):
        self.live.pop(k, None)
        self.live[k] = v
        if len(self.live) > self.n:
            del self.live[next(iter(self.live))]


def design(names, args):
    classes = {
        cls.__name__: cls
        for cls in [
            MinStack,
            RecentCounter,
            MedianFinder,
            Trie,
            WordDictionary,
            LRUCache,
        ]
    }
    obj = classes[names[0]](*args[0])
    return [None] + [
        getattr(obj, m)(*a)
        for m, a in zip(names[1:], args[1:])
        if not m.startswith("_")
    ]


R = {
    "running-sum-of-1d-array": lambda a: list(accumulate(a)),
    "best-time-to-buy-and-sell-stock": lambda a: max(
        [0] + [y - x for x, y in combinations(a, 2)]
    ),
    "maximum-subarray": lambda a: max(map(sum, segments(a))),
    "product-of-array-except-self": lambda a: [
        prod(a[:i] + a[i + 1 :]) for i in range(len(a))
    ],
    "move-zeroes": lambda a: sorted(a, key=lambda x: x == 0),
    "find-pivot-index": lambda a: next(
        (i for i in range(len(a)) if sum(a[:i]) == sum(a[i + 1 :])), -1
    ),
    "subarray-sum-equals-k": lambda a, k: sum(sum(s) == k for s in segments(a)),
    "valid-palindrome": lambda s: pal(s),
    "valid-anagram": lambda a, b: Counter(a) == Counter(b),
    "longest-common-prefix": lambda a: commonprefix(a),
    "reverse-words-in-a-string": lambda s: " ".join(s.split()[::-1]),
    "two-sum": lambda a, k: pair(a, k, 0),
    "contains-duplicate": lambda a: len(a) != len(set(a)),
    "group-anagrams": lambda a: groups(a),
    "longest-consecutive-sequence": lambda a: max(
        [0]
        + [
            len(list(g))
            for _, g in groupby(enumerate(sorted(set(a))), lambda z: z[1] - z[0])
        ]
    ),
    "two-sum-ii-input-array-is-sorted": lambda a, k: pair(a, k, 1),
    "squares-of-a-sorted-array": lambda a: sorted(x * x for x in a),
    "3sum": lambda a: [
        list(z)
        for z in sorted(set(z for z in combinations(sorted(a), 3) if sum(z) == 0))
    ],
    "container-with-most-water": lambda a: max(
        (j - i) * min(a[i], a[j]) for i, j in combinations(range(len(a)), 2)
    ),
    "trapping-rain-water": lambda a: sum(
        min(max(a[: i + 1]), max(a[i:])) - v for i, v in enumerate(a)
    ),
    "maximum-sum-subarray-of-size-k": lambda a, k: max(
        sum(a[i : i + k]) for i in range(len(a) - k + 1)
    ),
    "longest-substring-without-repeating-characters": lambda s: max(
        [0] + [len(t) for t in segments(s) if len(set(t)) == len(t)]
    ),
    "minimum-size-subarray-sum": lambda k, a: min(
        (len(t) for t in segments(a) if sum(t) >= k), default=0
    ),
    "longest-repeating-character-replacement": lambda s, k: max(
        len(t) for t in segments(s) if len(t) - max(Counter(t).values()) <= k
    ),
    "permutation-in-string": lambda a, b: any(
        Counter(t) == Counter(a) for t in segments(b)
    ),
    "minimum-window-substring": lambda s, t: min(
        (v for v in segments(s) if not (Counter(t) - Counter(v))), key=len, default=""
    ),
    "fibonacci-number": lambda n: fib(n),
    "powx-n": lambda x, n: x**n,
    "sort-an-array": lambda a: sorted(a),
    "sort-colors": lambda a: sorted(a),
    "merge-intervals": lambda a: merge(a),
    "binary-search": lambda a, x: a.index(x) if x in a else -1,
    "search-insert-position": lambda a, x: bisect_left(a, x),
    "find-first-and-last-position-of-element-in-sorted-array": lambda a, x: (
        [a.index(x), len(a) - 1 - a[::-1].index(x)] if x in a else [-1, -1]
    ),
    "search-in-rotated-sorted-array": lambda a, x: a.index(x) if x in a else -1,
    "find-minimum-in-rotated-sorted-array": lambda a: min(a),
    "koko-eating-bananas": lambda a, h: next(
        k for k in range(1, max(a) + 1) if sum((x + k - 1) // k for x in a) <= h
    ),
    "reverse-linked-list": lambda a: a[::-1],
    "merge-two-sorted-lists": lambda a, b: sorted(a + b),
    "middle-of-the-linked-list": lambda a: a[len(a) // 2 :],
    "remove-nth-node-from-end-of-list": lambda a, n: (
        a[: len(a) - n] + a[len(a) - n + 1 :]
    ),
    "add-two-numbers": lambda a, b: list(
        map(int, str(sum(int("".join(map(str, z[::-1]))) for z in (a, b)))[::-1])
    ),
    "merge-k-sorted-lists": lambda a: sorted(chain.from_iterable(a)),
    "valid-parentheses": lambda s: balanced(s),
    "evaluate-reverse-polish-notation": lambda a: postfix(a),
    "min-stack": design,
    "daily-temperatures": lambda a: [
        next((j - i for j in range(i + 1, len(a)) if a[j] > v), 0)
        for i, v in enumerate(a)
    ],
    "next-greater-element-ii": lambda a: [
        next((x for x in a[i + 1 :] + a[:i] if x > v), -1) for i, v in enumerate(a)
    ],
    "largest-rectangle-in-histogram": lambda a: max(
        min(v) * len(v) for v in segments(a)
    ),
    "sliding-window-maximum": lambda a, k: [
        max(a[i : i + k]) for i in range(len(a) - k + 1)
    ],
    "number-of-recent-calls": design,
    "non-overlapping-intervals": lambda a: (
        len(a)
        - max(
            len(z)
            for z in subsets(sorted(a))
            if all(x[1] <= y[0] for x, y in zip(z, z[1:]))
        )
    ),
    "meeting-rooms-ii": lambda a: max(sum(l <= t < r for l, r in a) for t, _ in a),
    "jump-game": lambda a: hops(a) != -1,
    "jump-game-ii": lambda a: hops(a),
    "gas-station": lambda a, b: circuit(a, b),
    "maximum-depth-of-binary-tree": lambda a: len(levels(a)),
    "invert-binary-tree": lambda a: mirror(a),
    "diameter-of-binary-tree": lambda a: diameter(tree(a))[1],
    "binary-tree-level-order-traversal": lambda a: levels(a),
    "binary-tree-right-side-view": lambda a: [z[-1] for z in levels(a)],
    "same-tree": lambda a, b: tree(a) == tree(b),
    "validate-binary-search-tree": lambda a: (
        inorder(tree(a)) == sorted(set(inorder(tree(a))))
    ),
    "kth-smallest-element-in-a-bst": lambda a, k: inorder(tree(a))[k - 1],
    "lowest-common-ancestor-of-a-binary-search-tree": lambda a, p, q: ancestor(
        tree(a), min(p, q), max(p, q)
    ),
    "kth-largest-element-in-an-array": lambda a, k: sorted(a)[-k],
    "last-stone-weight": lambda a: stone(a),
    "top-k-frequent-elements": lambda a, k: [x for x, _ in Counter(a).most_common(k)],
    "k-closest-points-to-origin": lambda a, k: sorted(
        a, key=lambda v: sum(x * x for x in v)
    )[:k],
    "find-median-from-data-stream": design,
    "flood-fill": lambda a, r, c, v: paint(a, r, c, v),
    "number-of-islands": lambda a: islands(a),
    "rotting-oranges": lambda a: spread(a),
    "shortest-path-in-binary-matrix": lambda a: route(a),
    "course-schedule": lambda n, e: acyclic(n, e),
    "network-delay-time": lambda e, n, k: delay(e, n, k),
    "number-of-provinces": lambda a: components(a),
    "redundant-connection": lambda e: cycle(e),
    "climbing-stairs": lambda n: fib(n + 1),
    "house-robber": lambda a: loot(a),
    "coin-change": lambda a, n: coins(a, n),
    "decode-ways": lambda s: decode(s),
    "word-break": lambda s, a: split_words(s, a),
    "unique-paths": lambda m, n: comb(m + n - 2, n - 1),
    "minimum-path-sum": lambda a: pathsum(a),
    "longest-common-subsequence": lambda a, b: lcs(a, b),
    "edit-distance": lambda a, b: distance(a, b),
    "longest-increasing-subsequence": lambda a: max(
        len(z) for z in subsets(a) if z == sorted(set(z))
    ),
    "partition-equal-subset-sum": lambda a: any(
        2 * sum(z) == sum(a) for z in subsets(a)
    ),
    "target-sum": lambda a, k: sum(2 * sum(z) - sum(a) == k for z in subsets(a)),
    "subsets": lambda a: subsets(a),
    "permutations": lambda a: list(map(list, permutations(a))),
    "combination-sum": lambda a, k: ways(a, k),
    "generate-parentheses": lambda n: [
        "".join(s) for s in product("()", repeat=2 * n) if balanced(s)
    ],
    "word-search": lambda a, s: trace(a, s),
    "n-queens-ii": lambda n: queens(n),
    "implement-trie-prefix-tree": design,
    "design-add-and-search-words-data-structure": design,
    "lru-cache": design,
    "single-number": lambda a: next(x for x, c in Counter(a).items() if c == 1),
    "number-of-1-bits": lambda n: n.bit_count(),
    "counting-bits": lambda n: [i.bit_count() for i in range(n + 1)],
    "missing-number": lambda a: sum(range(len(a) + 1)) - sum(a),
}
if __name__ == "__main__":
    with open(sys.argv[1]) as source:
        rows = json.load(source)
    answers = {
        p["id"]: [R[p["id"]](*t["input"]) for t in p["tests"]]
        for p in rows
        if p["builtin"]
    }
    with open(sys.argv[2], "w") as target:
        json.dump(answers, target)
