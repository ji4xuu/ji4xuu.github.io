# base64

Base64 maps binary data to ASCII bytes for transport through text-oriented formats. It expands the data and preserves it reversibly.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `b64encode(data,altchars=None)` | Return encoded bytes using the standard alphabet or an alternative two-byte suffix alphabet. |
| `b64decode(data,altchars=None,validate=False)` | Decode bytes or ASCII text. `validate=True` rejects characters outside the alphabet. |
| `urlsafe_b64encode(data), urlsafe_b64decode(data)` | Use `-` and `_` instead of `+` and `/`. |
| `b32encode(data), b32decode(data,casefold=False)` | Encode or decode Base32. |
| `b16encode(data), b16decode(data,casefold=False)` | Encode uppercase hexadecimal or decode hexadecimal with optional case folding. |

## Examples

```python
import base64

data = bytes([251, 255])
assert base64.b64encode(data) == b"+/8="
assert base64.urlsafe_b64encode(data) == b"-_8="
assert base64.b64decode("+/8=", validate=True) == data
assert base64.b64decode("-_8=", altchars=b"-_", validate=True) == data
assert base64.b32decode(base64.b32encode(data)) == data
assert base64.b16decode(base64.b16encode(data)) == data
```

```python
import base64

raw = b"notes"
encoded = base64.urlsafe_b64encode(raw).rstrip(b"=")
padded = encoded + b"=" * (-len(encoded) % 4)
assert base64.b64decode(padded, altchars=b"-_", validate=True) == raw
```

## Common Mistakes

- Encoders return bytes, so call `.decode('ascii')` when a JSON string or other text field is needed.
- Standard and URL-safe alphabets differ and may both include `=` padding. Restore padding only when an enclosing format explicitly omits it.
- The default standard decoder can discard nonalphabet characters. Use strict validation for structured input.
- Base64 is an encoding and provides no confidentiality or integrity.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [binascii](binascii.md)
- [json](../text-parsing-and-serialization/json.md)

## References

- [base64 — Python documentation](https://docs.python.org/3.12/library/base64.html)
