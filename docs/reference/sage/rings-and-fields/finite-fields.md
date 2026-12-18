# Finite Fields and Extensions

Finite fields have prime-power order $q=p^d$. Sage constructs prime fields with `GF(p)` and extensions by adjoining a root of an irreducible polynomial over the prime field. Field elements retain their parent and support exact arithmetic.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `GF(p), GF(p**d, name='a')` | Construct the field with p or a prime-power number of elements. |
| `GF(p**d, name='a', modulus=f)` | Specify an irreducible degree-d defining polynomial over GF(p). |
| `F.<a> = GF(p^d, modulus=f)` | Sage preparser syntax for naming the field generator and binding it to `a`. |
| `F.order(), F.characteristic(), F.degree()` | Inspect field size, characteristic, and extension degree. |
| `F.gen(), F.gens(), F.modulus()` | Return a distinguished generator, the generator tuple, and the defining polynomial. |
| `F.prime_subfield()` | Return the prime field inside F. |
| `F.primitive_element()` | Return a generator of the nonzero multiplicative group. |
| `a.polynomial(), a.trace(), a.norm()` | Represent an extension element as a polynomial or compute trace and norm to the prime field. |
| `a.multiplicative_order(), ~a` | Compute the multiplicative order or inverse of a nonzero element. |
| `F(a), list(F)` | Coerce values into F or enumerate elements of a small finite field. |

## Examples

Compute in a prime field.

```python
from sage.all import GF

F = GF(11)
assert F.order() == 11
assert F.degree() == 1
assert F(14) == F(3)
assert F(3) / F(2) == F(7)
assert F(5).multiplicative_order() == 5
assert len(list(F)) == 11
```

Define an extension with an explicit irreducible polynomial and inspect the resulting basis.

```python
from sage.all import GF, PolynomialRing, Zmod

P = PolynomialRing(GF(3), "t")
t = P.gen()
f = t**2 + 1
assert f.is_irreducible()

F = GF(3**2, name="a", modulus=f)
a = F.gen()
assert F.order() == 9 and F.characteristic() == 3
assert F.degree() == 2
assert F.prime_subfield() == GF(3)
assert a**2 + 1 == 0
assert a.polynomial().list() == [0, 1]
assert (1 + a).polynomial().list() == [1, 1]
assert a.trace() == 0 and a.norm() == 1
assert a.multiplicative_order() == 4
assert F.primitive_element().multiplicative_order() == 8
assert not Zmod(9).is_field()
```

## Explanation

In the constructed field, elements are represented by polynomials of degree below two with coefficients in $\mathbb{F}_3$, reduced using $a^2=-1$. The chosen element `a` generates the field as an extension of its prime subfield.
A field generator defines the extension. A generator of the multiplicative group has order $q-1$ and may be a different element.

## Common Mistakes

- `GF(n)` requires n to be a prime power. A residue ring of the same cardinality can contain zero divisors and be algebraically different.
- An explicitly provided modulus must be irreducible over the intended prime field and have the required degree.
- For reproducible coordinates across programs, specify the modulus and generator convention. Equal field sizes alone do not determine how representations correspond.
- Enumerating `list(F)` is practical only for very small fields. Its length grows as the field order.

## Related Topics

- [Zmod and Modular Rings](modular-rings.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Changing Coefficient Domains](../polynomials/coefficient-domains.md)
- [Elliptic Curves](../elliptic-curves/curve-arithmetic.md)

## Official References

- [Finite field constructor](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/finite_field_constructor.html)
- [Finite field elements](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/element_base.html)
