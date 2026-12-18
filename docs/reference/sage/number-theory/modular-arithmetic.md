# Modular Arithmetic, GCD, Inverses, and CRT

Sage provides exact arithmetic functions for divisibility, modular operations, and systems of congruences.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `gcd(a, b), gcd(values)` | Greatest common divisor. |
| `lcm(a, b), lcm(values)` | Least common multiple. |
| `xgcd(a, b)` | Return `(g, s, t)` satisfying `a*s + b*t == g`. |
| `inverse_mod(a, m)` | Modular inverse of a modulo m. |
| `ZZ(a).inverse_mod(m)` | Integer method for modular inversion. |
| `power_mod(a, e, m)` | Modular exponentiation. |
| `crt(a, b, m, n)` | Combine two compatible congruences. |
| `crt(residues, moduli)` | Combine multiple congruences. |
| `CRT_list(residues, moduli)` | List-based CRT interface. |
| `Mod(a, m), Zmod(m)(a)` | Construct a modular integer. |
| `x.lift()` | Convert a modular integer to its integer representative. |

## GCD and Extended GCD

```python
from sage.all import *

gcd(84, 30)                       # 6
gcd([12, 18, 30])                 # 6
lcm(12, 18)                       # 36

a, b = ZZ(84), ZZ(30)
g, s, t = xgcd(a, b)

assert a*s + b*t == g
```

## Modular Operations

```python
from sage.all import *

inverse_mod(7, 26)                # 15
ZZ(7).inverse_mod(26)             # 15
power_mod(3, 4, 7)                # 4

x = Mod(10, 7)                    # 3 mod 7
x.lift()                          # 3

R = Zmod(7)
a = R(3)
b = R(5)

a + b                             # 1
a * b                             # 1
a**2                              # 2
```

## Chinese Remainder Theorem

```python
from sage.all import *

# x = 2 mod 3
# x = 3 mod 5
# x = 2 mod 7

residues = [2, 3, 2]
moduli = [3, 5, 7]

x = crt(residues, moduli)         # 23
x = CRT_list(residues, moduli)     # 23

M = lcm(moduli)                   # 105

# Compatible non-coprime moduli
x = crt(2, 8, 6, 9)              # 8 mod 18
```

For non-coprime moduli, two congruences are compatible when:

$$a \equiv b \pmod{\gcd(m,n)}$$

The combined solution is unique modulo `lcm(m, n)`.

## Common Mistakes

- Modular inversion requires `gcd(a, m) == 1`.
- Incompatible congruences cause CRT to raise an error.
- For non-coprime moduli, the combined modulus is their LCM, not their product.
- Ordinary integers do not retain their modulus.
- Use `.lift()` or `int(x)` to extract an integer from a modular element.

## Related Topics

- [Exact Integers and Rational Numbers](integers-and-rationals.md)
- [Zmod and Modular Rings](../rings-and-fields/modular-rings.md)
- [Primes and Factorization](primes-and-factorization.md)

## Official References

- [Sage Arithmetic Functions](https://doc.sagemath.org/html/en/reference/rings_standard/sage/arith/misc.html)
