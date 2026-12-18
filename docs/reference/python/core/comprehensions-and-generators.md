# Comprehensions and Generators

Comprehensions construct a container from iteration and filtering. A generator expression or a function containing `yield` produces values on demand, which reduces memory usage when results can be streamed.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `[expr for x in xs if predicate]` | Eager list construction in iteration order. |
| `{expr for x in xs}` | Eager set construction with deduplication. |
| `{key: value for x in xs}` | Eager dictionary construction. Later equal keys replace previous values. |
| `(expr for x in xs if predicate)` | Lazy single-pass generator expression. |
| `yield value` | Suspend a generator function, return a value to its consumer and retain execution state. |
| `yield from iterable` | Delegate iteration to another iterable. |
| `for i in range(0, len(seq), size)` | Common iteration pattern for consecutive slices of given width. |

## Examples

```python
values = [-2, -1, 0, 1, 2, 3]
assert [x * x for x in values if x > 0] == [1, 4, 9]
assert {x: x * x for x in values if x > 0} == {1: 1, 2: 4, 3: 9}
assert {x % 2 for x in values} == {0, 1}

squares = (x * x for x in range(5))
assert next(squares) == 0
assert sum(squares) == 30
assert list(squares) == []

def chunks(data, size):
    if size <= 0:
        raise ValueError("size must be positive")
    for offset in range(0, len(data), size):
        yield data[offset:offset + size]

assert list(chunks(b"abcdefg", 3)) == [b"abc", b"def", b"g"]
```

## Common Mistakes

- A generator does not run its body until advanced. Exceptions in a generator may therefore occur at consumption time.
- Repeatedly consuming a generator returns only remaining elements. Materialize it as a list if multiple passes are needed.
- Nested `for` clauses run left to right. Keep complex conditionals and side effects in explicit loops for readability.
- The final chunk in a slicing loop can be shorter than the requested width. Check record lengths when processing fixed layouts.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Functions and Arguments](functions-and-arguments.md)
- [itertools](../standard-library/iteration-and-collections/itertools.md)

## References

- [Comprehensions and generator expressions](https://docs.python.org/3.12/reference/expressions.html#displays-for-lists-sets-and-dictionaries)
- [Yield expressions](https://docs.python.org/3.12/reference/expressions.html#yield-expressions)
