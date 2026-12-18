# itertools

`itertools` provides memory-efficient iterator combinators for combinatorial enumeration, grouping, and lazy pipelines.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `product(*iterables, repeat=1)` | Cartesian product as tuples. Pools are materialized from the input iterables. |
| `combinations(iterable,r), combinations_with_replacement(iterable,r)` | Length-`r` selections ordered by input position, excluding or allowing repeated positions. |
| `permutations(iterable,r=None)` | Ordered length-`r` selections without repeating a position. |
| `chain(*iterables), chain.from_iterable(iterables)` | Yield values from consecutive input iterables. |
| `islice(iterable,start,stop,step=1)` | Lazy slice using nonnegative indices and positive step. |
| `accumulate(iterable,func=operator.add,initial=...)` | Yield cumulative results, with an optional initial value. |
| `groupby(iterable,key=None)` | Yield consecutive `(key, group_iterator)` pairs. |
| `zip_longest(*iterables,fillvalue=None)` | Pair values until the longest input ends. |
| `count(start=0,step=1), repeat(value,times=None), cycle(iterable)` | Produce possibly unbounded streams. |

## Examples

```python
from itertools import combinations, permutations, product

assert list(product([0, 1], repeat=2)) == [(0, 0), (0, 1), (1, 0), (1, 1)]
assert list(combinations("ABC", 2)) == [("A", "B"), ("A", "C"), ("B", "C")]
assert list(permutations("AB")) == [("A", "B"), ("B", "A")]
```

```python
from itertools import accumulate, count, groupby, islice, chain, zip_longest

assert list(islice(count(10, 2), 3)) == [10, 12, 14]
assert list(accumulate([2, 3, 5])) == [2, 5, 10]
assert list(chain.from_iterable([[1, 2], [3]])) == [1, 2, 3]
assert [(key, list(group)) for key, group in groupby("aaabbc")] == [("a", ["a", "a", "a"]), ("b", ["b", "b"]), ("c", ["c"])]
assert list(zip_longest([1, 2], [3], fillvalue=0)) == [(1, 3), (2, 0)]
```

## Common Mistakes

- Combinatorial iterators distinguish elements by input position. Equal values can produce duplicate output tuples.
- Enumeration grows rapidly. A product of `n` choices repeated `r` times yields `n**r` tuples. Stream results and use bounded inputs.
- `groupby` groups only consecutive equal keys, and group iterators share the underlying input. Materialize each group before advancing.
- `count`, `cycle`, and unbounded `repeat` must be limited before materialization. `product` cannot accept an unbounded pool.

## Related Topics

- [Comprehensions and Generators](../../core/comprehensions-and-generators.md)
- [Control Flow and Iteration](../../core/control-flow-and-iteration.md)
- [math](../mathematics/math.md)

## References

- [itertools — Python documentation](https://docs.python.org/3.12/library/itertools.html)
