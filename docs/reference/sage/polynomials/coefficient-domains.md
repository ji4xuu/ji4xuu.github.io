# Changing Coefficient Domains

Changing the coefficient domain creates a corresponding polynomial ring or polynomial with different coefficient arithmetic.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `R.base_ring(), f.base_ring()` | Current coefficient domain. |
| `R.change_ring(K)` | Corresponding polynomial ring over K. |
| `f.change_ring(K)` | Polynomial with coefficients converted to K. |
| `S(f)` | Explicit conversion into target ring S. |
| `f.map_coefficients(func, new_base_ring=K)` | Apply a function to coefficients. |
| `f.roots(ring=K)` | Find roots in another supported domain. |
| `f.parent(), f.degree()` | Inspect parent and degree after conversion. |

## Changing Domains

```python
from sage.all import *

R = PolynomialRing(ZZ, "x")
x = R.gen()

f = 5*x**2 + 2*x + 1

g = f.change_ring(QQ)
g.base_ring()                     # Rational Field

# Reduce coefficients modulo 5
S = R.change_ring(GF(5))
y = S.gen()

h = f.change_ring(GF(5))
h                                 # 2*x + 1
h.degree()                        # 1

h = S(f)                          # Equivalent
```

## Mapping Coefficients

```python
R = PolynomialRing(QQ, "x")
x = R.gen()

f = 4*x**2 + 2*x + 6

g = f.map_coefficients(lambda c: c / 2)
g                                 # 2*x^2 + x + 3
```

## Extension Fields

```python
from sage.all import *

R = PolynomialRing(GF(3), "x")
x = R.gen()
f = x**2 + 1

f.is_irreducible()                # True
f.roots()                         # []

F = GF(3**2, name="a", modulus=f)
a = F.gen()

g = f.change_ring(F)

g.roots()                         # Roots in GF(9)
g.is_irreducible()                # False

# Request another root domain directly
f.roots(ring=F)
```

## Common Mistakes

- `change_ring()` returns a new object.
- Obtain generators from the new polynomial ring before constructing new expressions.
- Reduction modulo p can decrease polynomial degree.
- Conversion between coefficient domains is not always possible.
- There is no ring homomorphism from QQ to GF(p); reduction of individual rational coefficients requires invertible denominators.
- Roots and irreducibility depend on the selected domain.
- Changing coefficients is different from substituting variables.

## Related Topics

- [Polynomial Ring Construction](polynomial-rings.md)
- [Polynomial Arithmetic, Evaluation, and Roots](polynomial-operations.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Polynomial Element Reference](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_element.html)
- [Polynomial Constructions](https://doc.sagemath.org/html/en/constructions/polynomials.html)
