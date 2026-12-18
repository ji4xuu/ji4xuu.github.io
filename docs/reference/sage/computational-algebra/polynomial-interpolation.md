# Polynomial Interpolation

Polynomial interpolation constructs a polynomial passing through a given set of points.

Over a field, n points with distinct x-coordinates determine a unique interpolating polynomial of degree less than n.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `R.lagrange_polynomial(points)` | Construct an interpolating polynomial. |
| `list(zip(xs, ys))` | Construct coordinate pairs from separate lists. |
| `f(x)` | Evaluate the polynomial at x. |
| `f.list()` | Extract coefficients in ascending exponent order. |
| `f.degree()` | Inspect polynomial degree. |

## Lagrange Interpolation

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

points = [(0, 1), (1, 4), (2, 9)]

f = R.lagrange_polynomial(points)

print(f)                          # x^2 + 2*x + 1

f.degree()                        # 2
f.list()                          # [1, 2, 1]
f(3)                              # 16

assert all(f(a) == b for a, b in points)
```

## Separate Coordinate Lists

```python
xs = [0, 1, 2]
ys = [1, 4, 9]

points = list(zip(xs, ys, strict=True))

f = R.lagrange_polynomial(points)
```

## Mathematical Definition

Given distinct points (xi, yi), the Lagrange interpolating polynomial is:

$$
f(x) = \sum_{i=0}^{n-1} y_i
\prod_{\substack{0 \leq j < n \\ j \neq i}}
\frac{x-x_j}{x_i-x_j}
$$

The degree of the resulting polynomial is at most n - 1.

## Common Mistakes

- The x-coordinates must be distinct in the chosen coefficient field.
- Interpolation requires suitable division operations in the coefficient domain.
- The interpolating polynomial is not necessarily the original function outside the supplied points.
- Use exact coefficient domains when exact interpolation is required.
- Interpolation is different from numerical curve fitting or regression.

## Related Topics

- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Polynomial Arithmetic, Evaluation, and Roots](../polynomials/polynomial-operations.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Sage Polynomial Ring Methods](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_ring.html)
