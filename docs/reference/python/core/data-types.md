# Data Types and Type Conversion

Python values carry their own types. Integers have arbitrary precision, floats use finite binary precision, and assignment preserves object references.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `int(value)` | Convert a compatible value to an integer. Floating-point values are truncated toward zero. |
| `int(text, base)` | Parse an integer in base 2–36. Base `0` recognizes standard numeric prefixes. |
| `float(value), complex(value)` | Convert compatible numeric or textual values. |
| `bool(value)` | Evaluate the truthiness of a value. |
| `str(value), repr(value)` | Convert to text or obtain a developer-oriented representation. |
| `type(value)` | Return the exact runtime type. |
| `isinstance(value, cls)` | Test type membership, including subclasses. |
| `list(xs), tuple(xs), set(xs)` | Construct a container from an iterable. |
| `dict(pairs)` | Construct a dictionary from key-value pairs. |
| `bin(n), oct(n), hex(n)` | Format an integer with the corresponding base prefix. |
| `format(n, spec)` | Format a number using a format specification. |
| `a is b, a == b` | Compare object identity or value equality. |

## Integer Representation and Conversion

```python
# Integer literals
255
0b11111111
0o377
0xff
# All represent the same integer.

# Text to integer
assert int("11111111", 2) == 255
assert int("377", 8) == 255
assert int("255", 10) == 255
assert int("ff", 16) == 255
assert int("0xff", 0) == 255

# Textual bytes can also contain integer digits.
assert int(b"ff", 16) == 255

# Integer to text
bin(255)  # '0b11111111'
oct(255)  # '0o377'
hex(255)  # '0xff'
str(255)  # '255'
```

## Number Formatting

```python
n = 42

format(n, "b")     # '101010'
format(n, "08b")   # '00101010'
format(n, "04x")   # '002a'
format(n, "04X")   # '002A'
format(n, "05d")   # '00042'
format(n, "#x")    # '0x2a'

# Equivalent f-string formatting
f"{n:08b}"         # '00101010'
f"{n:04x}"         # '002a'
```

## Type Conversion and Inspection

```python
assert int(-3.9) == -3
assert float("3.14") == 3.14
assert complex("3+4j") == 3 + 4j

assert type(42) is int
assert isinstance(42, (int, float))
assert isinstance(True, int)

assert bool([]) is False
assert bool(0) is False
assert bool(None) is False

# Nonempty strings are truthy.
assert bool("False") is True
assert bool("0") is True
```

## Identity and Equality

```python
a = [1, 2]
b = a
c = list(a)

assert a is b
assert a == c
assert a is not c

value = None
assert value is None
```

## Common Mistakes

- `bool` is a subclass of `int`. Use `type(x) is int` when exact-type semantics are required.
- `int(float_value)` truncates toward zero, whereas floor division rounds toward negative infinity.
- `int("12.5")` raises `ValueError`.
- `int("010", 0)` raises `ValueError`; base `0` follows Python's integer literal conventions.
- `bin()`, `oct()`, and `hex()` return strings, not binary data.
- Formatting width specifies a minimum width, not a maximum.
- Binary floats cannot exactly represent many decimal fractions. Use `Fraction` or `Decimal` when exact representation matters.
- Assignment does not copy an object. Ordinary collection constructors do not recursively copy nested objects.
- Use `==` for value comparison and `is None` when checking for `None`.

## Related Topics

- [Strings and Bytes](strings-and-bytes.md)
- [Arithmetic and Bitwise Operations](arithmetic-and-bitwise.md)
- [fractions](../standard-library/mathematics/fractions.md)
- [decimal](../standard-library/mathematics/decimal.md)

## References

- [Built-in Types](https://docs.python.org/3.12/library/stdtypes.html)
- [Built-in Functions](https://docs.python.org/3.12/library/functions.html)
- [Format Specification Mini-Language](https://docs.python.org/3.12/library/string.html#format-specification-mini-language)