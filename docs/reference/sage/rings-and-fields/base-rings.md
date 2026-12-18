# The Integer Ring and Rational Field

`ZZ` represents the integer ring, while `QQ` represents the rational field. Both provide exact arithmetic.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `ZZ, QQ` | Integer ring and rational field. |
| `ZZ(x), QQ(x)` | Construct an element in the specified domain. |
| `x.parent()` | Return the mathematical parent of an element. |
| `R.zero(), R.one()` | Additive and multiplicative identities. |
| `R.characteristic()` | Ring characteristic. |
| `R.is_field(), R.is_exact()` | Inspect algebraic properties. |
| `R.fraction_field()` | Fraction field of an integral domain. |
| `a.is_unit()` | Test invertibility within its parent. |
| `R['x'], PolynomialRing(R, 'x')` | Polynomial ring over R. |
| `matrix(R, rows), vector(R, entries)` | Matrix or vector over R. |

## Basic Operations

```python
from sage.all import *

a = ZZ(5)
b = QQ(5)

a.parent()                        # Integer Ring
b.parent()                        # Rational Field

ZZ.is_field()                     # False
QQ.is_field()                     # True

ZZ.characteristic()               # 0
QQ.characteristic()               # 0

ZZ.fraction_field()               # Rational Field

ZZ(-1).is_unit()                  # True
ZZ(2).is_unit()                   # False
QQ(2).is_unit()                   # True

(ZZ(1) / ZZ(2)).parent()          # Rational Field
```

## Coefficient Domains

```python
from sage.all import *

R = PolynomialRing(ZZ, "x")
S = PolynomialRing(QQ, "x")

x = R.gen()
f = x**2 + 2

f.parent()                        # Polynomial ring over ZZ
g = S(f)                          # Convert polynomial to QQ
g.base_ring()                     # Rational Field

A = matrix(ZZ, [[2, 0], [0, 3]])
B = A.change_ring(QQ)

A.base_ring()                     # Integer Ring
B.base_ring()                     # Rational Field
B.inverse()                       # Exact rational matrix
```

## Common Mistakes

- `ZZ` is a ring, while `ZZ(2)` is an element.
- Only 1 and -1 are units in ZZ.
- Every nonzero rational number is a unit in QQ.
- Division of Sage integers may produce a rational.
- Explicitly specify the coefficient domain when constructing mathematical objects.

## Related Topics

- [Mathematical Types, Parents, and Coercion](../fundamentals/parents-and-coercion.md)
- [Exact Integers and Rational Numbers](../number-theory/integers-and-rationals.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)

## Official References

- [Integer Ring](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer_ring.html)
- [Rational Field](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/rational_field.html)
