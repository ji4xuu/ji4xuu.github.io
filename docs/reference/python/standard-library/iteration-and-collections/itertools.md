# itertools

`itertools` provides memory-efficient iterators for combinatorial enumeration, grouping, and lazy data processing.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `product(*iterables, repeat=1)` | Cartesian product of input iterables. |
| `combinations(iterable, r)` | Unordered selections of length `r` without repeating positions. |
| `combinations_with_replacement(iterable, r)` | Selections allowing repeated positions. |
| `permutations(iterable, r=None)` | Ordered selections without repeating positions. |
| `chain(*iterables)` | Iterate over consecutive iterables. |
| `chain.from_iterable(iterables)` | Flatten an iterable of iterables by one level. |
| `islice(iterable, stop)` | Lazily consume up to `stop` elements. |
| `islice(iterable, start, stop, step=1)` | Lazily slice an iterable. |
| `accumulate(iterable, func=operator.add, initial=None)` | Yield cumulative results. |
| `groupby(iterable, key=None)` | Group consecutive elements with equal keys. |
| `zip_longest(*iterables, fillvalue=None)` | Zip until the longest iterable is exhausted. |
| `count(start=0, step=1)` | Generate an infinite arithmetic progression. |
| `repeat(value, times)` | Repeat a value; infinite when `times` is omitted. |
| `cycle(iterable)` | Repeatedly iterate over saved input elements. |
| `pairwise(iterable)` | Yield consecutive overlapping pairs (Python 3.10+). |
| `batched(iterable, n)` | Yield batches of up to `n` elements (Python 3.12+). |

## Combinatorial Enumeration

```python
from itertools import (
    product,
    combinations,
    combinations_with_replacement,
    permutations,
)

list(product([1, 2], ["a", "b"]))
# [(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b')]

list(product([0, 1], repeat=2))
# [(0, 0), (0, 1), (1, 0), (1, 1)]

list(combinations("ABC", 2))
# [('A', 'B'), ('A', 'C'), ('B', 'C')]

list(combinations_with_replacement("AB", 2))
# [('A', 'A'), ('A', 'B'), ('B', 'B')]

list(permutations("ABC", 2))
# [('A', 'B'), ('A', 'C'), ('B', 'A'),
#  ('B', 'C'), ('C', 'A'), ('C', 'B')]
```

Unlike combinations, permutations distinguish different orderings of selected elements.

## Iterator Operations

```python
from itertools import (
    chain, islice, accumulate, count,
    groupby, zip_longest, pairwise, batched,
)
from operator import mul

assert list(chain([1, 2], [3, 4])) == [1, 2, 3, 4]
assert list(chain.from_iterable([[1, 2], [3]])) == [1, 2, 3]

assert list(islice(count(10, 2), 3)) == [10, 12, 14]

# Cumulative sum and product
assert list(accumulate([2, 3, 5])) == [2, 5, 10]
assert list(accumulate([2, 3, 5], mul)) == [2, 6, 30]

assert list(zip_longest([1, 2], [3], fillvalue=0)) == [
    (1, 3), (2, 0)
]

assert list(pairwise([1, 2, 3])) == [(1, 2), (2, 3)]

assert list(batched([1, 2, 3, 4, 5], 2)) == [
    (1, 2), (3, 4), (5,)
]
```

## Common Mistakes

- Combinatorial iterators distinguish elements by input position, not by value. Duplicate input values may produce duplicate output tuples.
- Enumeration grows rapidly. A product of `n` choices repeated `r` times produces `n ** r` tuples.
- `product()` materializes its input pools and therefore requires finite inputs.
- `groupby()` groups consecutive matching elements, not all equal elements throughout the input.
- Group iterators share the underlying input. Materialize a group before advancing to the next one.
- `islice()` does not support negative indices or negative steps.
- Bound infinite iterators such as `count`, `cycle`, and unbounded `repeat` before converting them to lists.
- `cycle()` saves input elements in memory.
- The last batch returned by `batched()` may contain fewer than `n` elements.

## Related Topics

- [Comprehensions and Generators](../../core/comprehensions-and-generators.md)
- [Control Flow and Iteration](../../core/control-flow-and-iteration.md)
- [math](../mathematics/math.md)

## References

- [itertools — Python Documentation](https://docs.python.org/3.12/library/itertools.html)