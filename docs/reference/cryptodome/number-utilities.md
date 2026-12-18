# Number Utilities

Crypto.Util.number provides integer and byte conversions, modular arithmetic, and basic number-theoretic functions.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `bytes_to_long(data)` | Unsigned big-endian bytes to integer. |
| `long_to_bytes(n)` | Nonnegative integer to big-endian bytes. |
| `long_to_bytes(n, blocksize=k)` | Pad byte length to a multiple of k. |
| `size(n)` | Significant integer bit length. |
| `ceil_div(n,d)` | Ceiling of integer division. |
| `GCD(a,b)` | Greatest common divisor. |
| `inverse(a,m)` | Modular inverse. |
| `isPrime(n)` | Probable-prime test. |
| `getPrime(nbits)` | Generate a prime of the specified bit length. |

## Integer and Byte Conversions

```python
from Crypto.Util.number import *

data = bytes.fromhex("001234")

n = bytes_to_long(data)           # 4660
long_to_bytes(n).hex()            # '1234'
long_to_bytes(n, 4).hex()         # '00001234'

long_to_bytes(256).hex()          # '0100'
long_to_bytes(256, 1).hex()       # '0100'

size(255)                         # 8
size(256)                         # 9
```

## Native Python Equivalents

```python
n = 0x1234

int.from_bytes(b"\x12\x34", "big") # 4660
n.to_bytes(2, "big")              # b'\x12\x34'
n.to_bytes(4, "big")              # b'\x00\x00\x12\x34'

n.bit_length()                    # 13
```

## Number-Theoretic Operations

```python
from Crypto.Util.number import *

GCD(84, 30)                       # 6
ceil_div(17, 8)                   # 3
inverse(3, 11)                    # 4

isPrime(97)                       # True
isPrime(91)                       # False

p = getPrime(8)
assert p.bit_length() == 8
```

## Common Mistakes

- Byte conversions use unsigned big-endian representation.
- Leading zero bytes are lost when converting to an integer.
- `long_to_bytes(n, k)` produces a length that is a multiple of k, not necessarily exactly k.
- Use `int.to_bytes(length, "big")` for an exact byte width.
- Bit length is not byte length.
- Modular inversion requires coprimality.
- `inverse()` raises ValueError when no inverse exists.
- Probable primality is different from proven primality.

## Related Topics

- [Byte Utilities](byte-utilities.md)
- [Randomness](randomness.md)
- [Strings and Bytes](../python/core/strings-and-bytes.md)
- [Exact Integers and Rational Numbers](../sage/number-theory/integers-and-rationals.md)
- [Modular Arithmetic](../sage/number-theory/modular-arithmetic.md)

## Official References

- [Crypto.Util.number Reference](https://www.pycryptodome.org/src/util/util#module-Crypto.Util.number)
