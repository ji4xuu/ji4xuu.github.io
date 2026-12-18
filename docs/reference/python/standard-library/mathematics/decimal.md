# decimal

`Decimal` implements decimal floating-point arithmetic with configurable precision, rounding, exceptions and exponent range. It is useful when decimal representation and rounding rules are part of the problem.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Decimal(text_or_int)` | Construct a decimal directly from digits or an integer. |
| `Decimal.from_float(value)` | Represent the exact binary floating-point input as a decimal. |
| `getcontext(), localcontext()` | Read the active arithmetic context or temporarily change it. |
| `ctx.prec, ctx.rounding` | Control significant digits and rounding policy for operations. |
| `x.quantize(Decimal('0.01'), rounding=...)` | Return a value rounded to the target exponent. |
| `x.sqrt(), x.is_finite()` | Compute a context-rounded square root or test finiteness. |

## Examples

```python
from decimal import Decimal, ROUND_HALF_UP, localcontext

assert Decimal("0.1") + Decimal("0.2") == Decimal("0.3")
assert Decimal.from_float(0.1) != Decimal("0.1")
assert Decimal("1.005").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP) == Decimal("1.01")

with localcontext() as ctx:
    ctx.prec = 6
    assert Decimal(1) / Decimal(7) == Decimal("0.142857")
```

## Common Mistakes

- Context precision is significant digits, not fixed decimal places. `quantize` handles a fixed exponent.
- Passing a float preserves its approximation. Construct from decimal strings to preserve decimal intent.
- The constructor can store more digits than the context precision. Arithmetic operations apply the context.
- Decimal arithmetic can still round or signal exceptions. Use Fraction for exact rational expressions.

## Related Topics

- [fractions](fractions.md)
- [math](math.md)
- [Data Types and Type Conversion](../../core/data-types.md)

## References

- [decimal — Python documentation](https://docs.python.org/3.12/library/decimal.html)
