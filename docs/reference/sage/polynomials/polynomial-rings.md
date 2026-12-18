# Polynomial Ring Construction

A polynomial ring is determined by its coefficient domain, generators, and monomial ordering.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `PolynomialRing(K, "x")` | Univariate polynomial ring over K. |
| `PolynomialRing(K, names=("x", "y"))` | Multivariate polynomial ring. |
| `PolynomialRing(K, n, "x")` | Create n variables named x0, x1, etc. |
| `R.gen(), R.gen(i), R.gens()` | Retrieve polynomial generators. |
| `R.base_ring(), R.ngens()` | Coefficient domain and number of variables. |
| `R.variable_names(), R.term_order()` | Variable names and multivariate term order. |
| `R([a0, a1, ...])` | Construct a univariate polynomial from ascending coefficients. |
| `R({(i, j): c})` | Construct a multivariate polynomial from exponent tuples. |
| `f[i]` | Coefficient of x**i in a univariate polynomial. |
| `f.list(), f.dict()` | Dense coefficient list or sparse dictionary. |
| `f.degree(), f.degree(x)` | Degree, or degree in a selected variable. |

## Univariate Polynomial Rings

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

f = 3*x**2 + 2*x + 1
f = R([1, 2, 3])                  # Equivalent

f[0]                              # 1
f[1]                              # 2
f[2]                              # 3
f.list()                          # [1, 2, 3]
f.dict()                          # {0: 1, 1: 2, 2: 3}
f.degree()                        # 2

# Missing coefficients
f = x**3 + 5
f.list()                          # [5, 0, 0, 1]
f.dict()                          # {0: 5, 3: 1}
```

## Multivariate Polynomial Rings

```python
from sage.all import *

R = PolynomialRing(GF(5), names=("x", "y"), order="lex")
x, y = R.gens()

f = x**2 + 3*y
f = R({(2, 0): 1, (0, 1): 3})     # Equivalent

f.degree()                        # Total degree: 2
f.degree(x)                       # 2
f.degree(y)                       # 1

f.dict()                          # {(2, 0): 1, (0, 1): 3}
R.variable_names()                # ('x', 'y')
R.ngens()                         # 2

# Automatically named variables
S = PolynomialRing(QQ, 3, "x")
xs = S.gens()                     # (x0, x1, x2)
```

## Common Mistakes

- Use `**`, not `^`, in ordinary Python files.
- `f.list()` uses ascending exponent order.
- Polynomial generators are different from symbolic variables created with `var()`.
- Univariate and multivariate polynomial rings support different methods.
- Multivariate monomial ordering affects leading terms and related algorithms.
- Do not confuse a multivariate ring with a nested polynomial ring.

## Related Topics

- [Polynomial Arithmetic, Evaluation, and Roots](polynomial-operations.md)
- [Changing Coefficient Domains](coefficient-domains.md)
- [Sage Syntax and the Preparser](../fundamentals/syntax-and-preparser.md)

## Official References

- [Polynomial Ring Constructor](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_ring_constructor.html)
- [Polynomial Tutorial](https://doc.sagemath.org/html/en/tutorial/tour_polynomial.html)
