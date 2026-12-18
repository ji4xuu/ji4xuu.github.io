# collections

`collections` provides specialized containers for counting, grouping, queues, and other common data-processing patterns.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Counter(iterable_or_mapping)` | Count occurrences. Missing keys return zero. |
| `c.most_common(n=None)` | Return `(element, count)` pairs ordered by frequency. |
| `c.update(iterable)` | Add occurrences to existing counts. |
| `c.subtract(iterable)` | Subtract occurrences from existing counts. |
| `c.elements()` | Iterate over elements according to their positive counts. |
| `c.total()` | Return the sum of all counts (Python 3.10+). |
| `defaultdict(factory)` | Create missing values using a default factory. |
| `deque(iterable=(), maxlen=None)` | Create a double-ended queue. |
| `q.append(x), q.appendleft(x)` | Insert at the right or left end. |
| `q.pop(), q.popleft()` | Remove and return an item from either end. |
| `q.rotate(n=1)` | Rotate right for positive `n`, left for negative `n`. |
| `namedtuple(typename, field_names)` | Create a tuple subclass with named fields. |
| `ChainMap(*maps)` | Combine multiple mappings into a single lookup view. |

## Counter

```python
from collections import Counter

counts = Counter("banana")

assert counts["a"] == 3
assert counts["z"] == 0
assert counts.most_common(2) == [("a", 3), ("n", 2)]

counts.update("ab")
assert counts["a"] == 4

counts.subtract("an")
assert counts["a"] == 3

assert counts.total() == 6
```

## defaultdict

```python
from collections import defaultdict

groups = defaultdict(list)

for key, value in [("x", 1), ("y", 2), ("x", 3)]:
    groups[key].append(value)

assert dict(groups) == {"x": [1, 3], "y": [2]}

counts = defaultdict(int)

for char in "banana":
    counts[char] += 1

assert counts["a"] == 3
```

## deque

```python
from collections import deque

queue = deque([1, 2, 3])

queue.appendleft(0)
queue.append(4)

assert queue.popleft() == 0
assert queue.pop() == 4

queue.rotate(1)
assert list(queue) == [3, 1, 2]
```

## Common Mistakes

- `defaultdict.get(key)` does not invoke the default factory.
- Setting a `Counter` entry to zero does not remove its key.
- Unlike ordinary dictionaries, `Counter.update()` adds counts instead of simply replacing values.
- `deque` provides efficient insertion and removal at both ends, but accessing middle elements is slower than list indexing.
- A bounded deque silently discards elements from the opposite end when its capacity is exceeded.

## Related Topics

- [Collections](../../core/collections.md)
- [itertools](itertools.md)

## References

- [collections — Python Documentation](https://docs.python.org/3.12/library/collections.html)