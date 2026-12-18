# Control Flow and Iteration

Python loops operate over iterables rather than requiring explicit indices. Use `range` for arithmetic sequences, iterator operations for incremental consumption, and unpacking to extract individual values.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `if / elif / else` | Execute the first matching conditional branch. |
| `a and b, a or b, not a` | Short-circuit boolean operations. |
| `for item in iterable` | Iterate over successive elements. |
| `while condition` | Repeat while a condition remains true. |
| `break` | Exit the innermost loop. |
| `continue` | Skip the remainder of the current iteration. |
| `pass` | Execute no operation. |
| `for / while ... else` | Execute the `else` block on normal loop completion. |
| `range(start, stop, step)` | Integer sequence with an exclusive stop. |
| `enumerate(iterable, start=0)` | Yield `(index, value)` pairs. |
| `zip(*iterables, strict=False)` | Iterate over corresponding elements. |
| `reversed(sequence)` | Iterate in reverse order. |
| `iter(obj)` | Obtain an iterator. |
| `next(iterator, default)` | Retrieve the next element or an optional fallback. |
| `a, b = values` | Unpack elements into variables. |
| `first, *middle, last = values` | Unpack elements and collect remaining values into a list. |

## Range

```python
list(range(5))          # [0, 1, 2, 3, 4]
list(range(2, 5))       # [2, 3, 4]
list(range(0, 10, 2))   # [0, 2, 4, 6, 8]
list(range(5, 0, -2))   # [5, 3, 1]

# Reverse iteration
list(reversed(range(5)))  # [4, 3, 2, 1, 0]
```

A `range` is a compact, immutable sequence rather than a preallocated list.

## Iteration Patterns

```python
# Iterate with an index
for i, value in enumerate(["a", "b"], start=1):
    print(i, value)

# Iterate over corresponding elements
for a, b in zip([1, 2], [10, 20]):
    print(a, b)

# Combine corresponding elements
list(zip([1, 2], ["a", "b"]))
# [(1, 'a'), (2, 'b')]

# Transpose a rectangular matrix
matrix = [[1, 2], [3, 4]]
list(zip(*matrix))
# [(1, 3), (2, 4)]

# Iterate over dictionary entries
for key, value in {"a": 1, "b": 2}.items():
    print(key, value)
```

## Unpacking

```python
a, b = (10, 20)

# Swap values
a, b = b, a

# Extended unpacking
first, *middle, last = [1, 2, 3, 4]

assert first == 1
assert middle == [2, 3]
assert last == 4

# Nested unpacking
pairs = [(1, 2), (3, 4)]

for i, (x, y) in enumerate(pairs):
    print(i, x, y)
```

## Iterators

```python
it = iter([10, 20])

assert next(it) == 10
assert next(it) == 20
assert next(it, None) is None
```

## Loop Control

```python
# Skip unwanted values
for n in range(10):
    if n % 2 == 0:
        continue
    print(n)

# Search for a value
target = 7

for n in [1, 3, 5]:
    if n == target:
        print("Found")
        break
else:
    print("Not found")

# Repeat while a condition holds
n = 100

while n > 1:
    n //= 2
```

## Common Mistakes

- The stop value in `range` is exclusive, and the step cannot be zero.
- `zip` silently truncates unequal inputs by default. Use `strict=True` (Python 3.10+) to detect unequal lengths during iteration.
- `zip`, `enumerate`, and generators produce single-pass iterators.
- Calling `iter()` on an existing iterator does not reset it.
- Unpacking requires a matching number of elements unless extended unpacking is used.
- `break` and `continue` affect only the innermost enclosing loop.
- Loop `else` executes when a loop completes normally without `break`.
- `and` and `or` return one of their operands, not necessarily a boolean.

## Related Topics

- [Collections](collections.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [itertools](../standard-library/iteration-and-collections/itertools.md)

## References

- [Control Flow Tools](https://docs.python.org/3.12/tutorial/controlflow.html)
- [Compound Statements](https://docs.python.org/3.12/reference/compound_stmts.html)