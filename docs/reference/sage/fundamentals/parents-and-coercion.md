# Mathematical Types, Parents, and Coercion

A Sage element belongs to a parent that determines its operations and identities. A Python class describes implementation type, while a mathematical parent distinguishes such domains as integers, rational numbers, and residue rings.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `type(x), x.parent(), parent(x)` | Inspect the implementation class or mathematical parent. The general `parent` function also accepts Python objects. |
| `ZZ(n), QQ(q), GF(p)(n), Zmod(n)(k)` | Explicitly construct or convert an element in a specified parent. |
| `R.has_coerce_map_from(S)` | Test whether Sage has a canonical coercion from S to R. |
| `R.coerce(x), R(x)` | Request canonical coercion or attempt an explicit conversion into R. |
| `R.characteristic(), R.is_field(), R.is_exact()` | Inspect algebraic and arithmetic properties of a ring. |
| `x.base_ring(), x.change_ring(S)` | Inspect or change the coefficient domain of objects supporting these operations. |
| `RealField(prec), RR, RDF` | Construct arbitrary precision real fields or use the standard real and double fields. |
| `r.n(prec=...), r.n(digits=...)` | Compute a numerical approximation with requested precision. |

## Examples

Inspect parents and arithmetic that promotes an exact integer to a rational.

```python
from sage.all import ZZ, QQ, GF, Zmod, parent

assert type(2) is int
assert parent(2) is int
n = ZZ(2)
q = QQ(1) / 3
assert n.parent() is ZZ and q.parent() is QQ
assert (n + q).parent() is QQ
assert QQ.has_coerce_map_from(ZZ)
assert not ZZ.has_coerce_map_from(QQ)
assert ZZ(QQ(4)) == 4

F = GF(7)
R = Zmod(8)
assert F(10) == F(3)
assert F.is_field() and not R.is_field()
assert F.characteristic() == 7
assert F.is_exact()
```

Choose exact rationals or a specific finite-precision real field.

```python
from sage.all import QQ, RealField

q = QQ(1) / 10
R = RealField(100)
r = R(q)
assert q.parent() is QQ
assert q.parent().is_exact()
assert r.parent() is R
assert R.precision() == 100
assert not R.is_exact()
assert abs(10*r - 1) < R("1e-25")
```

## Explanation

Coercion selects a common parent using an available canonical map. Explicit conversion can succeed even where automatic coercion is unavailable, such as converting an integral rational to `ZZ`.
Precision for `RealField` is measured in bits. Increasing precision after an approximate value is created cannot generally recover information lost at the original precision.

## Common Mistakes

- Inspect the parent of a result after division, inversion, or matrix operations. It can differ from the input parent.
- `int`, `float`, `ZZ`, `QQ`, and `RealField` represent different domains. Use explicit Sage constructors to avoid unintended native arithmetic.
- A successful explicit conversion does not imply every value in the source domain can be converted. For example, `ZZ(QQ(1)/2)` fails.
- Residue rings of different moduli and unrelated finite field parents do not admit arbitrary canonical coercions. Select a mathematically valid map explicitly.

## Related Topics

- [Sage Syntax and the Preparser](syntax-and-preparser.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)
- [Changing Coefficient Domains](../polynomials/coefficient-domains.md)

## Official References

- [Coercion model](https://doc.sagemath.org/html/en/reference/coercion/)
- [Parents and elements](https://doc.sagemath.org/html/en/reference/structure/index.html)
- [Real numbers](https://doc.sagemath.org/html/en/reference/rings_numerical/sage/rings/real_mpfr.html)
