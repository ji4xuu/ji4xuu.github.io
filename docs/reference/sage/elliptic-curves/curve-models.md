# Elliptic Curve Models

Elliptic curves can be represented by different algebraic equations called curve models. Equivalent models may describe isomorphic elliptic curves.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `EllipticCurve(K, [a, b])` | Short Weierstrass model. |
| `EllipticCurve(K, [a1,a2,a3,a4,a6])` | General Weierstrass model. |
| `E.a_invariants()` | Weierstrass coefficients. |
| `E.short_weierstrass_model()` | Short Weierstrass model, when available. |
| `E.montgomery_model()` | Montgomery model, when available. |
| `E.is_isomorphic(F)` | Test whether two elliptic curves are isomorphic. |
| `E.j_invariant()` | Algebraic invariant of the curve. |

## General Weierstrass Form

$$y^2 + a_1xy + a_3y = x^3 + a_2x^2 + a_4x + a_6$$

```python
from sage.all import *

E = EllipticCurve(QQ, [0, 1, 0, 0, 1])

E.a_invariants()                  # (0, 1, 0, 0, 1)
```

## Short Weierstrass Form

$$y^2 = x^3 + ax + b$$

This form is available for elliptic curves over fields of characteristic different from 2 and 3.

```python
E = EllipticCurve(QQ, [-1, 1])

E.a_invariants()                  # (0, 0, 0, -1, 1)
```

## Montgomery Form

$$By^2 = x^3 + Ax^2 + x$$

Montgomery curves are commonly used in efficient elliptic curve arithmetic.

Not every elliptic curve admits a Montgomery model over its original base field.

## Edwards Form

$$x^2 + y^2 = 1 + dx^2y^2$$

## Twisted Edwards Form

$$ax^2 + y^2 = 1 + dx^2y^2$$

Edwards models have a different equation and group law from Weierstrass models.

Their identity point in the standard affine representation is (0, 1).

## Isomorphic Curve Models

```python
from sage.all import *

E = EllipticCurve(QQ, [0, 1, 0, 0, 1])
F = E.short_weierstrass_model()

E.is_isomorphic(F)                # True

assert E.j_invariant() == F.j_invariant()
```

Isomorphic curves have equivalent group structures over their field of definition.

## Curve Models vs Coordinate Systems

| Curve Models | Coordinate Systems |
| --- | --- |
| General Weierstrass | Affine |
| Short Weierstrass | Ordinary projective |
| Montgomery | Jacobian |
| Edwards | Extended coordinates |
| Twisted Edwards | Other model-specific representations |

A model determines the defining equation and group law. A coordinate system determines how its points are represented.

These two categories are independent concepts, although particular coordinate systems are designed for particular models.

## Common Mistakes

- Different curve equations can describe isomorphic curves.
- Equal j-invariants do not guarantee isomorphism over the original field.
- Not every model exists over every base field.
- Points cannot generally be transferred between models by copying their coordinates.
- Sage's EllipticCurve constructor expects Weierstrass coefficients, not arbitrary Edwards coefficients.
- Jacobian coordinates are not a separate elliptic curve model.

## Related Topics

- [Elliptic Curves and Algebraic Point Operations](curve-arithmetic.md)
- [Elliptic Curve Coordinate Systems](coordinate-systems.md)
- [Elliptic Curve Properties](curve-properties.md)

## Official References

- [Generic Elliptic Curves](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_generic.html)
- [Elliptic Curve Constructor](https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/constructor.html)
