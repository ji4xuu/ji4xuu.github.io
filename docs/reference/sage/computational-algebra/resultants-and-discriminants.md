# Resultants and Discriminants

Resultants describe whether two polynomials share a root. Discriminants describe whether a polynomial has repeated roots.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `f.resultant(g)` | Resultant of two univariate polynomials. |
| `f.discriminant()` | Polynomial discriminant. |
| `f.gcd(g)` | Polynomial greatest common divisor. |
| `f.derivative()` | Polynomial derivative. |
| `f.gcd(f.derivative())` | Detect repeated polynomial factors. |

## Resultants

For two nonzero, nonconstant polynomials over a field, their resultant is zero exactly when they share a root over an algebraic closure.

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

f = x**2 - 1
g = x - 1
h = x - 2

f.resultant(g)                    # 0
f.resultant(h)                    # 3

f.gcd(g)                          # x - 1
f.gcd(h)                          # 1
```

## Discriminants

A nonconstant polynomial over a field has a repeated root over an algebraic closure exactly when its discriminant is zero.

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

f = x**2 - 1
g = (x - 2)**2

f.discriminant()                  # 4
g.discriminant()                  # 0

f.gcd(f.derivative())             # 1
g.gcd(g.derivative())             # x - 2
```

For a quadratic polynomial:

$$f(x) = ax^2 + bx + c$$

its discriminant is:

$$\Delta = b^2 - 4ac$$

## Common Mistakes

- A zero resultant does not directly return the common roots.
- A common root may exist outside the base field.
- Resultants depend on the order of the input polynomials.
- A zero discriminant does not directly identify the repeated roots.
- Changing the coefficient domain can change both invariants.

## Related Topics

- [Polynomial Arithmetic, Evaluation, and Roots](../polynomials/polynomial-operations.md)
- [Changing Coefficient Domains](../polynomials/coefficient-domains.md)
- [Polynomial Systems and Gröbner Bases](groebner-bases.md)

## Official References

- [Sage Polynomial Element Reference](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_element.html)
