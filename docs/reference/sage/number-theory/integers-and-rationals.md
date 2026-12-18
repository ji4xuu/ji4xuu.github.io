# Exact Integers and Rational Numbers

Sage provides arbitrary-precision integers (`ZZ`) and exact rational numbers (`QQ`).

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `ZZ(n), Integer(n)` | Construct a Sage integer. |
| `ZZ(text, base)` | Parse an integer with a specified base. |
| `QQ(value), QQ("a/b")` | Construct an exact rational. |
| `a.quo_rem(b)` | Return quotient and remainder. |
| `n.nbits()` | Bit length. |
| `n.digits(base=10)` | Digits in least-significant-first order. |
| `n.isqrt()` | Floor integer square root. |
| `n.nth_root(k)` | Exact kth root; raises if not exact. |
| `n.nth_root(k, truncate_mode=True)` | Integer root and exactness flag. |
| `n.is_square(), n.is_perfect_power()` | Test integer power structure. |
| `q.numerator(), q.denominator()` | Rational components. |
| `q.floor(), q.ceil()` | Round downward or upward. |
| `int(n)` | Convert to a native Python integer. |

## Integer Operations

```python
from sage.all import *

n = ZZ("12345678901234567890")
n = ZZ("ff", 16)                  # 255

ZZ(17).quo_rem(5)                 # (3, 2)
ZZ(255).nbits()                   # 8
ZZ(13).digits(2)                  # [1, 0, 1, 1]
ZZ(13).digits(2)[::-1]            # [1, 1, 0, 1]

ZZ(99).isqrt()                    # 9
ZZ(81).nth_root(4)                # 3
ZZ(81).nth_root(4, truncate_mode=True)  # (3, True)
ZZ(82).nth_root(4, truncate_mode=True)  # (3, False)

ZZ(81).is_square()                # True
ZZ(64).is_perfect_power()         # True
```

## Rational Numbers

```python
from sage.all import *

q = QQ("18/24")                   # 3/4
q = ZZ(3) / ZZ(4)                 # 3/4
q = QQ(3) / 4                    # 3/4

q.numerator()                    # 3
q.denominator()                  # 4
q + QQ(1)/6                      # 11/12

q.floor()                        # 0
q.ceil()                         # 1
q.n(digits=20)                    # Numerical approximation
```

## Common Mistakes

- `3 / 4` in a `.py` file returns a Python float.
- `QQ(1/3)` converts an already rounded float. Use `QQ(1)/3`.
- `nth_root(k)` requires an exact root.
- For nonnegative integers, `nth_root(k, truncate_mode=True)` returns the floor root and an exactness flag.
- `digits()` returns least-significant digits first, not a byte string.
- Convert Sage integers with `int(n)` when a Python API requires native integers.

## Related Topics

- [Modular Arithmetic](modular-arithmetic.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)
- [Python Strings and Bytes](../../python/core/strings-and-bytes.md)

## Official References

- [Sage Integer](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer.html)
- [Sage Rational](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/rational.html)
