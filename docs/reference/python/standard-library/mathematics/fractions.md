# fractions

`Fraction` represents an exact rational number in reduced form, with an integer numerator and positive denominator. Use it for symbolic ratios and exact intermediate results.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Fraction(numerator=0, denominator=1)` | Construct a reduced rational. A zero denominator raises `ZeroDivisionError`. |
| `Fraction(text), Fraction(float_value)` | Parse decimal or ratio text, or represent a float's exact binary value. |
| `f.numerator, f.denominator` | Read the normalized numerator and denominator. |
| `f + g, f - g, f * g, f / g` | Exact rational arithmetic with integer or rational operands. |
| `f.limit_denominator(max_denominator=1000000)` | Return a rational approximation bounded by the denominator limit. |
| `f.as_integer_ratio()` | Return the normalized `(numerator, denominator)` pair. |

## Examples

```python
from fractions import Fraction

a = Fraction(18, 24)
assert a.as_integer_ratio() == (3, 4)
assert a + Fraction(1, 3) == Fraction(13, 12)
assert Fraction("-0.125") == Fraction(-1, 8)
assert Fraction(0.1) != Fraction("0.1")
assert Fraction(0.3333333).limit_denominator(100) == Fraction(1, 3)
```

## Common Mistakes

- `Fraction(1, 3)` preserves a ratio. `Fraction(1 / 3)` wraps an already rounded float.
- Mixing a Fraction with even one float can produce a float. Keep operands in the exact domain.
- Denominators can grow rapidly during many arithmetic operations. Rational arithmetic is not constant-time.

## Related Topics

- [Data Types and Type Conversion](../../core/data-types.md)
- [decimal](decimal.md)
- [SymPy](../../third-party/sympy.md)

## References

- [fractions — Python documentation](https://docs.python.org/3.12/library/fractions.html)
