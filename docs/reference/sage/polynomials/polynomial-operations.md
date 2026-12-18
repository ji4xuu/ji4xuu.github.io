# Polynomial Arithmetic, Evaluation, and Roots

Polynomial arithmetic, division, factorization, and root finding depend on the coefficient domain.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `f + g, f - g, f * g, f**n` | Polynomial arithmetic. |
| `f.quo_rem(g)` | Quotient and remainder. |
| `f // g, f % g` | Quotient or remainder. |
| `f.gcd(g), f.xgcd(g)` | GCD and extended GCD where supported. |
| `f.degree(), f.leading_coefficient()` | Degree and leading coefficient. |
| `f.monic()` | Normalize to a monic polynomial. |
| `f.derivative(), f.derivative(x)` | Derivative or partial derivative. |
| `f(value), g(a, b)` | Evaluate a polynomial. |
| `g.subs({x: a})` | Substitute selected variables. |
| `f.roots()` | Root and multiplicity pairs. |
| `f.roots(multiplicities=False)` | Distinct roots. |
| `f.factor(), f.is_irreducible()` | Factorization and irreducibility test. |

## Arithmetic and Division

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

f = x**2 - 1
g = x - 1

q, r = f.quo_rem(g)               # (x + 1, 0)
f // g                            # x + 1
f % g                             # 0
f.gcd(g)                          # x - 1

d, s, t = f.xgcd(g)
assert s*f + t*g == d

h = 3*x**2 + 6*x + 3
h.leading_coefficient()           # 3
h.monic()                         # x^2 + 2*x + 1
```

## Evaluation and Differentiation

```python
f = x**3 + 2*x + 1

f(2)                              # 13
f.derivative()                    # 3*x^2 + 2

R = PolynomialRing(QQ, names=("x", "y"))
x, y = R.gens()

g = x**2 + x*y + 2*y

g(2, 3)                           # 16
g.subs({x: 2})                    # 4*y + 4
g.derivative(x)                   # 2*x + y
g.derivative(y)                   # x + 2
```

## Roots and Factorization

```python
R = PolynomialRing(QQ, "x")
x = R.gen()

f = (x - 2)**2 * (x + 1)

f.roots()                         # Root/multiplicity pairs
f.roots(multiplicities=False)     # Distinct roots
dict(f.roots())                   # {-1: 1, 2: 2}

fac = f.factor()
list(fac)                         # Factor/exponent pairs
fac.unit()                        # Constant factor
fac.value()                       # Original polynomial

for g, e in fac:
    print(g, e)

(x**2 + 1).is_irreducible()       # True over QQ
```

## Common Mistakes

- Polynomial division requires suitable coefficient arithmetic.
- `roots()` searches within the specified coefficient domain by default.
- An empty root list does not imply irreducibility.
- Root and factor ordering should not be assumed.
- `f / g` may produce a fraction field element; use `quo_rem()` for polynomial division.
- `roots()` here concerns univariate polynomials, not multivariate systems.

## Related Topics

- [Polynomial Ring Construction](polynomial-rings.md)
- [Changing Coefficient Domains](coefficient-domains.md)

## Official References

- [Univariate Polynomial Elements](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_element.html)
- [Multivariate Polynomial Elements](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/multi_polynomial.html)
