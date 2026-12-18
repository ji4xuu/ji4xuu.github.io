# The Integer Ring and Rational Field

`ZZ` is the parent of Sage integers and `QQ` is the field of rational numbers. Selecting one as a coefficient domain changes which inverses exist, what division means, and which algorithms are applicable.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `ZZ, QQ` | Canonical integer ring and rational field parents. |
| `ZZ(x), QQ(x)` | Construct elements in the requested ring or field when conversion is defined. |
| `R.zero(), R.one(), R.characteristic()` | Return additive identity, multiplicative identity, and characteristic. |
| `R.is_ring(), R.is_field(), R.is_exact()` | Inspect parent properties. |
| `R.fraction_field()` | Construct the fraction field of an integral domain. |
| `R['x']`, `PolynomialRing(R, 'x')` | Use the parent as the coefficient ring of a polynomial ring. |
| `matrix(R, rows), vector(R, entries)` | Build algebraic linear objects over the selected coefficient domain. |
| `a.is_unit()` | Test whether an element has an inverse inside its parent. |

## Examples

Compare algebraic properties, identities, and units.

```python
from sage.all import ZZ, QQ

assert ZZ.characteristic() == QQ.characteristic() == 0
assert not ZZ.is_field() and QQ.is_field()
assert ZZ.is_exact() and QQ.is_exact()
assert ZZ.zero().parent() is ZZ
assert QQ.one().parent() is QQ
assert ZZ.fraction_field() is QQ
assert ZZ(-1).is_unit()
assert not ZZ(2).is_unit()
assert QQ(2).is_unit()
```

The same mathematical coefficients can define objects over different domains.

```python
from sage.all import ZZ, QQ, PolynomialRing, matrix

R = PolynomialRing(ZZ, "x")
S = PolynomialRing(QQ, "x")
x = R.gen()
f = x**2 + 2
assert f.parent().base_ring() is ZZ
assert S(f).parent().base_ring() is QQ

A = matrix(ZZ, [[2, 0], [0, 3]])
Aq = A.change_ring(QQ)
assert A.base_ring() is ZZ
assert Aq.base_ring() is QQ
assert Aq.inverse().base_ring() is QQ
```

## Explanation

An integral domain admits a fraction field. For integers that field is `QQ`, where every nonzero element is invertible. Over `ZZ`, the units are only $1$ and $-1$.
Many polynomial or matrix algorithms assume a field so they can divide by nonzero leading coefficients or pivots. Changing to `QQ` is a mathematical change of domain and can introduce rational coefficients.

## Common Mistakes

- `ZZ` and `QQ` are parent objects, while `ZZ(2)` and `QQ(2)` are elements.
- A division that is possible over `QQ` may leave the integer ring even if the inputs are integers.
- Use explicit coefficient domains for matrices and polynomials rather than relying on inference.
- Changing to an approximate real field trades exact identities and arithmetic for finite precision.

## Related Topics

- [Mathematical Types, Parents, and Coercion](../fundamentals/parents-and-coercion.md)
- [Exact Integers and Rational Numbers](../number-theory/integers-and-rationals.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)

## Official References

- [Integer ring](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer_ring.html)
- [Rational field](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/rational_field.html)
