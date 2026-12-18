# Elliptic Curves and Algebraic Point Operations

An elliptic curve is a nonsingular projective curve of genus one with a distinguished rational point. Sage represents its points as elements of an additive group.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `EllipticCurve(K, [a, b])` | Short Weierstrass curve over K. |
| `EllipticCurve(K, [a1,a2,a3,a4,a6])` | General Weierstrass curve. |
| `E.base_ring(), E.a_invariants()` | Base field and coefficients. |
| `E.discriminant(), E.j_invariant()` | Curve invariants. |
| `E.is_on_curve(x, y)` | Test affine point membership. |
| `E.is_x_coord(x)` | Test whether x is a valid affine x-coordinate. |
| `E(x, y), E([x, y])` | Construct an affine point. |
| `E.lift_x(x)` | Construct a point with the specified x-coordinate. |
| `E.lift_x(x, all=True)` | Return all points with the specified x-coordinate. |
| `E(0)` | Point at infinity. |
| `P.curve(), P.parent()` | Inspect curve and point parent. |
| `P.xy()` | Retrieve affine coordinates. |
| `P.is_zero()` | Test whether P is the identity. |
| `P + Q, P - Q, -P` | Point addition, subtraction, and negation. |
| `n*P` | Integer scalar multiplication. |
| `E.cardinality(), P.order()` | Finite-field curve cardinality and point order. |

## Curve Construction

```python
from sage.all import *

E = EllipticCurve(QQ, [-1, 1])

E.base_ring()                     # Rational Field
E.a_invariants()                  # (0, 0, 0, -1, 1)
E.is_on_curve(0, 1)               # True

# Equivalent construction
E = EllipticCurve(QQ, [0, 0, 0, -1, 1])
```

## Point Construction

```python
P = E(0, 1)
O = E(0)

P.xy()                            # (0, 1)
P.curve()                         # E
P.is_zero()                       # False
O.is_zero()                       # True

E.is_x_coord(QQ(0))               # True

points = E.lift_x(QQ(0), all=True)
# Points (0, 1) and (0, -1)
```

## Point Arithmetic

```python
P = E(0, 1)
Q = 2*P

P + Q                             # 3*P
P - Q                             # -P
-P                                # (0 : -1 : 1)

Q.xy()                            # (1/4, -7/8)

assert P + O == P
assert P + (-P) == O
assert 0*P == O
```

## Curves over Finite Fields

```python
from sage.all import *

F = GF(5)
E = EllipticCurve(F, [1, 1])

P = E(0, 1)
O = E(0)

2*P                               # (4 : 2 : 1)
E.cardinality()                   # 9
P.order()                         # 9

assert 9*P == O
```

## Common Mistakes

- Elliptic curve points are not ordinary coordinate vectors.
- Point operations require compatible curve domains.
- Scalar multiplication uses `n*P`, not `P**n`.
- `E.is_x_coord(x)` does not identify a unique point.
- `E.lift_x(x)` raises an error if no suitable point exists.
- `E.lift_x(x, all=True)` returns an empty list if no point exists over the requested base field.
- The point at infinity has no affine coordinate pair.
- Curve cardinality and point order are different quantities.
- The curve must be nonsingular over its actual base field.

## Related Topics

- [Elliptic Curve Coordinate Systems](coordinate-systems.md)
- [Elliptic Curve Properties](curve-properties.md)
- [Elliptic Curve Models](curve-models.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Elliptic Curve Constructor](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/constructor.html)
- [Elliptic Curve Points](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_point.html)
- [Generic Elliptic Curves](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_generic.html)
