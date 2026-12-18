# Byte Manipulation

`pwnlib.util.fiddling` contains convenience functions for hexadecimal representation, bit sequences, XOR, and hexadecimal displays. Use these functions on ordinary byte buffers and cross-reference Python's standard library for general-purpose encoding.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `enhex(data), unhex(text)` | Convert bytes to a hexadecimal string and hexadecimal text back to bytes. |
| `bits(data, endian='big')` | Return a list of bits using the selected order within each byte. |
| `unbits(values, endian='big')` | Reconstruct bytes from a sequence of bits. |
| `xor(a, b, cut='max')` | XOR input byte sequences. By default, shorter inputs repeat to the length of the longest input. |
| `xor(a, b, cut='min')` | Return XOR bytes limited to the shortest input length. |
| `hexdump(data, width=16, skip=True, begin=0)` | Return a formatted string showing byte offsets, hex bytes, and a readable character column. |
| `skip=False, width=n` | Show repeated rows and set the number of bytes displayed on each row. |

## Examples

### Hexadecimal and bit representation

```python
from pwnlib.util.fiddling import enhex, unhex, bits, unbits

data = bytes([13, 0])
assert enhex(data) == "0d00"
assert unhex("0d00") == data
assert bits(bytes([13]), endian="big") == [0, 0, 0, 0, 1, 1, 0, 1]
assert bits(bytes([13]), endian="little") == [1, 0, 1, 1, 0, 0, 0, 0]
assert unbits(bits(data)) == data
```

### XOR and display local records

```python
from pwnlib.util.fiddling import xor, hexdump

left = bytes([0x0f, 0xf0])
right = bytes([0xff, 0xff])
assert xor(left, right) == bytes([0xf0, 0x0f])
assert xor(left, bytes([0xff]), cut="min") == bytes([0xf0])

record = b"AB" + bytes([0, 255])
display = hexdump(record, width=8, skip=False)
assert "00000000" in display and "41 42" in display
print(display)  # offset, hexadecimal bytes and character display
```

## Common Mistakes

- Hexadecimal text and binary bytes have different lengths. `enhex` returns text, while `unhex` returns bytes.
- The bit order setting for `bits` applies within each byte. It does not change the overall sequence of bytes.
- For equal-length-only XOR operations, use `Crypto.Util.strxor`. Pwntools XOR can repeat shorter inputs unless a different output length is chosen.
- `hexdump` is formatted diagnostic output. Use the original bytes or an explicit representation when serializing records.

## Related Topics

- [Packing and Unpacking](packing-and-unpacking.md)
- [PyCryptodome Byte Utilities](../cryptodome/byte-utilities.md)
- [Python Strings and Bytes](../python/core/strings-and-bytes.md)
- [Python binascii](../python/standard-library/encoding-and-binary-data/binascii.md)

## Official References

- [Byte and bit utilities](https://docs.pwntools.com/en/stable/util/fiddling.html)
- [Byte utility source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/util/fiddling.py)
