# Collections

Python provides several built-in containers with different characteristics in ordering, mutability, hashability, and lookup performance.

## Container Selection

| Container | Ordered | Mutable | Allows duplicates | Hashable |
| --- | --- | --- | --- | --- |
| `list` | Yes | Yes | Yes | No |
| `tuple` | Yes | No | Yes | If all elements are hashable |
| `dict` | Insertion order | Yes | Unique keys | No |
| `set` | No guaranteed order | Yes | No | No |
| `frozenset` | No guaranteed order | No | No | Yes |

## Lists

Lists represent ordered, mutable sequences.

### Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `lst.append(x)` | Append one element. |
| `lst.extend(xs)` | Append all elements from an iterable. |
| `lst.insert(i, x)` | Insert an element at an index. |
| `lst.pop(i=-1)` | Remove and return an indexed element. |
| `lst.remove(x)` | Remove the first matching element. |
| `lst.index(x)` | Return the index of the first matching element. |
| `lst.count(x)` | Count matching elements. |
| `lst.reverse()` | Reverse the list in place. |
| `lst.sort(key=None, reverse=False)` | Sort the list in place. |
| `lst.copy()` | Return a shallow copy. |
| `lst.clear()` | Remove all elements. |
| `del lst[i]` | Remove an indexed element. |
| `lst[i:j] = values` | Replace a slice with new elements. |

### Append vs Extend

```python
values = [1, 2, 3]

values.append([4, 5])
assert values == [1, 2, 3, [4, 5]]

values.pop()
values.extend([4, 5])
assert values == [1, 2, 3, 4, 5]
```

### Indexing and Slicing

```python
values = [0, 1, 2, 3, 4, 5]

assert values[0] == 0
assert values[-1] == 5

assert values[1:4] == [1, 2, 3]
assert values[:3] == [0, 1, 2]
assert values[3:] == [3, 4, 5]
assert values[::2] == [0, 2, 4]
assert values[::-1] == [5, 4, 3, 2, 1, 0]
```

The general slicing syntax is `sequence[start:stop:step]`. The stop index is excluded.

Slices can also be assigned to or deleted.

```python
values = [1, 2, 3, 4]

values[1:3] = [10, 20, 30]
assert values == [1, 10, 20, 30, 4]

del values[1:3]
assert values == [1, 30, 4]
```

### Concatenation and Repetition

```python
assert [1, 2] + [3, 4] == [1, 2, 3, 4]
assert [1, 2] * 3 == [1, 2, 1, 2, 1, 2]
```

Repetition duplicates references, not necessarily the underlying objects.

## Tuples

Tuples represent ordered, immutable sequences.

### Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `(a, b, c)` | Create a tuple. |
| `(a,)` | Create a single-element tuple. |
| `tuple(iterable)` | Construct a tuple from an iterable. |
| `t.index(x)` | Return the index of the first matching element. |
| `t.count(x)` | Count matching elements. |
| `a, b = t` | Unpack tuple elements into variables. |

```python
point = (3, 5)

x, y = point

assert x == 3
assert y == 5

assert isinstance((1,), tuple)
assert isinstance((1), int)

assert tuple([1, 2, 3]) == (1, 2, 3)
```

A tuple is immutable, but the objects it contains may still be mutable.

```python
data = ([1, 2], 3)

data[0].append(4)

assert data == ([1, 2, 4], 3)
```

## Dictionaries

Dictionaries map unique hashable keys to values.

### Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `d[key]` | Retrieve a value or raise `KeyError`. |
| `d[key] = value` | Insert or replace an entry. |
| `d.get(key, default=None)` | Retrieve a value without raising for missing keys. |
| `d.setdefault(key, default=None)` | Insert a default value if the key is missing and return the corresponding value. |
| `d.keys()` | Return a dynamic view of keys. |
| `d.values()` | Return a dynamic view of values. |
| `d.items()` | Return a dynamic view of key-value pairs. |
| `d.update(other)` | Merge entries into the dictionary in place. |
| `d1 \| d2` | Create a merged dictionary. |
| `d1 \|= d2` | Merge another dictionary in place. |
| `d.pop(key)` | Remove and return a value. |
| `d.pop(key, default)` | Remove a value or return the fallback. |
| `d.popitem()` | Remove and return the most recently inserted pair. |
| `d.copy()` | Return a shallow copy. |
| `d.clear()` | Remove all entries. |
| `dict.fromkeys(keys, value)` | Create a dictionary using a shared initial value. |
| `key in d` | Test whether the key exists. |

### Creation and Lookup

```python
data = {"a": 10, "b": 20}

assert data["a"] == 10
assert data.get("c", 0) == 0
assert "a" in data

data["c"] = 30

assert list(data.keys()) == ["a", "b", "c"]
assert list(data.values()) == [10, 20, 30]
assert list(data.items()) == [
    ("a", 10),
    ("b", 20),
    ("c", 30)
]
```

### Frequency Counting

```python
counts = {}

for label in ["red", "blue", "red"]:
    counts[label] = counts.get(label, 0) + 1

assert counts == {"red": 2, "blue": 1}
```

For more advanced frequency counting, see `collections.Counter`.

### Grouping Values

```python
groups = {}

items = [("a", 1), ("b", 2), ("a", 3)]

for key, value in items:
    groups.setdefault(key, []).append(value)

assert groups == {
    "a": [1, 3],
    "b": [2]
}
```

For frequent use of this pattern, consider `collections.defaultdict`.

