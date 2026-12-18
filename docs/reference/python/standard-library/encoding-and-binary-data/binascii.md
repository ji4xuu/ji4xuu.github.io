# binascii

`binascii` provides lower-level conversions between binary data and ASCII representations, as well as checksum functions.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `hexlify(data, sep=None, bytes_per_sep=1)` | Convert binary data into hexadecimal bytes. |
| `unhexlify(text)` | Convert hexadecimal text or bytes into binary data. |
| `b2a_hex(data), a2b_hex(text)` | Aliases for `hexlify` and `unhexlify`. |
| `b2a_base64(data, newline=True)` | Encode binary data as Base64, optionally appending a newline. |
| `a2b_base64(text, strict_mode=False)` | Decode Base64 with optional strict validation. |
| `crc32(data, value=0)` | Calculate an unsigned 32-bit CRC checksum. |
| `crc_hqx(data, value)` | Calculate CRC-CCITT using a supplied initial value. |

## Examples

```python
import binascii

data = bytes.fromhex("0012ff")

# Hexadecimal conversion
assert binascii.hexlify(data) == b"0012ff"
assert binascii.hexlify(data, b":") == b"00:12:ff"
assert binascii.unhexlify(b"0012ff") == data

# Comparison with built-in methods
assert data.hex() == "0012ff"
assert bytes.fromhex("00 12 ff") == data

# Base64 conversion
encoded = binascii.b2a_base64(b"abc", newline=False)
assert encoded == b"YWJj"
assert binascii.a2b_base64(encoded, strict_mode=True) == b"abc"
```

## Checksums

```python
assert binascii.crc32(b"123456789") == 0xCBF43926

# Incremental CRC calculation
crc = binascii.crc32(b"123")
crc = binascii.crc32(b"456789", crc)

assert crc == 0xCBF43926
```

## Common Mistakes

- `hexlify()` returns bytes, whereas `bytes.hex()` returns a string.
- `unhexlify()` requires an even number of hexadecimal digits and rejects whitespace.
- `bytes.fromhex()` accepts ASCII whitespace between byte pairs.
- `b2a_base64()` appends a newline by default; use `newline=False` for an individual encoded field.
- `strict_mode=True` is available in Python 3.11 and later.
- CRC checksums detect accidental corruption but are not cryptographic hashes or message authentication codes.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [base64](base64.md)
- [zlib](../compression-and-archives/zlib.md)
- [hashlib](../hashing/hashlib.md)

## References

- [binascii — Python Documentation](https://docs.python.org/3.12/library/binascii.html)