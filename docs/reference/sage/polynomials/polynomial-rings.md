# Polynomial Ring Construction

A polynomial ring is determined by its coefficient ring, number of variables, generator names, and (for multivariate rings) monomial ordering. Elements from that parent have arithmetic appropriate to the chosen domain.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `PolynomialRing(K, 'x')` | Construct a univariate polynomial ring over K. |
| `PolynomialRing(K, names=('x','y'), order='lex')` | Construct a multivariate ring with named generators and chosen term order. |
| `R.gen(), R.gen(i), R.gens()` | Get a single or indexed generator, or the tuple of generators. |
| `R.base_ring(), R.ngens(), R.variable_names()` | Inspect coefficient domain, number of variables, and names. |
| `R.term_order()` | Inspect monomial ordering of a multivariate polynomial ring. |
| `R([a0,a1,...])` | Construct a univariate polynomial from coefficients in ascending exponent order. |
| `R({(i,j): value})` | Construct a multivariate polynomial from a dictionary of exponent tuples and coefficients. |
| `f.parent(), f.degree(), f.list(), f.dict()` | Inspect parent, degree, univariate coefficient list, or sparse coefficient dictionary. |
| `R.<x> = PolynomialRing(K)` | Preparsed `.sage` syntax combining construction and generator binding. |

## Examples

Construct an exact univariate polynomial ring and inspect coefficients.

```python
from sage.all import ZZ, QQ, PolynomialRing

R = PolynomialRing(QQ, "x")
x = R.gen()
f = R([1, 0, QQ(3)/2])
assert f == 1 + QQ(3)/2*x**2
assert f.parent() is R
assert R.base_ring() is QQ
assert R.ngens() == 1
assert f.degree() == 2
assert f.list() == [1, 0, QQ(3)/2]
assert f.dict() == {0: 1, 2: QQ(3)/2}
assert PolynomialRing(ZZ, "x").base_ring() is ZZ
```

Construct a ring with two independent generators over a finite field.

```python
from sage.all import GF, PolynomialRing

K = GF(5)
S = PolynomialRing(K, names=("x", "y"), order="lex")
x, y = S.gens()
g = S({(2, 0): 1, (0, 1): 3})
assert g == x**2 + 3*y
assert S.gen(1) == y
assert S.variable_names() == ("x", "y")
assert g.degree() == 2
assert g.degree(y) == 1
coefficients = {tuple(exp): c for exp, c in g.dict().items()}
assert coefficients == {(2, 0): K(1), (0, 1): K(3)}
```

## Explanation

For $R=K[x,y]$, the exponent tuple $(i,j)$ identifies the monomial $x^iy^j$. In a univariate ring, a dense coefficient list is indexed by the exponent of its generator.
The generators obtained from a polynomial ring are ring elements. Symbolic variables created using `var` belong to the symbolic ring and support different operations.

## Common Mistakes

- Construct the intended ring before defining its polynomials. Generator names alone do not identify the coefficient domain or parent.
- `f.list()` gives ascending coefficients for a univariate polynomial, including intermediate zeros. `f.dict()` can represent sparse coefficients. Multivariate backends may use `ETuple` exponent keys. Convert these with `tuple(exp)` when interoperating with dictionaries of native tuples.
- A multivariate ring is not interchangeable with a univariate ring whose coefficient ring is itself a polynomial ring. Decide the algebraic structure explicitly.
- Order-dependent operations, including leading terms and Gröbner bases, depend on the multivariate term order selected at construction.

## Related Topics

- [Sage Syntax and the Preparser](../fundamentals/syntax-and-preparser.md)
- [Polynomial Arithmetic, Evaluation, and Roots](polynomial-operations.md)
- [Changing Coefficient Domains](coefficient-domains.md)
- [Polynomial Systems and Gröbner Bases](../computational-algebra/groebner-bases.md)

## Official References

- [Polynomial ring constructor](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_ring_constructor.html)
- [Sage polynomial tutorial](https://doc.sagemath.org/html/en/tutorial/tour_polynomial.html)
