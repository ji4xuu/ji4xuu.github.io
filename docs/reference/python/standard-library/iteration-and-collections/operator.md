# operator

The `operator` module exposes Python operators as callables, especially useful as keys, reducers, and higher-order function arguments.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `operator.add(a,b), mul(a,b), xor(a,b)` | Perform the equivalent arithmetic or bitwise operations. |
| `operator.eq(a,b), lt(a,b), is_(a,b)` | Value equality, ordering and identity tests. |
| `operator.itemgetter(*items)` | Create a callable that indexes one item or returns a tuple of selected items. |
| `operator.attrgetter(*attrs)` | Create a callable that looks up attributes, including dotted paths. |
| `operator.methodcaller(name,*args,**kwargs)` | Create a callable invoking a method of its input. |
| `operator.index(obj)` | Return an exact integer index via the object's `__index__` protocol. |

## Examples

```python
from operator import itemgetter, attrgetter, methodcaller, xor
from types import SimpleNamespace

rows = [("b", 2), ("a", 3), ("c", 1)]
assert sorted(rows, key=itemgetter(1)) == [("c", 1), ("b", 2), ("a", 3)]
object_list = [SimpleNamespace(value=4), SimpleNamespace(value=2)]
assert [obj.value for obj in sorted(object_list, key=attrgetter("value"))] == [2, 4]
assert list(map(methodcaller("strip"), [" a ", " b "])) == ["a", "b"]
assert xor(0b1010, 0b1100) == 0b0110
```

## Common Mistakes

- `itemgetter` and `attrgetter` return a tuple only when asked for multiple items.
- `operator.index` requires exact integer semantics. `int(3.5)` truncates but `operator.index(3.5)` raises `TypeError`.
- In-place operators may mutate their first argument depending on its type. Prefer ordinary operations when aliasing matters.

## Related Topics

- [Arithmetic and Bitwise Operations](../../core/arithmetic-and-bitwise.md)
- [Built-in Functions](../../core/built-in-functions.md)
- [functools](functools.md)

## References

- [operator — Python documentation](https://docs.python.org/3.12/library/operator.html)
