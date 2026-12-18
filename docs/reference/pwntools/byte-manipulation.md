# Byte Manipulation

Pwntools provides convenience functions for XOR, hexadecimal conversions, bit representations, and byte inspection.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `enhex(data)` | Bytes to hexadecimal string. |
| `unhex(text)` | Hexadecimal string to bytes. |
| `bits(data, endian="big")` | Convert bytes to a list of bits. |
| `unbits(values, endian="big")` | Reconstruct bytes from bits. |
| `xor(a, b)` | Bytewise XOR, repeating shorter inputs. |
| `xor(a, b, cut="min")` | Limit XOR output to the shortest input. |
| `hexdump(data)` | Formatted hexadecimal display. |
| `hexdump(data, width=n, skip=False)` | Customize hexadecimal display. |

## Hexadecimal and Bits

```python
from pwn import *

data = b"\x0d"

enhex(data)                       # '0d'
unhex("0d")                       # b'\x0d'

bits(data, endian="big")          # [0,0,0,0,1,1,0,1]
bits(data, endian="little")       # [1,0,1,1,0,0,0,0]

assert unbits(bits(data)) == data
```

## XOR

```python
a = b"\x0f\xf0"
b = b"\xff\xff"

xor(a, b).hex()                   # f00f
xor(a, b, cut="min").hex()        # f00f
```

## Hexadecimal Display

```python
data = b"hello\x00\x01\xff"

print(hexdump(data))
print(hexdump(data, width=8, skip=False))
```

## Common Mistakes

- `enhex()` returns text, while `unhex()` returns bytes.
- Bit order within bytes is different from byte order.
- Pwntools XOR supports unequal-length inputs.
- Crypto.Util.strxor requires equal-length inputs.
- `hexdump()` is diagnostic text, not a binary serialization format.

## Related Topics

- [Packing and Unpacking](packing-and-unpacking.md)
- [PyCryptodome Byte Utilities](../cryptodome/byte-utilities.md)
- [Python Strings and Bytes](../python/core/strings-and-bytes.md)

## Official References

- [Byte and Bit Utilities](https://docs.pwntools.com/en/stable/util/fiddling.html)
