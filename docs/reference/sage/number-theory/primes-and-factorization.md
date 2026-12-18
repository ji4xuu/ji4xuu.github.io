# Primes and Factorization

Sage provides primality predicates, prime enumeration, and structured integer factorizations. Its proof policy controls whether certain algorithms require proven results or accept probable primes.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `n.is_prime(proof=True), n.is_pseudoprime()` | Test proven primality or probable primality. |
| `next_prime(n), previous_prime(n)` | Return the next or previous prime strictly beyond n. |
| `prime_range(start, stop)` | Return primes in the half-open interval. |
| `random_prime(n, lbound=2, proof=True)` | Sample a prime within inclusive bounds under the specified proof policy. |
| `factor(n), n.factor()` | Return a factorization object with unit and prime/exponent factors. |
| `list(factor(n)), factor(n).value()` | List factor/exponent pairs or reconstruct the original value. |
| `n.divisors(), euler_phi(n)` | List positive divisors of a positive integer and count reduced residues modulo n. |
| `n.is_perfect_power(), n.is_square()` | Test perfect-power or perfect-square structure. |

## Examples

Check primality and enumerate a finite range.

```python
from sage.all import ZZ, next_prime, previous_prime, prime_range

n = ZZ(97)
assert n.is_prime(proof=True)
assert n.is_pseudoprime()
assert not ZZ(91).is_prime()
assert next_prime(97) == 101
assert previous_prime(97) == 89
assert prime_range(10, 24) == [11, 13, 17, 19, 23]
```

Inspect an exact factorization and reconstruct its value.

```python
from sage.all import ZZ, factor, euler_phi

n = ZZ(360)
fac = factor(n)
assert dict(fac) == {2: 3, 3: 2, 5: 1}
assert fac.value() == n
assert fac.unit() == 1
assert ZZ(18).divisors() == [1, 2, 3, 6, 9, 18]
assert euler_phi(18) == 6
assert ZZ(64).is_perfect_power()
assert not ZZ(65).is_square()
```

## Explanation

A factorization records a unit separately from nonunit factors and their exponents. For a nonzero integer $n$, this representation is useful for arithmetic functions and divisor enumeration.
The time required to factor an integer can grow substantially with its size and structure. A quick primality check on a value does not imply that factoring arbitrary composites of the same size is quick.

## Common Mistakes

- `next_prime(n)` is strictly greater than n, even when n is already prime. `prime_range` excludes its upper bound.
- Use `proof=True` when proven primality is necessary. A probable-prime result is not a proof.
- Prime sampling in computational mathematics is different from selecting values for security-sensitive protocols. The examples above operate only on small mathematical inputs.
- Factorization of zero is not an ordinary finite prime decomposition. Handle zero before calling factorization routines.

## Related Topics

- [Modular Arithmetic, GCD, Inverses, and CRT](modular-arithmetic.md)
- [Exact Integers and Rational Numbers](integers-and-rationals.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Integer factorization and primality methods](https://doc.sagemath.org/html/en/reference/rings_standard/sage/rings/integer.html)
- [Arithmetic functions](https://doc.sagemath.org/html/en/reference/rings_standard/sage/arith/misc.html)
