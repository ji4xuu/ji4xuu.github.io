# Changing Coefficient Domains

Changing the coefficient domain transports a polynomial into a ring with new coefficient arithmetic while preserving the polynomial variable structure. Some conversions lose information, whereas embeddings into extension fields preserve it.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `R.base_ring(), R.change_ring(K)` | Inspect the current coefficient ring or construct a corresponding ring over K. |
| `f.change_ring(K)` | Convert the coefficients to K and return a polynomial in the new ring. |
| `S(f)` | Explicitly convert a compatible polynomial into the specified target ring. |
| `f.map_coefficients(func, new_base_ring=...)` | Apply a function to the coefficients, optionally specifying the target domain. |
| `f.roots(ring=K)` | Ask a supported univariate polynomial implementation for roots in another ring. |
| `f.is_irreducible(), f.factor()` | Test irreducibility and factor only with respect to the current domain. |
| `f.parent(), f.degree(), f.leading_coefficient()` | Inspect the parent and degree again after conversion. |

## Examples

Reduce integer coefficients modulo a prime and observe a possible degree drop.

```python
from sage.all import ZZ, QQ, GF, PolynomialRing

R = PolynomialRing(ZZ, "x")
x = R.gen()
f = 5*x**2 + 2*x + 1
Q = f.change_ring(QQ)
assert Q.parent().base_ring() is QQ and Q.degree() == 2
mapped = Q.map_coefficients(lambda c: c / 2)
assert 2*mapped == Q

F = GF(5)
S = R.change_ring(F)
y = S.gen()
g = f.change_ring(F)
assert g.parent() is S
assert g == 2*y + 1
assert g.degree() == 1
assert S(f) == g
```

Extend coefficients to a field in which a polynomial splits.

```python
from sage.all import GF, PolynomialRing

K = GF(3)
R = PolynomialRing(K, "t")
t = R.gen()
f = t**2 + 1
assert f.is_irreducible() and f.roots() == []

L = GF(9, name="a", modulus=f)
a = L.gen()
g = f.change_ring(L)
assert g.parent().base_ring() is L
assert set(g.roots(multiplicities=False)) == {a, -a}
assert set(f.roots(ring=L, multiplicities=False)) == {a, -a}
assert g.factor().value() == g
```

## Explanation

Reduction from `ZZ` to `GF(p)` is a ring homomorphism but is not injective. A coefficient divisible by p maps to zero, which can reduce the degree or make an entire polynomial vanish.
When converting rational coefficients to positive characteristic, denominators must become units. Extending a finite field requires a suitable defining polynomial or compatible embedding.

## Common Mistakes

- `change_ring` returns a new polynomial. Store the result and obtain generators from its new parent before constructing additional expressions.
- Coefficient conversion is not substitution of a generator. Use evaluation or `.subs` for substitution.
- Some conversions cannot be performed because a coefficient has no valid image in the target domain.
- Do not infer roots or irreducibility over the original domain from a factorization after reduction. Inspect the target parent explicitly.

## Related Topics

- [Mathematical Types, Parents, and Coercion](../fundamentals/parents-and-coercion.md)
- [Polynomial Ring Construction](polynomial-rings.md)
- [Polynomial Arithmetic, Evaluation, and Roots](polynomial-operations.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Polynomial element reference](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_element.html)
- [Polynomial constructions](https://doc.sagemath.org/html/en/constructions/polynomials.html)
