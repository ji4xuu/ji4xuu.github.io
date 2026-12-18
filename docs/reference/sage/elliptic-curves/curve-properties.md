# Elliptic Curve Coordinate Systems

Elliptic curve points may be represented using affine, ordinary projective, or Jacobian coordinates.

Sage's standard elliptic curve point interface uses ordinary projective coordinates.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `E(x, y), E([x, y])` | Construct an affine point. |
| `E([X, Y, Z])` | Construct a point in ordinary projective coordinates. |
| `E(0)` | Point at infinity. |
| `P.xy()` | Retrieve affine coordinates. |
| `P[0], P[1], P[2]` | Access projective coordinate components. |
| `P.is_zero()` | Test whether P is the identity. |
| `E.is_on_curve(x, y)` | Test affine point membership. |

## Affine Coordinates

For a short Weierstrass curve:

$$y^2 = x^3 + ax + b$$

An affine point is represented by two coordinates (x, y).

```python
from sage.all import *

E = EllipticCurve(QQ, [-1, 1])

P = E(0, 1)

print(P)                          # (0 : 1 : 1)
P.xy()                            # (0, 1)
P.is_zero()                       # False
```

## Ordinary Projective Coordinates

The homogeneous short Weierstrass equation is:

$$Y^2Z = X^3 + aXZ^2 + bZ^3$$

Equivalent projective representations satisfy:

$$(X:Y:Z) = (\lambda X:\lambda Y:\lambda Z)$$

For nonzero Z, the affine coordinates are:

$$x = X/Z,\qquad y = Y/Z$$

```python
P = E([0, 1, 1])
Q = E([0, 2, 2])

assert P == Q

P[0]                              # 0
P[1]                              # 1
P[2]                              # 1

P.xy()                            # (0, 1)
```

## Point at Infinity

```python
O = E(0)

print(O)                          # (0 : 1 : 0)
O.is_zero()                       # True

assert P + O == P
assert P + (-P) == O
```

The point at infinity has no affine coordinate pair.

## Jacobian Coordinates

Jacobian coordinates use a different representation:

$$x = X/Z^2,\qquad y = Y/Z^3$$

For a short Weierstrass curve, the corresponding equation is:

$$Y^2 = X^3 + aXZ^4 + bZ^6$$

Equivalent Jacobian representations satisfy:

$$(X:Y:Z) \sim (\lambda^2 X:\lambda^3 Y:\lambda Z)$$

Jacobian coordinates are commonly used in elliptic curve arithmetic implementations to avoid frequent field inversions.

## Common Mistakes

- Ordinary projective coordinates and Jacobian coordinates are different.
- Sage's standard point representation is not a Jacobian coordinate triple.
- Projective representatives differing by nonzero scaling represent the same point.
- The point at infinity has no affine coordinates.
- Check `P.is_zero()` before calling `P.xy()`.

## Related Topics

- [Elliptic Curves and Algebraic Point Operations](curve-arithmetic.md)
- [Elliptic Curve Properties](curve-properties.md)

## Official References

- [Elliptic Curve Points](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_point.html)
- [Projective Points](https://doc.sagemath.org/html/en/reference/schemes/sage/schemes/projective/projective_point.html)
