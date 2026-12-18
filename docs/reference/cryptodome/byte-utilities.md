# Byte Utilities

`Crypto.Util.strxor` performs bytewise XOR on equal-length buffers. `Crypto.Util.Padding` adds and removes block padding according to an explicit convention. Use Python's built-in bytes methods for ordinary encoding and decoding.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `strxor(term1, term2, output=None)` | XOR two equal-length bytes-like inputs. Return bytes when output is omitted. |
| `strxor_c(term, c, output=None)` | XOR each input byte with c in the range 0–255. |
| `output=bytearray(n)` | Write into a writable buffer of matching length. The XOR function returns `None`. |
| `pad(data, block_size, style='pkcs7')` | Pad bytes to a multiple of the positive block size. |
| `unpad(padded_data, block_size, style='pkcs7')` | Remove valid padding. Invalid padding raises `ValueError`. |
| `style='pkcs7', 'x923', 'iso7816'` | Select an explicit supported padding format. |
| `data.hex(), bytes.fromhex(text)` | Convert binary values to hexadecimal text and back using Python's native API. |

## Examples

### Bytewise XOR

```python
from Crypto.Util.strxor import strxor, strxor_c

left = bytes.fromhex("0f0f")
right = bytes.fromhex("f0f0")
assert strxor(left, right).hex() == "ffff"
assert strxor_c(bytes.fromhex("00ff"), 0x55).hex() == "55aa"

out = bytearray(2)
assert strxor(left, right, output=out) is None
assert out.hex() == "ffff"
```

### Pad and unpad

```python
from Crypto.Util.Padding import pad, unpad

data = b"abc"
padded = pad(data, 8)  # synthetic block-size example
assert padded == data + bytes([5]) * 5
assert unpad(padded, 8) == data
assert pad(data, 8, style="x923") == data + bytes([0, 0, 0, 0, 5])
assert pad(data, 8, style="iso7816") == data + bytes([128, 0, 0, 0, 0])
assert len(pad(b"abcdefgh", 8)) == 16  # full additional block
```

## Common Mistakes

- `strxor` requires equal-length input buffers. Ordinary byte slicing and concatenation remain Python operations.
- Block size is measured in bytes. AES has a 16-byte block size regardless of key size.
- Padding and unpadding must use the same block size and style. Block-aligned input still receives a full padding block.
- Authenticated stream-style modes such as AES-GCM accept arbitrary plaintext lengths without block padding. Padding alone provides no authentication.

## Related Topics

- [Number Utilities](number-utilities.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Strings and Bytes](../python/core/strings-and-bytes.md)
- [binascii](../python/standard-library/encoding-and-binary-data/binascii.md)

## Official References

- [Crypto.Util.Padding and strxor](https://www.pycryptodome.org/src/util/util)
- [Padding in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Util/Padding.py)
- [strxor in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Util/strxor.py)
