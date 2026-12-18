# Control Flow and Iteration

Python loops operate over iterables, rather than requiring explicit indices. Use range objects for arithmetic sequences, iterator protocol operations for incremental consumption, and unpacking to bind records.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `if / elif / else` | Evaluate conditions in order and execute the first matching branch. |
| `for item in iterable` | Fetch successive values until the iterator is exhausted. |
| `while condition` | Test the condition before each execution. |
| `break, continue, loop else` | Exit, skip to the next iteration, or run the `else` suite on normal completion without `break`. |
| `range(start, stop, step)` | Immutable arithmetic progression with an exclusive stop and support for negative steps. |
| `enumerate(iterable, start=0)` | Iterator yielding `(index, value)` pairs. |
| `zip(*iterables, strict=False)` | Yield tuples until the shortest input ends, or raise for unequal lengths with `strict=True`. |
| `iter(value), next(iterator, default)` | Obtain an iterator and fetch the next value or optional fallback. |
| `first, *middle, last = values` | Unpack required items and collect the remainder into a list. |

## Examples

```python
assert list(range(5, 0, -2)) == [5, 3, 1]
for i, label in enumerate(["a", "b"], start=1):
    assert (i, label) in [(1, "a"), (2, "b")]
assert list(zip([1, 2], ["a", "b"], strict=True)) == [(1, "a"), (2, "b")]

first, *middle, last = [1, 2, 3, 4]
assert (first, middle, last) == (1, [2, 3], 4)

it = iter([10, 20])
assert next(it) == 10 and list(it) == [20]
assert next(it, None) is None

for n in range(4):
    if n > 9:
        break
else:
    assert n == 3
```

## Common Mistakes

- The stop value in `range` is exclusive, and its step cannot be zero.
- `zip` silently truncates unequal inputs by default. `strict=True` is available starting with Python 3.10. Length errors are raised during consumption.
- Iterators are usually single-pass objects. Calling `iter()` on an existing iterator does not rewind it.
- Loop `else` is associated with the enclosing loop, not with an inner conditional.

## Related Topics

- [Collections](collections.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [itertools](../standard-library/iteration-and-collections/itertools.md)

## References

- [Control flow tools](https://docs.python.org/3.12/tutorial/controlflow.html)
- [Compound statements](https://docs.python.org/3.12/reference/compound_stmts.html)
