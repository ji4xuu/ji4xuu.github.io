# Zmod and Modular Rings

`Zmod(n)` represents the quotient ring of integers modulo n. It is a field exactly when n is prime for n larger than one. With a composite modulus, units, zero divisors, and noninvertible elements must be distinguished.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `R = Zmod(n), Integers(n)` | Create the residue ring with positive modulus n. |
| `R(a), Mod(a, n)` | Construct a residue class. |
| `R.order(), R.characteristic(), R.is_field()` | Inspect number of elements, characteristic, and field status. |
| `a.parent(), a.lift()` | Inspect the residue ring and return an integer representative. |
| `a + b, a * b, a**e` | Perform arithmetic within the ring. |
| `a.is_unit(), a.is_zero()` | Test invertibility and equality to zero. A nonzero nonunit in `Zmod(n)` is a zero divisor. |
| `~a, a.inverse_of_unit()` | Invert a unit (nonunits raise an exception). |
| `a.multiplicative_order()` | Return the order of an invertible element in the multiplicative group. |

## Examples

Work in a composite residue ring and identify units.

```python
from sage.all import ZZ, Zmod, Mod

R = Zmod(12)
a, b = R(5), R(8)
assert a.parent() is R
assert (a + b).lift() == 1
assert R(14) == R(2)
assert Mod(14, 12) == R(2)
assert R.order() == R.characteristic() == 12
assert not R.is_field()
assert a.is_unit() and not b.is_unit()
assert R(4) * R(3) == R.zero()
assert not b.is_unit() and not b.is_zero()
assert a * (~a) == R.one()
assert a.multiplicative_order() == 2
assert a.lift().parent() is ZZ
```

A prime modulus gives field arithmetic.

```python
from sage.all import Zmod

F = Zmod(11)
assert F.is_field()
x = F(7)
assert x * x.inverse_of_unit() == F(1)
assert F(3) / F(2) == F(7)
```

## Explanation

In $\mathbb{Z}/n\mathbb{Z}$, a residue class of $a$ is a unit exactly when $\gcd(a,n)=1$. Multiplication by a nonunit need not be injective.
For a composite modulus, algorithms requiring division by arbitrary nonzero pivots or leading coefficients may fail. Keep the ring explicit and use algorithms valid for that domain.

## Common Mistakes

- `Zmod(n)` is well-defined for composite n. Do not assume every nonzero element has an inverse.
- Do not force a composite residue ring to be treated as a field. A false field assumption can invalidate later computations.
- `lift()` returns a representative, losing the modulus from the type. Keep the parent alongside the value if ring arithmetic will continue.
- `Zmod(p**k)` and `GF(p**k)` are different algebraic objects when k is greater than one. The next page shows finite field extensions.

## Related Topics

- [Modular Arithmetic, GCD, Inverses, and CRT](../number-theory/modular-arithmetic.md)
- [Finite Fields and Extensions](finite-fields.md)
- [Ideals and Quotient Rings](../abstract-algebra/ideals-and-quotients.md)

## Official References

- [Integer modular ring](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/integer_mod_ring.html)
- [Modular integer elements](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/integer_mod.html)
