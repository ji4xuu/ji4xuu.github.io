# Collections

Python provides built-in containers for different data storage and lookup requirements: `list`, `tuple`, `dict`, and `set`.

## Container Selection

| Type | Ordered | Mutable | Typical usage |
| --- | --- | --- | --- |
| `list` | Yes | Yes | Indexed sequences |
| `tuple` | Yes | No | Grouping values, dictionary keys |
| `dict` | Insertion order | Yes | Key-value mapping |
| `set` | No guaranteed order | Yes | Unique elements, membership testing |
| `frozenset` | No guaranteed order | No | Immutable sets |

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `lst.append(x), lst.extend(xs)` | Append one element or multiple elements. |
| `lst.insert(i, x)` | Insert an element at an index. |
| `lst.pop(i=-1), lst.remove(x)` | Remove by index or value. |
| `lst.index(x), lst.count(x)` | Find the first matching index or count occurrences. |
| `seq[start:stop:step]` | Extract a slice, excluding the stop index. |
| `seq[::-1]` | Reverse a sequence through slicing. |
| `lst.sort(key=None, reverse=False)` | Sort in place. |
| `sorted(iterable, key=None, reverse=False)` | Return a new sorted list. |
| `d.get(key, default=None)` | Retrieve a value with a fallback. |
| `d.setdefault(key, default)` | Retrieve a value or insert its default. |
| `d.keys(), d.values(), d.items()` | Dynamic dictionary views. |
| `d.update(other)` | Merge another mapping in place. |
| `d.pop(key, default)` | Remove and return a value, with an optional fallback. |
| `key in d` | Check whether a dictionary contains a key. |
| `s.add(x), s.update(xs)` | Insert one or multiple elements. |
| `s.remove(x), s.discard(x)` | Remove an element; only `remove` raises if absent. |
| `a & b, a \| b, a - b, a ^ b` | Intersection, union, difference, symmetric difference. |
| `a <= b, a >= b` | Subset and superset tests. |
| `lst.copy(), d.copy(), s.copy()` | Create a shallow copy. |

## Examples

```python
# Indexing and slicing
values = [0, 1, 2, 3, 4, 5]

values[-1]       # 5
values[1:4]      # [1, 2, 3]
values[::2]      # [0, 2, 4]
values[::-1]     # [5, 4, 3, 2, 1, 0]

# Append vs extend
values.append([6, 7])  # [0, 1, 2, 3, 4, 5, [6, 7]]
values.pop()
values.extend([6, 7])  # [0, 1, 2, 3, 4, 5, 6, 7]

# Sorting
rows = [("b", 2), ("a", 3), ("c", 2)]
sorted(rows, key=lambda row: row[1], reverse=True)
# [('a', 3), ('b', 2), ('c', 2)]

# Tuple unpacking
x, y = (3, 5)
```

```python
# Frequency counting
counts = {}

for label in ["red", "blue", "red"]:
    counts[label] = counts.get(label, 0) + 1

# Grouping
groups = {}

for key, value in [("a", 1), ("b", 2), ("a", 3)]:
    groups.setdefault(key, []).append(value)

# Set operations
a = {1, 2, 3}
b = {2, 3, 4}

a & b  # {2, 3}
a | b  # {1, 2, 3, 4}
a - b  # {1}
a ^ b  # {1, 4}

# Deduplication
values = [3, 1, 3, 2, 1]
set(values)                 # {1, 2, 3}
list(dict.fromkeys(values))  # [3, 1, 2]
```

## Common Mistakes

- `{}` creates an empty dictionary. Use `set()` for an empty set.
- A single-element tuple requires a trailing comma: `(x,)`.
- Dictionary keys and set elements must be hashable.
- Dictionary membership checks keys, not values.
- Dictionaries preserve insertion order; sets do not guarantee iteration order.
- In-place methods such as `append`, `extend`, and `sort` return `None`.
- Assignment does not copy an object. Slicing and `copy()` create shallow copies.
- `[[0] * 3] * 2` repeats references to the same inner list. Use `[[0] * 3 for _ in range(2)]` for independent rows.
- Membership testing is typically O(1) on average for dictionaries and sets, but O(n) for lists.
- Avoid modifying the size of a container during iteration.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [collections](../standard-library/iteration-and-collections/collections.md)

## References

- [Data Structures](https://docs.python.org/3.12/tutorial/datastructures.html)
- [Built-in Container Types](https://docs.python.org/3.12/library/stdtypes.html)