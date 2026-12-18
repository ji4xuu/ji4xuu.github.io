# gmpy2

gmpy2 uses GMP, MPFR and MPC to provide multiprecision integers, rationals, reals and complex numbers. Install the `gmpy2` package for exact large-integer arithmetic and controlled-precision numerical computation.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `gmpy2.mpz(value, base=0), mpq(numerator,denominator)` | Construct an arbitrary-precision integer or normalized rational. |
| `gmpy2.mpfr(value), get_context().precision` | Construct a multiprecision real and read or configure binary precision. |
| `gmpy2.gcd(a,b), lcm(a,b), gcdext(a,b)` | Return GCD, LCM or tuple `(g,s,t)` with `a*s+b*t == g`. |
| `gmpy2.powmod(a,e,m), invert(a,m)` | Return modular exponentiation or inverse (noninvertible values raise). |
| `gmpy2.isqrt(n), iroot(n,k)` | Integer square-root floor or `(root, exact)` for the kth root. |
| `gmpy2.is_prime(n), next_prime(n)` | Test probable primality or locate the next probable prime greater than n. |
| `int(value), value.digits(base=10)` | Convert compatible values to a Python int or format an `mpz` in a selected base. |

## Examples

```python
import gmpy2 as g

a = g.mpz("12345678901234567890")
assert int(a) == 12345678901234567890
assert g.mpq(2, 4) == g.mpq(1, 2)
d, s, t = g.gcdext(84, 30)
assert d == 6 and 84*s + 30*t == d
assert g.powmod(3, 4, 7) == 4
assert g.invert(3, 7) == 5
assert g.isqrt(99) == 9
root, exact = g.iroot(82, 4)
assert root == 3 and not exact
assert g.is_prime(97) and g.next_prime(97) == 101
```

## Common Mistakes

- `mpz` interoperates with many Python integer operations, but APIs expecting Python's exact concrete `int` type may need an explicit conversion.
- An integer root is a floor by default. Inspect the exactness flag when testing perfect powers.
- A modular inverse requires coprimality. `invert` raises `ZeroDivisionError` for a missing inverse.
- Primality testing for large inputs is generally probabilistic. MPFR precision is measured in bits and real arithmetic is rounded.

## Related Topics

- [Arithmetic and Bitwise Operations](../core/arithmetic-and-bitwise.md)
- [math](../standard-library/mathematics/math.md)
- [SymPy](sympy.md)

## References

- [gmpy2 documentation](https://gmpy2.readthedocs.io/en/latest/)
- [Integer functions](https://gmpy2.readthedocs.io/en/latest/mpz.html)
