# Number Utilities

`Crypto.Util.number` works with native Python integers and unsigned byte representations. It provides convenient exact-integer operations and basic number-theoretic functions used alongside SageMath and Python's built-in arithmetic.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `bytes_to_long(data)` | Interpret a byte string as an unsigned big-endian integer. |
| `long_to_bytes(n, blocksize=0)` | Serialize a nonnegative integer in big-endian order. A positive block size pads the length to a multiple of that size. |
| `size(n)` | Return the significant bit length of a nonnegative integer. |
| `ceil_div(n, d)` | Perform exact upward-rounded integer division for positive divisor d. |
| `GCD(*integers)` | Return the greatest common divisor. |
| `inverse(u, v)` | Return the modular inverse of u modulo positive v when it exists. |
| `isPrime(n, false_positive_prob=1e-6)` | Test primality using the library's probable-prime testing routines. |
| `getPrime(nbits)` | Generate a prime with the requested bit length. See Randomness for random input generation. |

## Examples

### Integer and byte conversion

```python
from Crypto.Util.number import bytes_to_long, long_to_bytes, size

assert bytes_to_long(bytes.fromhex("001234")) == 4660
assert long_to_bytes(4660) == bytes.fromhex("1234")
assert long_to_bytes(4660, blocksize=4).hex() == "00001234"
assert long_to_bytes(256, blocksize=1).hex() == "0100"  # two bytes
assert size(255) == 8
assert size(256) == 9
```

### Exact arithmetic

```python
from Crypto.Util.number import GCD, inverse, ceil_div, isPrime

assert GCD(84, 30) == 6
assert ceil_div(17, 8) == 3
assert inverse(3, 11) == 4
assert (3 * inverse(3, 11)) % 11 == 1
assert isPrime(97) is True
assert not isPrime(91)  # 7 * 13
```

## Common Mistakes

- `bytes_to_long` discards leading-zero width. Store that width separately when it is part of a binary format.
- A `blocksize` argument rounds the output length up to a multiple. Use Python's `int.to_bytes(length, 'big')` when the byte width must be exact.
- These conversions use unsigned big-endian representation. Python's built-in integer conversions cover signed values and little-endian formats.
- `inverse` raises `ValueError` when the inverse does not exist. Large-input probable-prime testing should be distinguished from proven primality.

## Related Topics

- [Byte Utilities](byte-utilities.md)
- [Randomness](randomness.md)
- [Strings and Bytes](../python/core/strings-and-bytes.md)
- [Exact Integers and Rational Numbers](../sage/number-theory/integers-and-rationals.md)
- [Modular Arithmetic](../sage/number-theory/modular-arithmetic.md)

## Official References

- [Crypto.Util reference](https://www.pycryptodome.org/src/util/util#module-Crypto.Util.number)
- [Number utilities in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Util/number.py)
