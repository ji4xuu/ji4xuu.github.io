# math

The `math` module contains real-valued numerical functions and selected exact integer operations. Prefer exact variants for integer bounds and combinatorial quantities.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `math.gcd(*integers), math.lcm(*integers)` | Nonnegative greatest common divisor and least common multiple. |
| `math.isqrt(n)` | Exact floor of the square root of a nonnegative integer. |
| `math.comb(n,k), math.perm(n,k=None)` | Exact numbers of unordered and ordered selections without repetition. |
| `math.factorial(n), math.prod(iterable, start=1)` | Exact factorial or product for integer inputs. |
| `math.sqrt(x), math.log(x, base=math.e), math.exp(x)` | Floating-point square root, logarithm and exponential. |
| `math.floor(x), math.ceil(x), math.trunc(x)` | Integer rounding downward, upward and toward zero. |
| `math.fsum(iterable), math.isclose(a,b,rel_tol=1e-9,abs_tol=0.0)` | Accurate floating-point summation and an approximate equality test. |
| `math.pi, math.e, math.inf, math.nan` | Common floating-point constants. |

## Examples

```python
import math

assert math.gcd(84, 30) == 6
assert math.lcm(12, 18) == 36
assert math.isqrt(99) == 9
assert math.isqrt(10**100) == 10**50
assert math.comb(10, 3) == 120
assert math.perm(10, 3) == 720
assert math.prod([2, 3, 5]) == 30
assert math.floor(-1.1) == -2
assert math.isclose(math.sqrt(2) ** 2, 2)
assert math.fsum([1e16, 1.0, -1e16]) == 1.0
```

## Common Mistakes

- Use `isqrt` instead of converting a float square root back to an integer. Large integer precision can be lost in `sqrt`.
- `math.pow` converts inputs to float. Built-in `pow` preserves exact integer powers and supports a modulus.
- Use an absolute tolerance when comparing values close to zero. `math.nan` does not compare equal to itself. Use `math.isnan`.
- For complex arguments, use `cmath`.

## Related Topics

- [Arithmetic and Bitwise Operations](../../core/arithmetic-and-bitwise.md)
- [fractions](fractions.md)
- [gmpy2](../../third-party/gmpy2.md)

## References

- [math — Python documentation](https://docs.python.org/3.12/library/math.html)
