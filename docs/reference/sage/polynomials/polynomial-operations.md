# Polynomial Arithmetic, Evaluation, and Roots

Polynomial operations take place in the element's parent. Division algorithms, factorization and root finding depend on both the variables and the coefficient domain.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `f + g, f * g, f**n` | Perform addition, multiplication, or nonnegative integer powering in the ring. |
| `f.quo_rem(g), f // g, f % g` | Compute quotient and remainder where polynomial division is supported. |
| `f.gcd(g), f.xgcd(g)` | Compute the GCD and, for supported univariate domains, a Bézout relation. |
| `f.degree(), f.leading_coefficient(), f.monic()` | Inspect degree and leading coefficient or normalize to a monic polynomial. |
| `f.derivative(), f.derivative(x)` | Differentiate in the univariate or selected multivariate variable. |
| `f(value), g(xval,yval), g.subs({x:value})` | Evaluate at arguments or substitute selected variables. |
| `f.roots(multiplicities=True), f.roots(multiplicities=False)` | Return root/multiplicity pairs or distinct roots in the requested domain. |
| `f.factor(), f.is_irreducible()` | Factor over the coefficient ring or test irreducibility. |
| `factorization.unit(), factorization.value()` | Read the leading unit or reconstruct the factored polynomial. |

## Examples

Inspect quotient, remainder, GCD, evaluation and multiplicities over QQ.

```python
from sage.all import QQ, PolynomialRing

R = PolynomialRing(QQ, "x")
x = R.gen()
f = (x - 2)**2 * (x + 1)
g = x - 2
q, r = f.quo_rem(g)
assert r == 0 and q*g == f
assert f % g == 0
assert f.gcd((x-2)*(x+3)) == x-2
assert f.derivative() == 3*x**2 - 6*x
assert f(2) == 0
assert dict(f.roots()) == {-1: 1, 2: 2}
assert set(f.roots(multiplicities=False)) == {-1, 2}
assert f.factor().value() == f
```

Evaluate a multivariate polynomial or substitute only selected variables.

```python
from sage.all import QQ, PolynomialRing

R = PolynomialRing(QQ, names=("x", "y"))
x, y = R.gens()
g = x**2 + x*y + 2*y
assert g(2, 3) == 16
assert g.subs({x: 2}) == 4 + 4*y
assert g.derivative(x) == 2*x + y
assert g.derivative(y) == x + 2
```

## Explanation

The identity $f=qg+r$ describes division with remainder. Over a field, the usual univariate algorithm produces a remainder of smaller degree than the nonzero divisor.
`roots()` returns roots expressible in the requested domain. The polynomial's factorization over one coefficient ring can differ from its factorization over an extension.

## Common Mistakes

- A nonzero leading coefficient need not be invertible over `ZZ` or a composite residue ring. Polynomial division and normalization may require a broader domain.
- `roots()` may return fewer values than the degree, including no roots in the base field. Inspect multiplicities and choose a larger field when appropriate.
- Factorization and irreducibility are properties relative to a domain. A polynomial irreducible over `QQ` can split over another field.
- Root list ordering and factor ordering may vary. Compare roots as sets or maps when order is irrelevant.

## Related Topics

- [Polynomial Ring Construction](polynomial-rings.md)
- [Changing Coefficient Domains](coefficient-domains.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Polynomial element reference](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_element.html)
- [Multivariate polynomial elements](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/multi_polynomial.html)
