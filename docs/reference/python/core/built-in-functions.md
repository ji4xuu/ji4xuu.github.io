# Built-in Functions

Built-in functions provide common aggregation, conversion, ordering, iteration, and inspection without imports. Many accept iterables, while some return lazy iterators. Conversion functions are described in Data Types and Type Conversion.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `len(obj)` | Number of items in a sized object. |
| `sum(iterable, start=0)` | Add values beginning with the start value. |
| `any(iterable), all(iterable)` | Short-circuit existential and universal truth tests. |
| `min(iterable), max(iterable)` | Return the smallest or largest item. |
| `min(a, b, ...), max(a, b, ...)` | Return an extremum from multiple arguments. |
| `min(iterable, key=func, default=value)` | Select the minimum using a key function and an optional fallback for empty input. The same parameters apply to `max`. |
| `sorted(iterable, key=None, reverse=False)` | Return a new, stably sorted list. |
| `reversed(sequence)` | Return a reverse iterator. |
| `map(function, *iterables)` | Lazily apply a function to corresponding items. |
| `filter(function, iterable)` | Lazily retain items satisfying a condition. |
| `abs(x)` | Return the absolute value or complex magnitude. |
| `round(x, ndigits=None)` | Round to the requested decimal position. Integer and float ties use round-to-even. |
| `ord(character), chr(codepoint)` | Convert between a character and its Unicode code point. |
| `format(value, spec)` | Format a value according to a format specification. |
| `repr(obj)` | Return a string representation useful for inspection and debugging. |
| `isinstance(obj, cls)` | Check whether an object is an instance of a given type or its subclass. |
| `callable(obj)` | Check whether an object appears callable. |
| `dir(obj)` | List available attribute names for interactive inspection. |
| `help(obj)` | Display available documentation for an object. |
| `enumerate, zip, iter, next` | Iterator protocol helpers. See Control Flow and Iteration. |

## Aggregation and Truth Testing

```python
samples = [3, 1, 4, 1, 5]

assert len(samples) == 5
assert sum(samples) == 14
assert sum(samples, 10) == 24

assert any(x > 4 for x in samples)
assert all(x > 0 for x in samples)

assert all([])
assert not any([])
```

`any` returns `True` as soon as a truthy item is encountered. `all` returns `False` as soon as a falsy item is encountered.

## Minimum and Maximum

```python
assert min(3, 1, 4) == 1
assert max([3, 1, 4]) == 4

assert max([], default=0) == 0
assert max([-10, 2, 5], key=abs) == -10

words = ["apple", "kiwi", "banana"]

assert min(words, key=len) == "kiwi"
assert max(words, key=len) == "banana"
```

The `key` function determines how items are compared, but `min` and `max` return the original item rather than its computed key.

If multiple items have the same extremal key, the first encountered item is returned.

## Sorting

```python
numbers = [3, 1, 4, 1, 5]

assert sorted(numbers) == [1, 1, 3, 4, 5]
assert sorted(numbers, reverse=True) == [5, 4, 3, 1, 1]

pairs = [(3, 1), (1, 5), (2, 3)]

assert sorted(pairs, key=lambda x: x[0]) == [
    (1, 5), (2, 3), (3, 1)
]

assert sorted(pairs, key=lambda x: x[1]) == [
    (3, 1), (2, 3), (1, 5)
]
```

Multiple sorting criteria can be expressed using tuple keys.

```python
pairs = [(2, 4), (1, 3), (2, 1), (1, 5)]

# Sort by the first element, then by the second element.
assert sorted(pairs, key=lambda x: (x[0], x[1])) == [
    (1, 3), (1, 5), (2, 1), (2, 4)
]
```

Python sorting is stable: items with equal keys preserve their original relative order.

Unlike `list.sort()`, `sorted()` creates a new list without modifying the original collection.

## Mapping and Filtering

```python
assert list(map(abs, [-2, 0, 3])) == [2, 0, 3]

assert list(map(int, ["10", "20", "30"])) == [
    10, 20, 30
]

assert list(map(lambda a, b: a + b, [1, 2], [3, 4])) == [
    4, 6
]

assert list(filter(lambda x: x % 2 == 0, range(6))) == [
    0, 2, 4
]

assert list(filter(None, ["", "a", "", "b"])) == [
    "a", "b"
]
```

In Python 3.12, when multiple iterables are passed to `map`, iteration stops when the shortest iterable is exhausted.

Passing `None` as the filtering function removes all falsy values.

```python
assert list(filter(None, [0, None, False, "", 1])) == [1]
```

For simple transformations, comprehensions are often more readable.

```python
numbers = [1, 2, 3, 4]

mapped = [x ** 2 for x in numbers]
filtered = [x for x in numbers if x % 2 == 0]
```

## Numeric Operations

```python
assert abs(-5) == 5
assert abs(3 + 4j) == 5.0

assert round(2.5) == 2
assert round(3.5) == 4

assert round(3.14159, 2) == 3.14
assert round(1234, -2) == 1200
```

For integers and floats, rounding ties are resolved toward the even choice. Binary floating-point representation may affect whether a value is actually a tie.

## Characters and Formatting

```python
assert ord("A") == 65
assert chr(65) == "A"

assert format(255, "x") == "ff"
assert format(255, "08b") == "11111111"
assert format(42, "05d") == "00042"
assert format(3.14159, ".2f") == "3.14"

assert repr("hello\nworld") == "'hello\\nworld'"
```

The format specification used by `format()` is also available in f-strings.

```python
n = 255

assert f"{n:08b}" == "11111111"
assert f"{n:04x}" == "00ff"
```

## Type Checking and Inspection

```python
assert isinstance(42, int)
assert isinstance("hello", str)
assert isinstance(42, (int, float))

assert callable(len)
assert not callable(42)
```

Use `dir()` to explore the available attributes and methods of an object.

```python
dir(list)
dir(str)

data = [1, 2, 3]
dir(data)
```

Use `help()` to inspect documentation directly from the Python interpreter.

```python
help(sorted)
help(int.to_bytes)
help(str.split)
```

These functions are especially useful when working without code completion or external documentation.

## Common Mistakes

- `min` and `max` raise `ValueError` on empty iterables unless a `default` is provided.
- The `default` parameter is only available when passing a single iterable to `min` or `max`.
- `sum([])` returns its starting value.
- `any` and `all` stop early. Avoid using them with side effects that must run for every item.
- `map` and `filter` return lazy iterators. Once exhausted, their results cannot be retrieved again without creating a new iterator.
- `filter(None, iterable)` removes all falsy values, not just `None`.
- `len()` requires a sized object. Ordinary generators do not provide a length.
- `sorted()` returns a new list, whereas `list.sort()` modifies the original list and returns `None`.
- Floating-point representation can shift a value away from a decimal tie. Choose `Decimal` for explicit decimal rounding policies.
- `dir()` is useful for exploration, but its results are not guaranteed to include every accessible attribute.

## Related Topics

- [Control Flow and Iteration](control-flow-and-iteration.md)
- [Comprehensions and Generators](comprehensions-and-generators.md)
- [Data Types and Type Conversion](data-types.md)
- [Functions and Arguments](functions-and-arguments.md)
- [math](../standard-library/mathematics/math.md)

## References

- [Built-in Functions](https://docs.python.org/3.12/library/functions.html)
- [Format Specification Mini-Language](https://docs.python.org/3.12/library/string.html#format-specification-mini-language)