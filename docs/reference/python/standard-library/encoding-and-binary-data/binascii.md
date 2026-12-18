# binascii

`binascii` provides low-level conversions between binary bytes and ASCII encodings, as well as checksum functions. Higher-level Base64 helpers build on related operations.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `hexlify(data,sep=None,bytes_per_sep=1), b2a_hex(...)` | Return hexadecimal bytes with optional grouping. |
| `unhexlify(text), a2b_hex(text)` | Return binary bytes from an even number of hexadecimal digits. |
| `b2a_base64(data,newline=True), a2b_base64(text)` | Encode one Base64 block or decode encoded input. |
| `crc32(data,value=0)` | Return an unsigned 32-bit CRC checksum, with an optional previous CRC. |
| `crc_hqx(data,value)` | Compute CRC-CCITT from a supplied initial value. |

## Examples

```python
import binascii

data = bytes.fromhex("0012ff")
assert binascii.hexlify(data) == b"0012ff"
assert binascii.hexlify(data, b":") == b"00:12:ff"
assert binascii.unhexlify(b"0012ff") == data
assert binascii.b2a_base64(b"abc", newline=False) == b"YWJj"
assert binascii.a2b_base64(b"YWJj") == b"abc"
assert binascii.crc32(b"123456789") == 0xCBF43926
assert binascii.crc32(b"456789", binascii.crc32(b"123")) == 0xCBF43926
```

## Common Mistakes

- `hexlify` produces bytes. `bytes.hex()` produces a string. `unhexlify` rejects whitespace and odd digit counts, while `bytes.fromhex` accepts inter-byte whitespace.
- The default `b2a_base64` appends a newline. Set `newline=False` for a single field.
- CRC values detect accidental corruption and do not authenticate messages.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [base64](base64.md)
- [zlib](../compression-and-archives/zlib.md)
- [hashlib](../hashing/hashlib.md)

## References

- [binascii — Python documentation](https://docs.python.org/3.12/library/binascii.html)
