# Collections

Use built-in containers according to ordering, mutability, hashability, and lookup needs. A list preserves position, a tuple groups values, a dictionary maps keys, and a set represents distinct hashable elements.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `list.append(x), extend(xs), insert(i,x)` | Mutate the list by adding one value, expanding an iterable, or inserting at a position. All three methods return `None`. |
| `list.pop(i=-1), remove(x)` | Remove and return an indexed item, or remove the first equal value and return `None`. |
| `seq[start:stop:step], seq[::-1]` | Return a slice with stop excluded. A negative step reverses direction. |
| `list.sort(key=None, reverse=False)` | Sort stably in place and return `None`. |
| `sorted(iterable, key=None, reverse=False)` | Stable sort into a new list. |
| `d.get(key, default=None), d.setdefault(key, default)` | Lookup with a fallback, or insert and return a missing key's default. |
| `d.items(), keys(), values(), update(other)` | Live dictionary views or in-place merge. |
| `set.add(x), discard(x), remove(x)` | Mutate a set. `remove` raises if the element is absent. |
| `a & b, a \| b, a - b, a ^ b` | Set intersection, union, difference and symmetric difference. |
| `tuple(values), frozenset(values)` | Immutable containers that may be hashable. |

## Examples

```python
rows = [("b", 2), ("a", 3), ("c", 2)]
assert sorted(rows, key=lambda row: row[1], reverse=True) == [("a", 3), ("b", 2), ("c", 2)]
values = [0, 1, 2, 3, 4, 5]
assert values[1:5:2] == [1, 3]
assert values[::-1] == [5, 4, 3, 2, 1, 0]
values.append([6, 7])
assert values[-1] == [6, 7]
values.pop()
values.extend([6, 7])
assert values[-2:] == [6, 7]
```

```python
counts = {}
for label in ["red", "blue", "red"]:
    counts[label] = counts.get(label, 0) + 1
assert list(counts.items()) == [("red", 2), ("blue", 1)]
assert set(counts) == {"red", "blue"}
assert {1, 2, 3} & {2, 4} == {2}
assert {1, 2} ^ {2, 3} == {1, 3}
```

## Common Mistakes

- Dictionaries preserve insertion order. Sets have no specified iteration order. Sort them explicitly when reproducibility matters.
- Slices and `list.copy()` are shallow. `[[0] * 3] * 2` repeats references to the same inner list. Use a comprehension for independent rows.
- A dictionary key or set element must be hashable. An immutable tuple containing a list remains unhashable.
- Avoid changing the size of a container while iterating over it. Build a new container or iterate over a snapshot.
- Membership in a set or dict is normally constant-time on average. Membership in a list scans elements.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [collections](../standard-library/iteration-and-collections/collections.md)

## References

- [Data structures](https://docs.python.org/3.12/tutorial/datastructures.html)
- [Built-in container types](https://docs.python.org/3.12/library/stdtypes.html)
