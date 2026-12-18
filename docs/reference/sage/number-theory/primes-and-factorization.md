# Primes and Factorization

Sage provides primality testing, prime generation, integer factorization, and arithmetic functions.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `is_prime(n), ZZ(n).is_prime()` | Primality test. |
| `n.is_pseudoprime()` | Probable-prime test. |
| `next_prime(n), previous_prime(n)` | Next or previous prime. |
| `prime_range(start, stop)` | List primes in `[start, stop)`. |
| `random_prime(n, lbound=2, proof=True)` | Sample a prime within inclusive bounds. |
| `factor(n), ZZ(n).factor()` | Integer factorization object. |
| `list(factor(n))` | List of `(prime, exponent)` pairs. |
| `dict(factor(n))` | Dictionary mapping primes to exponents. |
| `factor(n).value()` | Reconstruct the original integer. |
| `divisors(n), ZZ(n).divisors()` | List positive divisors of a positive integer. |
| `euler_phi(n)` | Euler's totient function. |
| `n.is_perfect_power()` | Test whether n is a perfect power. |

## Primality and Prime Generation

```python
from sage.all import *

is_prime(97)                      # True
ZZ(97).is_prime(proof=True)       # True
ZZ(97).is_pseudoprime()           # True

next_prime(97)                    # 101
previous_prime(97)                # 89
prime_range(10, 24)               # [11, 13, 17, 19, 23]

p = random_prime(100, lbound=50)
```

## Integer Factorization

```python
from sage.all import *

n = ZZ(360)
f = factor(n)                     # 2^3 * 3^2 * 5

list(f)                           # [(2, 3), (3, 2), (5, 1)]
dict(f)                           # {2: 3, 3: 2, 5: 1}
f.value()                         # 360
f.unit()                          # 1

for p, e in f:
    print(p, e)
```

## Arithmetic Functions

```python
from sage.all import *

divisors(18)                      # [1, 2, 3, 6, 9, 18]
euler_phi(18)                     # 6

ZZ(64).is_perfect_power()         # True
ZZ(81).is_square()                # True
```

## Common Mistakes

- `next_prime(n)` returns a prime strictly greater than n.
- `previous_prime(n)` returns a prime strictly smaller than n.
- `prime_range()` excludes the upper bound.
- A probable-prime test is not a primality proof.
- Primality testing and integer factorization have very different computational costs.
- Factorization returns prime-exponent pairs, not individual prime factors.
- Zero has no ordinary finite prime factorization.

## Related Topics

- [Exact Integers and Rational Numbers](integers-and-rationals.md)
- [Modular Arithmetic](modular-arithmetic.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Sage Integer Methods](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer.html)
- [Sage Arithmetic Functions](https://doc.sagemath.org/html/en/reference/rings_standard/sage/arith/misc.html)
