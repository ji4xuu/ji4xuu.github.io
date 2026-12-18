# Byte Utilities

PyCryptodome provides bytewise XOR and block padding utilities.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `strxor(a, b)` | XOR two equal-length byte strings. |
| `strxor_c(data, c)` | XOR each byte with a constant integer c. |
| `strxor(a, b, output=buf)` | Write the XOR result into a writable buffer. |
| `pad(data, block_size)` | Apply PKCS#7 padding. |
| `unpad(data, block_size)` | Remove PKCS#7 padding. |
| `style="pkcs7"` | PKCS#7 padding. |
| `style="x923"` | ANSI X9.23 padding. |
| `style="iso7816"` | ISO/IEC 7816-4 padding. |

## Bytewise XOR

```python
from Crypto.Util.strxor import strxor, strxor_c

a = bytes.fromhex("0f0f")
b = bytes.fromhex("f0f0")

strxor(a, b)                      # b'\xff\xff'
strxor(a, b).hex()                # 'ffff'

strxor_c(b"\x00\xff", 0x55)       # b'\x55\xaa'

buf = bytearray(2)
strxor(a, b, output=buf)
```

## Padding and Unpadding

```python
from Crypto.Util.Padding import pad, unpad

data = b"abc"

padded = pad(data, 8)

print(padded.hex())               # 6162630505050505
unpad(padded, 8)                  # b'abc'

# AES block size
padded = pad(data, 16)
assert len(padded) == 16
```

## Padding Styles

```python
data = b"abc"

pad(data, 8, style="pkcs7").hex()   # 6162630505050505
pad(data, 8, style="x923").hex()    # 6162630000000005
pad(data, 8, style="iso7816").hex() # 6162638000000000

len(pad(b"abcdefgh", 8))           # 16
```

## Common Mistakes

- `strxor()` requires equal-length inputs.
- `strxor_c()` requires an integer between 0 and 255.
- When `output` is provided, `strxor()` returns None.
- Block size is measured in bytes, not bits.
- AES block size is always 16 bytes, regardless of key length.
- Block-aligned plaintext receives a full additional padding block.
- Padding and unpadding must use the same style and block size.
- Invalid padding raises ValueError.
- Padding does not provide authentication.
- AES-GCM does not require block padding.

## Related Topics

- [Number Utilities](number-utilities.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Strings and Bytes](../python/core/strings-and-bytes.md)

## Official References

- [Crypto.Util Reference](https://www.pycryptodome.org/src/util/util)
