# Exact Integers and Rational Numbers

Sage's `Integer` and `Rational` objects implement exact unbounded integer and rational arithmetic. Integer quotient and remainder operations remain exact, and division of Sage integers produces a rational value.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Integer(value), ZZ(value), QQ(value)` | Construct exact integer or rational objects. Use text for exact parsed numerals. |
| `a // b, a % b, a.quo_rem(b)` | Floor division, remainder, or a quotient/remainder pair for nonzero integer b. |
| `a / b, a**e` | Exact rational division of integers or integer powers for nonnegative integer exponents. |
| `n.nbits(), n.digits(base=10)` | Significant binary width and digits in least-significant-first order. |
| `n.isqrt(), n.nth_root(k, truncate_mode=True)` | Return floor square root and, for nonnegative integers, floor kth root with exactness flag. |
| `n.is_square(), n.sqrt()` | Test perfect-square status and obtain a square root (which may leave ZZ). |
| `q.numerator(), q.denominator()` | Return normalized rational components. |
| `q.floor(), q.ceil()` | Round a rational toward negative or positive infinity. |

## Examples

Keep arithmetic exact and inspect integer widths and roots.

```python
from sage.all import ZZ, QQ, Integer

n = Integer("12345678901234567890")
assert n.parent() is ZZ
assert n == ZZ("ab54a98ceb1f0ad2", 16)
a = ZZ(-17)
q, r = a.quo_rem(5)
assert (q, r) == (-4, 3)
assert a == 5*q + r
assert ZZ(255).nbits() == 8
assert ZZ(13).digits(2) == [1, 0, 1, 1]
assert ZZ(99).isqrt() == 9
assert ZZ(81).nth_root(4, truncate_mode=True) == (3, True)
assert ZZ(82).nth_root(4, truncate_mode=True) == (3, False)
assert ZZ(81).is_square()
```

Construct exact ratios and preserve them through arithmetic.

```python
from sage.all import ZZ, QQ

r = QQ("18/24")
assert (r.numerator(), r.denominator()) == (3, 4)
assert (ZZ(3) / ZZ(4)).parent() is QQ
assert r + QQ(1)/6 == QQ(11)/12
assert QQ(-7).floor() == -7
assert (QQ(-7)/3).floor() == -3
assert (QQ(-7)/3).ceil() == -2
```

## Common Mistakes

- Integer division with `/` in plain Python produces a float when both operands are native `int`. Convert before dividing if an exact result is required.
- A root must specify whether it is exact, a floor integer bound, or an algebraic/numerical value. Inspect the result of nonexact square roots before using them as integers.
- `digits()` uses little-endian digit order by default and represents digits as a list. That list is distinct from an encoded byte string.
- Use Sage's exact integers for mathematical operations and Python `int` for APIs whose interface requires native types.

## Related Topics

- [Modular Arithmetic, GCD, Inverses, and CRT](modular-arithmetic.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)
- [Python Strings and Bytes](../../python/core/strings-and-bytes.md)

## Official References

- [Sage Integer class](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer.html)
- [Sage Rational class](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/rational.html)
