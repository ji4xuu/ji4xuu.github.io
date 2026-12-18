# Elliptic Curves and Algebraic Point Operations

An elliptic curve over a field is a nonsingular projective curve with a distinguished identity point. Sage constructs Weierstrass models and represents curve points as elements of an additive group. The coefficients and point arithmetic belong to the specified base field.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `EllipticCurve(K, [a,b])` | Construct the short Weierstrass model y² = x³ + a*x + b over a suitable field. |
| `EllipticCurve(K, [a1,a2,a3,a4,a6])` | Construct a general Weierstrass equation. |
| `E.base_ring(), E.a_invariants(), E.discriminant()` | Inspect the coefficient field, model coefficients, and discriminant. |
| `E.j_invariant(), E.is_on_curve(x,y)` | Compute the j-invariant or test affine point membership. |
| `E(x,y), E(0)` | Construct an affine point or the group identity at infinity. |
| `P.parent(), P.xy(), P.is_zero()` | Inspect curve parent, retrieve affine coordinates of a nonidentity point, or test the identity. |
| `P + Q, -P, P - Q, n*P` | Add, negate, subtract, and multiply a curve point by an integer. |
| `E.cardinality(), P.order()` | Compute finite-field curve size and an element's group order where supported. |

## Examples

Construct an exact rational curve and double a point.

```python
from sage.all import QQ, EllipticCurve

E = EllipticCurve(QQ, [-1, 1])
assert E.base_ring() is QQ
assert E.discriminant() != 0
assert E.a_invariants() == (0, 0, 0, -1, 1)
assert E.is_on_curve(0, 1)

P = E(0, 1)
O = E(0)
assert P.xy() == (0, 1)
assert O.is_zero()
assert P + O == P
assert P + (-P) == O
assert 2*P == E(QQ(1)/4, -QQ(7)/8)
```

Work with a small finite field curve and verify additive group identities.

```python
from sage.all import GF, EllipticCurve

F = GF(5)
E = EllipticCurve(F, [1, 1])
P = E(0, 1)
O = E(0)
assert E.base_ring() is F
assert E.discriminant() != 0
assert E.cardinality() == 9
assert 2*P == E(4, 2)
assert 3*P == P + 2*P
assert P.order() == 9
assert 9*P == O
assert E.cardinality() % P.order() == 0
```

## Explanation

For fields of characteristic different from 2 and 3, the short Weierstrass form is nonsingular when $4a^3+27b^2\ne 0$ in the field. The five-coefficient form is more general and also covers models used in small characteristic.
A curve point represents a projective point. The identity has no affine coordinate pair, so use `P.is_zero()` before accessing `.xy()` when the point may be at infinity.

## Common Mistakes

- A point's coordinates belong to the curve's base field, and addition requires compatible curve parents.
- Do not treat affine coordinate pairs as vectors for curve addition. Use point objects and their group operations.
- The curve's finite-field cardinality and the order of an individual point are different quantities. An element order divides the finite group cardinality.
- Nonsingularity is essential. Construct the intended curve over its actual field and inspect its discriminant.

## Related Topics

- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)
- [Groups and Group Operations](../abstract-algebra/groups.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)

## Official References

- [Elliptic curve constructor](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/constructor.html)
- [Elliptic curve points](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_point.html)
- [Curves over finite fields](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_finite_field.html)
