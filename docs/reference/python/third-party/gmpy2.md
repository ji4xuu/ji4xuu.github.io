# gmpy2

gmpy2 provides high-performance multiprecision arithmetic using GMP, MPFR, and MPC.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `g.mpz(value), g.mpz(text, base)` | Multiprecision integer. |
| `g.mpq(a, b)` | Exact rational number. |
| `g.mpfr(value)` | Multiprecision real number. |
| `g.get_context().precision` | Floating-point precision in bits. |
| `g.gcd(a,b), g.lcm(a,b)` | GCD and LCM. |
| `g.gcdext(a,b)` | Extended GCD: `(d,s,t)`. |
| `g.powmod(a,e,m)` | Modular exponentiation. |
| `g.invert(a,m)` | Modular inverse. |
| `g.isqrt(n)` | Floor integer square root. |
| `g.iroot(n,k)` | Integer kth root and exactness flag. |
| `g.is_square(n), g.is_power(n)` | Perfect-square and perfect-power tests. |
| `g.is_prime(n), g.next_prime(n)` | Primality test and next probable prime. |
| `n.bit_length(), n.digits(base)` | Bit length and textual base representation. |
| `int(n)` | Convert to native Python integer. |

## Types and Conversions

```python
import gmpy2 as g

n = g.mpz("12345678901234567890")
n = g.mpz("ff", 16)               # 255

int(n)                            # Python int
n.digits(16)                      # 'ff'
n.bit_length()                    # 8

g.mpq(2, 4)                       # 1/2

g.get_context().precision = 100   # Bits, not decimal digits
```

## Integer and Modular Arithmetic

```python
import gmpy2 as g

g.gcd(84, 30)                     # 6
g.lcm(12, 18)                     # 36

d, s, t = g.gcdext(84, 30)
assert 84*s + 30*t == d

g.powmod(3, 4, 7)                 # 4
g.invert(3, 7)                    # 5
```

## Integer Roots

```python
g.isqrt(99)                       # 9

g.iroot(81, 4)                    # (3, True)
g.iroot(82, 4)                    # (3, False)

root, exact = g.iroot(81, 4)

g.is_square(81)                   # True
g.is_power(64)                    # True
```

## Primality

```python
g.is_prime(97)                    # True
g.next_prime(97)                  # 101
```

## Common Mistakes

- `mpz` and Python `int` are different types.
- Use `int(n)` when an external API requires native Python integers.
- `iroot(n,k)` requires n >= 0 and k > 0.
- Always inspect the exactness flag when checking an exact integer root.
- `invert(a,m)` raises `ZeroDivisionError` when no inverse exists.
- For large integers, primality tests generally provide probable-prime results.
- MPFR precision is measured in bits, not decimal digits.
- `mpz.digits()` returns a string, unlike Sage Integer.digits(), which returns a digit list.

## Related Topics

- [Arithmetic and Bitwise Operations](../core/arithmetic-and-bitwise.md)
- [math](../standard-library/mathematics/math.md)
- [SymPy](sympy.md)

## References

- [gmpy2 Documentation](https://gmpy2.readthedocs.io/en/latest/)
- [Integer Functions](https://gmpy2.readthedocs.io/en/latest/mpz.html)
