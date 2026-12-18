# functools

`functools` supplies tools for adapting functions, memoizing deterministic calls, and reducing iterables.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `partial(func, /, *args, **keywords)` | Return a callable with pre-bound arguments. |
| `@lru_cache(maxsize=128, typed=False)` | Cache recent return values for hashable call arguments. |
| `@cache` | Unbounded memoization equivalent to `lru_cache(maxsize=None)`. |
| `cached_function.cache_info(), cache_clear()` | Inspect cache statistics or clear stored entries. |
| `reduce(function, iterable, initializer)` | Fold a binary operation across values and return the final accumulator. |
| `@wraps(wrapped)` | Update wrapper metadata and set `__wrapped__`. |
| `cmp_to_key(comparison)` | Adapt a two-argument comparison function to a sort key. |

## Examples

```python
from functools import lru_cache, partial, reduce, wraps
from operator import mul

power_of_two = partial(pow, 2)
assert power_of_two(8) == 256
assert reduce(mul, [2, 3, 5], 1) == 30

@lru_cache(maxsize=32)
def area(side):
    return side * side

assert area(5) == area(5) == 25
assert area.cache_info().hits == 1

def document(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@document
def increment(x):
    return x + 1

assert increment(2) == 3 and increment.__name__ == "increment"
```

## Common Mistakes

- Cache only pure or suitably immutable results. Side effects may be skipped on cache hits, and returning a mutable cached object can expose shared state.
- Arguments to cached functions must be hashable. Unbounded caches retain references until cleared.
- `reduce` on an empty iterable raises without an initializer. Choose an operation's identity when available.
- `partial` binds supplied arguments, including references to mutable values.

## Related Topics

- [Functions and Arguments](../../core/functions-and-arguments.md)
- [operator](operator.md)
- [Built-in Functions](../../core/built-in-functions.md)

## References

- [functools — Python documentation](https://docs.python.org/3.12/library/functools.html)
