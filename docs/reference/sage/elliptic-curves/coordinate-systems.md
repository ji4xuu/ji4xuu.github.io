# Elliptic Curve Coordinate Systems

Elliptic curve points may be represented using affine, ordinary projective, or Jacobian coordinates.

Sage's standard elliptic curve point interface uses ordinary projective coordinates.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `E(x, y), E([x, y])` | Construct an affine point. |
| `E([X, Y, Z])` | Construct an ordinary projective point. |
| `E(0)` | Point at infinity. |
| `P.xy()` | Retrieve affine coordinates. |
| `P[0], P[1], P[2]` | Access projective coordinates. |
| `P.is_zero()` | Test whether P is the identity. |
| `E.is_on_curve(x, y)` | Test affine point membership. |

## Affine Coordinates

An affine point (x, y) on a short Weierstrass curve satisfies:

$$y^2 = x^3 + ax + b$$

```python
from sage.all import *

E = EllipticCurve(QQ, [-1, 1])

P = E(1, 1)

print(P)                          # (1 : 1 : 1)
P.xy()                            # (1, 1)
P.is_zero()                       # False
```

## Ordinary Projective Coordinates

The homogeneous curve equation is:

$$Y^2Z = X^3 + aXZ^2 + bZ^3$$

Equivalent representations, for nonzero lambda, satisfy:

$$(X:Y:Z) \sim (\lambda X:\lambda Y:\lambda Z)$$

For nonzero Z:

$$x = X/Z,\qquad y = Y/Z$$

```python
P = E([1, 1, 1])
Q = E([2, 2, 2])

assert P == Q

P[0]                              # 1
P[1]                              # 1
P[2]                              # 1

P.xy()                            # (1, 1)
```

## Jacobian Coordinates

Jacobian coordinates represent affine points using:

$$x = X/Z^2,\qquad y = Y/Z^3$$

The curve equation becomes:

$$Y^2 = X^3 + aXZ^4 + bZ^6$$

Equivalent representations, for nonzero lambda, satisfy:

$$(X:Y:Z) \sim (\lambda^2X:\lambda^3Y:\lambda Z)$$

Jacobian coordinates are commonly used in arithmetic implementations to reduce the number of field inversions.

## Coordinate Conversions

The following formulas apply to finite points over a field.

| From | To | Conversion |
| --- | --- | --- |
| Affine | Projective | `(x, y) -> (x, y, 1)` |
| Projective | Affine | `(X, Y, Z) -> (X/Z, Y/Z)` |
| Affine | Jacobian | `(x, y) -> (x, y, 1)` |
| Jacobian | Affine | `(X, Y, Z) -> (X/Z**2, Y/Z**3)` |
| Projective | Jacobian | `(X, Y, Z) -> (X*Z, Y*Z**2, Z)` |
| Jacobian | Projective | `(X, Y, Z) -> (X*Z, Y, Z**3)` |

### Conversion Example

```python
from sage.all import *

E = EllipticCurve(QQ, [-1, 1])

# Three representations of the same point
x, y = QQ(1), QQ(1)
Xp, Yp, Zp = QQ(2), QQ(2), QQ(2)
Xj, Yj, Zj = QQ(4), QQ(8), QQ(2)

# Projective to affine
assert (Xp/Zp, Yp/Zp) == (x, y)

# Jacobian to affine
assert (Xj/Zj**2, Yj/Zj**3) == (x, y)

# Projective to Jacobian
assert (Xp*Zp, Yp*Zp**2, Zp) == (Xj, Yj, Zj)

# Jacobian to a Sage point
P = E(Xj/Zj**2, Yj/Zj**3)

# Jacobian to ordinary projective
Q = E([Xj*Zj, Yj, Zj**3])

assert P == Q
```

## Point at Infinity

| Coordinate System | Identity Representation |
| --- | --- |
| Affine | No finite coordinate pair. |
| Ordinary projective | `(0 : 1 : 0)` |
| Jacobian | `(1 : 1 : 0)` — one valid representative. |

```python
O = E(0)

print(O)                          # (0 : 1 : 0)
O.is_zero()                       # True

assert P + O == P
assert P + (-P) == O
```

The point at infinity cannot be converted into affine coordinates because Z is zero.

## Common Mistakes

- Ordinary projective and Jacobian coordinates use different conversion formulas.
- Sage's standard point representation uses ordinary projective coordinates.
- Do not pass Jacobian triples directly into a Sage point constructor.
- Equivalent coordinate representations need not have identical components.
- Use field elements for exact coordinate division.
- Check `P.is_zero()` before calling `P.xy()`.

## Related Topics

- [Elliptic Curves and Algebraic Point Operations](curve-arithmetic.md)
- [Elliptic Curve Properties](curve-properties.md)
- [Elliptic Curve Models](curve-models.md)

## Official References

- [Elliptic Curve Points](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_point.html)
- [Projective Points](https://doc.sagemath.org/html/en/reference/schemes/sage/schemes/projective/projective_point.html)