### Merging Dictionaries

```python
a = {"x": 1, "y": 2}
b = {"y": 10, "z": 3}

merged = a | b

assert merged == {"x": 1, "y": 10, "z": 3}
assert a == {"x": 1, "y": 2}

a.update(b)

assert a == {"x": 1, "y": 10, "z": 3}
```

When keys overlap, values from the right-hand dictionary replace existing values.

The dictionary union operators require Python 3.9 or later.

## Sets

Sets represent distinct hashable elements and support mathematical set operations.

### Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `set(iterable)` | Construct a set of unique elements. |
| `s.add(x)` | Insert an element. |
| `s.update(iterable)` | Insert multiple elements. |
| `s.remove(x)` | Remove an element or raise `KeyError`. |
| `s.discard(x)` | Remove an element if present. |
| `s.pop()` | Remove and return an arbitrary element. |
| `s.clear()` | Remove all elements. |
| `s.copy()` | Return a shallow copy. |
| `x in s` | Test membership. |

### Set Operations

| Operator | Method | Meaning |
| --- | --- | --- |
| `a \| b` | `a.union(b)` | Union |
| `a & b` | `a.intersection(b)` | Intersection |
| `a - b` | `a.difference(b)` | Difference |
| `a ^ b` | `a.symmetric_difference(b)` | Symmetric difference |
| `a <= b` | `a.issubset(b)` | Subset |
| `a >= b` | `a.issuperset(b)` | Superset |
| `a < b` | — | Proper subset |
| `a > b` | — | Proper superset |
| — | `a.isdisjoint(b)` | No common elements |

```python
a = {1, 2, 3}
b = {2, 3, 4}

assert a | b == {1, 2, 3, 4}
assert a & b == {2, 3}
assert a - b == {1}
assert a ^ b == {1, 4}

assert {1, 2} <= a
assert {1, 2} < a
assert a.isdisjoint({5, 6})
```

The method forms of set operations accept general iterables, while operator forms require set operands.

```python
assert {1, 2, 3}.intersection([2, 3, 4]) == {2, 3}
```

### Deduplication

```python
values = [3, 1, 3, 2, 1]

unique = set(values)
assert unique == {1, 2, 3}

# Deduplicate while preserving insertion order.
ordered = list(dict.fromkeys(values))
assert ordered == [3, 1, 2]
```

### Frozen Sets

A `frozenset` is an immutable, hashable set.

```python
a = frozenset([1, 2, 3])
b = frozenset([3, 2, 1])

assert a == b

groups = {
    frozenset([1, 2]): "group A",
    frozenset([3, 4]): "group B"
}
```

Unlike ordinary sets, frozen sets can be used as dictionary keys or elements of other sets.

## Copying Collections

Assignment creates another reference to the same object.

```python
a = [1, 2, 3]
b = a

b.append(4)

assert a == [1, 2, 3, 4]
```

A shallow copy creates a new outer container while preserving references to nested objects.

```python
a = [[1, 2], [3, 4]]
b = a.copy()

b[0].append(5)

assert a == [[1, 2, 5], [3, 4]]
assert a is not b
```

Use `copy.deepcopy()` when an independent copy of nested mutable objects is required.

```python
from copy import deepcopy

a = [[1, 2], [3, 4]]
b = deepcopy(a)

b[0].append(5)

assert a == [[1, 2], [3, 4]]
assert b == [[1, 2, 5], [3, 4]]
```

## Time Complexity

Typical complexities for built-in containers in CPython:

| Operation | List | Dict | Set |
| --- | --- | --- | --- |
| Indexed access | O(1) | — | — |
| Membership | O(n) | O(1) average | O(1) average |
| Key lookup | — | O(1) average | — |
| Append or insertion | O(1) amortized at the end | O(1) average | O(1) average |
| Arbitrary-position insertion | O(n) | — | — |
| Removal | O(n) generally | O(1) average | O(1) average |
| Iteration | O(n) | O(n) | O(n) |

Hash-based operations may degrade to linear time in the worst case.

For frequent insertion or removal at both ends of a sequence, use `collections.deque`.

## Common Mistakes

- `{}` creates an empty dictionary, not an empty set. Use `set()` for an empty set.
- A single-element tuple requires a trailing comma: `(x,)`.
- Dictionary keys and set elements must be hashable.
- A tuple containing an unhashable element is itself unhashable.
- Dictionaries preserve insertion order. Sets do not guarantee iteration order.
- Dictionary membership checks keys, not values.
- Dictionary views reflect subsequent changes to the dictionary.
- `append()` adds a single element, while `extend()` adds elements from an iterable.
- In-place methods such as `list.sort()`, `list.append()`, and `dict.update()` return `None`.
- `list.copy()` and slicing create shallow copies.
- `[[0] * 3] * 2` creates repeated references to the same inner list. Use `[[0] * 3 for _ in range(2)]` for independent rows.
- `dict.fromkeys(keys, [])` shares the same list across all keys. Use `{key: [] for key in keys}` for independent lists.
- Avoid changing the size of a container while iterating over it.
- Use sets or dictionaries instead of lists when frequent membership testing is required.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [Built-in Functions](built-in-functions.md)
- [collections](../standard-library/iteration-and-collections/collections.md)

## References

- [Data Structures](https://docs.python.org/3.12/tutorial/datastructures.html)
- [Built-in Container Types](https://docs.python.org/3.12/library/stdtypes.html)