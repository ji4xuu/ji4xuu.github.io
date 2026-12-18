# Modular Arithmetic, GCD, Inverses, and CRT

Modular arithmetic reduces integers to congruence classes with a chosen modulus. GCD and Bézout coefficients characterize invertibility and the compatibility of systems of congruences.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `gcd(a, b), gcd(values), lcm(a, b)` | Return greatest common divisor or least common multiple. |
| `xgcd(a, b)` | Return (g, s, t) such that a*s + b*t == g. |
| `inverse_mod(a, m), ZZ(a).inverse_mod(m)` | Return an integer inverse modulo m when gcd(a,m) = 1. |
| `power_mod(a, e, m)` | Compute modular exponentiation without first constructing the full power. |
| `crt(a, b, m, n)` | Return an integer satisfying two compatible residue equations. |
| `crt(residues, moduli), CRT_list(residues, moduli)` | Combine a list of compatible congruences. |
| `lcm(moduli)` | Compute the modulus describing all solutions for compatible integer congruences. |
| `Zmod(m)(a), Mod(a, m)` | Construct an element of the residue ring when continuing arithmetic in that domain. |
| `a_mod.lift()` | Return the canonical integer representative of a modular integer. |

## Examples

Use extended GCD to check and verify an inverse.

```python
from sage.all import ZZ, gcd, xgcd, inverse_mod, power_mod

a, b = ZZ(84), ZZ(30)
g, s, t = xgcd(a, b)
assert g == gcd(a, b) == 6
assert a*s + b*t == g

a, m = ZZ(7), ZZ(26)
assert gcd(a, m) == 1
u = inverse_mod(a, m)
assert (a*u) % m == 1
assert u == 15
assert power_mod(3, 4, 7) == 4
```

Combine coprime and compatible non-coprime congruences.

```python
from sage.all import ZZ, crt, CRT_list, lcm

residues = [ZZ(2), ZZ(3), ZZ(2)]
moduli = [ZZ(3), ZZ(5), ZZ(7)]
r = CRT_list(residues, moduli)
assert all(r % m == a for a, m in zip(residues, moduli))
assert r % lcm(moduli) == 23
assert crt(residues, moduli) % 105 == 23

r = crt(2, 8, 6, 9)
assert r % 6 == 2 and r % 9 == 8
assert r % lcm(6, 9) == 8
```

## Explanation

For two positive moduli $m$ and $n$, the congruences $x \equiv a \pmod m$ and $x \equiv b \pmod n$ are compatible exactly when their residues agree modulo $\gcd(m,n)$. The solution is unique modulo $\operatorname{lcm}(m,n)$.
An inverse of $a$ modulo $m$ exists exactly when $\gcd(a,m)=1$. From Bézout's relation $as+mt=1$, the inverse is represented by $s \bmod m$.

## Common Mistakes

- `inverse_mod` raises for a nonunit. Check the GCD when a modulus is composite.
- An integer residue carries no modulus. Use `Zmod` when subsequent operations must preserve the ring automatically.
- CRT does not require pairwise coprime moduli if their residues are compatible. Incompatible congruences raise an error.
- Do not compare a CRT output to an assumed representative without reducing modulo the combined modulus.

## Related Topics

- [Exact Integers and Rational Numbers](integers-and-rationals.md)
- [Zmod and Modular Rings](../rings-and-fields/modular-rings.md)
- [Primes and Factorization](primes-and-factorization.md)
- [Python Arithmetic and Bitwise Operations](../../python/core/arithmetic-and-bitwise.md)

## Official References

- [Sage arithmetic functions](https://doc.sagemath.org/html/en/reference/rings_standard/sage/arith/misc.html)
- [Integer methods](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer.html)
