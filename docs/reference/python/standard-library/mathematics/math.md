# math

The `math` module provides mathematical functions, including exact integer operations and floating-point calculations.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `math.gcd(*integers)` | Greatest common divisor. |
| `math.lcm(*integers)` | Least common multiple. |
| `math.isqrt(n)` | Exact floor of the square root of a nonnegative integer. |
| `math.comb(n, k)` | Binomial coefficient: number of unordered selections. |
| `math.perm(n, k=None)` | Number of ordered selections without repetition. |
| `math.factorial(n)` | Exact factorial. |
| `math.prod(iterable, start=1)` | Product of an iterable. |
| `math.sqrt(x)` | Floating-point square root. |
| `math.log(x), math.log(x, base)` | Natural logarithm or logarithm in a specified base. |
| `math.log2(x), math.log10(x)` | Base-2 and base-10 logarithms. |
| `math.exp(x)` | Floating-point exponential. |
| `math.floor(x)` | Round toward negative infinity. |
| `math.ceil(x)` | Round toward positive infinity. |
| `math.trunc(x)` | Truncate toward zero. |
| `math.fsum(iterable)` | Accurate floating-point summation. |
| `math.isclose(a, b, rel_tol=1e-9, abs_tol=0.0)` | Approximate equality test. |
| `math.isfinite(x), math.isinf(x), math.isnan(x)` | Inspect special floating-point values. |
| `math.pi, math.e, math.inf, math.nan` | Common mathematical constants and special values. |

## Exact Integer Operations

```python
from math import gcd, lcm, isqrt, prod, comb, perm, factorial

assert gcd(84, 30) == 6
assert gcd(12, 18, 24) == 6
assert lcm(12, 18) == 36

assert isqrt(99) == 9
assert isqrt(10 ** 100) == 10 ** 50

assert comb(10, 3) == 120
assert perm(10, 3) == 720
assert factorial(5) == 120
assert prod([2, 3, 5]) == 30

# Perfect square test
n = 144
assert isqrt(n) ** 2 == n
```

## Division and Rounding

```python
import math

assert math.floor(-1.1) == -2
assert math.ceil(-1.1) == -1
assert math.trunc(-1.1) == -1

# Exact floor and ceiling division of integers
a, b = 17, 5

floor_div = a // b
ceil_div = -(-a // b)

assert floor_div == 3
assert ceil_div == 4
```

## Floating-Point Operations

```python
assert math.sqrt(25) == 5.0
assert math.log2(1024) == 10.0
assert math.log10(1000) == 3.0

assert math.isclose(math.sqrt(2) ** 2, 2)
assert math.fsum([1e16, 1.0, -1e16]) == 1.0

assert math.isinf(math.inf)
assert math.isnan(math.nan)
assert math.isfinite(42.0)
```

## Common Mistakes

- Use `isqrt()` instead of converting a floating-point square root back into an integer.
- Use `n.bit_length()` rather than floating-point logarithms when an exact integer bit width is required.
- `math.pow()` converts its arguments to floats. Built-in `pow()` and `**` preserve exact nonnegative integer powers.
- Avoid `math.ceil(a / b)` for large integers because `/` produces a floating-point approximation. Use exact ceiling division instead.
- `math.isclose()` may require a nonzero absolute tolerance when comparing values near zero.
- `math.nan` does not compare equal to itself. Use `math.isnan()`.
- Use `cmath` for mathematical functions involving complex numbers.

## Related Topics

- [Arithmetic and Bitwise Operations](../../core/arithmetic-and-bitwise.md)
- [fractions](fractions.md)
- [decimal](decimal.md)
- [gmpy2](../../third-party/gmpy2.md)

## References

- [math — Python Documentation](https://docs.python.org/3.12/library/math.html)