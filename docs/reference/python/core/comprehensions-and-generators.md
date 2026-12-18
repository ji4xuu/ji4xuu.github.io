# Comprehensions and Generators

Comprehensions construct containers from iteration, transformation, and filtering. Generator expressions and functions containing `yield` produce values on demand instead of storing all results in memory.

## Quick Reference

| Syntax | Result and behavior |
| --- | --- |
| `[expr for x in xs]` | Construct a list. |
| `[expr for x in xs if condition]` | Construct a filtered list. |
| `[a if condition else b for x in xs]` | Apply conditional transformation to each element. |
| `[expr for x in xs for y in ys]` | Nested iteration. |
| `{expr for x in xs}` | Construct a set with deduplication. |
| `{key: value for x in xs}` | Construct a dictionary. Later duplicate keys replace previous values. |
| `(expr for x in xs)` | Create a lazy, single-pass generator expression. |
| `yield value` | Produce a value and suspend generator execution. |
| `yield from iterable` | Delegate iteration to another iterable. |

## Comprehensions

```python
values = [-2, -1, 0, 1, 2, 3]

# Transformation
[x * x for x in values]
# [4, 1, 0, 1, 4, 9]

# Filtering
[x * x for x in values if x > 0]
# [1, 4, 9]

# Conditional transformation
[x if x > 0 else 0 for x in values]
# [0, 0, 0, 1, 2, 3]

# Dictionary and set comprehensions
{x: x * x for x in values if x > 0}
# {1: 1, 2: 4, 3: 9}

{x % 2 for x in values}
# {0, 1}

# Flattening nested collections
matrix = [[1, 2], [3, 4]]
[x for row in matrix for x in row]
# [1, 2, 3, 4]

# Independent matrix rows
matrix = [[0 for _ in range(3)] for _ in range(2)]
```

## Generators

```python
squares = (x * x for x in range(5))

assert next(squares) == 0
assert sum(squares) == 30
assert list(squares) == []

def chunks(data, size):
    if size <= 0:
        raise ValueError("size must be positive")

    for offset in range(0, len(data), size):
        yield data[offset:offset + size]

assert list(chunks(b"abcdefg", 3)) == [
    b"abc", b"def", b"g"
]

def flatten(rows):
    for row in rows:
        yield from row

assert list(flatten([[1, 2], [3, 4]])) == [1, 2, 3, 4]
```

## Common Mistakes

- A generator expression is not a tuple comprehension. Use `tuple(expr for x in xs)` to construct a tuple.
- Filtering with `if` after the iteration clause differs from conditional transformation using `if ... else` before it.
- A generator function's body does not execute until the generator is advanced.
- A generator is single-pass. Convert it into a list if multiple passes are required.
- Nested `for` clauses follow the same ordering as corresponding nested loops, from left to right.
- The final chunk in a slicing loop may be shorter than the requested width.
- Prefer explicit loops when a comprehension becomes difficult to read.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Functions and Arguments](functions-and-arguments.md)
- [Collections](collections.md)
- [itertools](../standard-library/iteration-and-collections/itertools.md)

## References

- [Comprehensions and Generator Expressions](https://docs.python.org/3.12/reference/expressions.html#displays-for-lists-sets-and-dictionaries)
- [Yield Expressions](https://docs.python.org/3.12/reference/expressions.html#yield-expressions)