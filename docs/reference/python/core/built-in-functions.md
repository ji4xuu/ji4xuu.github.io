# Built-in Functions

Built-ins provide common aggregation, conversion, ordering and inspection without imports. Many accept any iterable and consume it once. Conversion functions are described in Data Types and Type Conversion.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `len(obj)` | Number of items in a sized object. |
| `sum(iterable, start=0)` | Add values beginning with the start value. |
| `any(iterable), all(iterable)` | Short-circuit existential and universal truth tests. |
| `min(iterable, key=None, default=...), max(...)` | Return an extremum using an optional key. The default covers empty iterables. |
| `sorted(iterable, key=None, reverse=False)` | Return a new stably ordered list. |
| `map(function, *iterables), filter(function, iterable)` | Return lazy iterators of transformed or selected values. |
| `abs(x), round(x, ndigits=None)` | Magnitude and rounding. Halfway ties use round-to-even for built-in numbers. |
| `ord(character), chr(codepoint)` | Translate between a single character and a Unicode code point. |
| `format(value, spec), repr(obj)` | Apply formatting or obtain a representation. |
| `enumerate, zip, iter, next` | Iterator protocol helpers. See Control Flow and Iteration. |

## Examples

```python
samples = [3, 1, 4, 1, 5]
assert len(samples) == 5 and sum(samples) == 14
assert any(x > 4 for x in samples)
assert all(x > 0 for x in samples)
assert all([]) and not any([])
assert max([], default=0) == 0
assert sorted(samples, reverse=True) == [5, 4, 3, 1, 1]
assert list(map(abs, [-2, 0, 3])) == [2, 0, 3]
assert list(filter(None, ["", "a", "", "b"])) == ["a", "b"]
assert round(2.5) == 2 and round(3.5) == 4
assert ord("A") == 65 and chr(65) == "A"
```

## Common Mistakes

- `min` and `max` raise on empty input without `default`. `sum([])` returns its starting value.
- `any` and `all` stop early. Avoid using them with side effects that must run for every item.
- `map` and `filter` must be consumed to compute results. A list comprehension often expresses a simple transformation more directly.
- Float representation can shift a value away from a decimal tie. Choose `Decimal` for explicit decimal rounding policies.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [Data Types and Type Conversion](data-types.md)
- [math](../standard-library/mathematics/math.md)

## References

- [Built-in functions](https://docs.python.org/3.12/library/functions.html)
