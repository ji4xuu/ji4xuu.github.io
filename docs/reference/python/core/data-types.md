# Data Types and Type Conversion

Python values carry their own types. Integers have arbitrary precision, floats use finite binary precision, and object references preserve identity across assignment. Choose a representation before performing arithmetic, decoding, or serialization.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `int(text, base=10)` | Parse a signed integer in base 2–36. Base `0` recognizes prefixes such as `0x`. |
| `int(value), float(value), complex(value)` | Convert compatible numeric or textual values. `int(float_value)` truncates toward zero. |
| `bool(value)` | Uses truth-value testing. Zero, empty containers and `None` are false. |
| `str(value), repr(value)` | Human-readable text and a developer-oriented representation, respectively. |
| `type(value), isinstance(value, cls)` | Return the runtime type or test against a type (including subclasses). |
| `list(iterable), tuple(iterable), set(iterable), dict(pairs)` | Construct collection representations. |
| `bin(n), oct(n), hex(n), format(n, spec)` | Produce textual representations of integers. |
| `a is b, a == b` | Identity comparison and value equality. |

## Examples

```python
assert int("ff", 16) == 255
assert int("0b110", 0) == 6
assert int(-3.9) == -3
assert format(255, "08b") == "11111111"
assert hex(255) == "0xff"
assert isinstance(True, int)
assert bool([]) is False
assert bool("False") is True

a = [1, 2]
b = a
c = list(a)
assert a is b and a == c and a is not c
```

## Common Mistakes

- `bool` is a subclass of `int`. Use `type(x) is int` only when exact-type semantics are required.
- `int("12.5")` raises `ValueError`. Decide whether fractional input is allowed before converting.
- Binary floats cannot exactly represent many decimal fractions. Use `Fraction` or `Decimal` when the representation matters.
- Assignment does not copy an object. Collection constructors usually make shallow copies.

## Related Topics

- [Strings and Bytes](strings-and-bytes.md)
- [Arithmetic and Bitwise Operations](arithmetic-and-bitwise.md)
- [fractions](../standard-library/mathematics/fractions.md)
- [decimal](../standard-library/mathematics/decimal.md)

## References

- [Built-in types](https://docs.python.org/3.12/library/stdtypes.html)
- [Built-in functions](https://docs.python.org/3.12/library/functions.html)
