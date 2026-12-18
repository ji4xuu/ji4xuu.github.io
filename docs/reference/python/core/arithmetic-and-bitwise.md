# Arithmetic and Bitwise Operations

Python integers have arbitrary precision. Exact integer arithmetic, Euclidean division, modular exponentiation and bit-width management are fundamental when working with mathematical objects and serialized binary data.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `a + b, a - b, a * b, a / b` | Integer operands remain integers for the first three operations. `/` performs true division. |
| `a // b, a % b, divmod(a,b)` | Floor quotient, remainder and the pair `(quotient, remainder)`. |
| `a ** e, pow(a,e)` | Raise to a power. Nonnegative integer exponents preserve exact integer results. |
| `pow(a,e,m), pow(a,-1,m)` | Compute a residue of a power or a modular inverse when `a` is coprime with nonzero `m`. |
| `a & b, a \| b, a ^ b, ~a` | Bitwise AND, OR, XOR and complement for integers. |
| `a << n, a >> n` | Multiply by `2**n` or floor-divide by `2**n` for nonnegative shift distance. |
| `n.bit_length(), n.bit_count()` | Significant bit width and population count of the absolute value. |
| `mask = (1 << width) - 1` | Bitmask selecting the lowest `width` bits. |
| `x & mask, (x >> offset) & mask` | Truncate to a fixed width or isolate a field starting at an offset. |

## Examples

Python's quotient rounds toward negative infinity and its remainder has the divisor's sign. The identity `a == q*b + r` always holds for nonzero integer `b`.

```python
from math import gcd

q, r = divmod(-17, 5)
assert (q, r) == (-4, 3)
assert -17 == q * 5 + r
assert 2 ** 100 == 1267650600228229401496703205376
assert pow(3, 4, 7) == 4
assert gcd(3, 7) == 1
assert pow(3, -1, 7) == 5
assert (3 * 5) % 7 == 1
```

Emulate unsigned fixed-width registers for ordinary integer manipulation.

```python
width = 8
mask = (1 << width) - 1
x = 0b10110001
assert (x >> 4) & 0xF == 0xB
assert x ^ 0x0F == 0b10111110
assert (~x) & mask == 0b01001110
assert (255 + 1) & mask == 0
assert x.bit_length() == 8 and x.bit_count() == 4

def rotate_left(value, shift, width):
    if width <= 0:
        raise ValueError("width must be positive")
    shift %= width
    mask = (1 << width) - 1
    value &= mask
    return ((value << shift) | (value >> (width - shift))) & mask

assert rotate_left(x, 1, 8) == 0b01100011
```

## Common Mistakes

- `^` means XOR in Python. Exponentiation uses `**`.
- `/` on huge integers can lose precision or overflow during conversion to float. Use `//`, `divmod`, or a rational type for exact results.
- `pow(a, -1, m)` raises `ValueError` when no inverse exists. Three-argument `pow` avoids constructing the full power first.
- Bitwise operations on negative integers behave as though there were infinitely many leading sign bits. Apply a mask to model an unsigned word. Negative shifts are invalid.
- `bit_count()` requires Python 3.10 or later. Integer conversion width and signedness are covered in Strings and Bytes.

## Related Topics

- [Strings and Bytes](strings-and-bytes.md)
- [math](../standard-library/mathematics/math.md)
- [gmpy2](../third-party/gmpy2.md)
- [SymPy](../third-party/sympy.md)
- [struct](../standard-library/encoding-and-binary-data/struct.md)

## References

- [Numeric types and bitwise operations](https://docs.python.org/3.12/library/stdtypes.html#numeric-types-int-float-complex)
- [pow and divmod](https://docs.python.org/3.12/library/functions.html#pow)
