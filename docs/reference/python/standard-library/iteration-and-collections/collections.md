# collections

`collections` provides specialized containers that express common counting, grouping, and queue operations more directly than general-purpose containers.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Counter(iterable_or_mapping)` | Dictionary-like tally. Missing keys read as zero. |
| `counter.most_common(n=None), counter.update(iterable)` | List of `(value, count)` pairs by frequency, or increment counts. |
| `defaultdict(factory)` | Dict that calls the factory for missing keys accessed via subscription. |
| `deque(iterable=(), maxlen=None)` | Double-ended queue with optional bounded capacity. |
| `deque.appendleft(x), popleft(), rotate(n=1)` | Insert at left, remove and return leftmost item, or rotate in place. |
| `namedtuple(typename, field_names)` | Create a tuple subclass with named fields. |
| `ChainMap(*maps)` | Present multiple dictionaries as one mapping. Writes target the first. |

## Examples

```python
from collections import Counter, defaultdict, deque, namedtuple

assert Counter("banana").most_common(2) == [("a", 3), ("n", 2)]
assert Counter("abc")["z"] == 0
groups = defaultdict(list)
for key, value in [("x", 1), ("y", 2), ("x", 3)]:
    groups[key].append(value)
assert dict(groups) == {"x": [1, 3], "y": [2]}
queue = deque([1, 2], maxlen=2)
queue.append(3)
assert list(queue) == [2, 3]
assert queue.popleft() == 2
Point = namedtuple("Point", "x y")
assert Point(1, 2).x == 1
```

## Common Mistakes

- `defaultdict.get(key)` behaves like ordinary `dict.get` and does not call the default factory.
- Assigning a Counter key to zero does not remove it. Delete the key if absence matters.
- `deque` supports efficient appends and pops at both ends. Indexing the middle is slower than indexing a list.
- A deque with `maxlen` silently discards items from the opposite end when appended beyond capacity.

## Related Topics

- [Collections](../../core/collections.md)
- [itertools](itertools.md)
- [Classes and Objects](../../core/classes-and-objects.md)

## References

- [collections — Python documentation](https://docs.python.org/3.12/library/collections.html)
