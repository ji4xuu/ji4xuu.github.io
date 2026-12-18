# base64

Base64 represents binary data using ASCII characters. Standard padded Base64 produces four encoded bytes for every three input bytes, with padding when necessary.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `b64encode(data, altchars=None)` | Encode bytes using the standard alphabet or replacements for `+` and `/`. |
| `b64decode(data, altchars=None, validate=False)` | Decode bytes or ASCII text, optionally rejecting invalid characters. |
| `urlsafe_b64encode(data)` | Encode using `-` and `_` instead of `+` and `/`. |
| `urlsafe_b64decode(data)` | Decode URL-safe Base64. |
| `b32encode(data), b32decode(data, casefold=False)` | Encode or decode Base32. |
| `b16encode(data), b16decode(data, casefold=False)` | Encode or decode Base16 (hexadecimal). |

## Examples

```python
import base64

data = b"hello"

encoded = base64.b64encode(data)
assert encoded == b"aGVsbG8="
assert base64.b64decode(encoded) == data

# Convert decoded ASCII bytes into a string.
text = encoded.decode("ascii")
assert text == "aGVsbG8="

# Standard vs URL-safe alphabet
data = bytes([251, 255])

assert base64.b64encode(data) == b"+/8="
assert base64.urlsafe_b64encode(data) == b"-_8="

assert base64.b64decode("+/8=", validate=True) == data
assert base64.urlsafe_b64decode("-_8=") == data

# Other encodings
assert base64.b32decode(base64.b32encode(data)) == data
assert base64.b16decode(base64.b16encode(data)) == data
```

## Padding

```python
raw = b"notes"

# Some formats explicitly omit padding.
encoded = base64.urlsafe_b64encode(raw).rstrip(b"=")

# Restore padding before decoding.
padded = encoded + b"=" * (-len(encoded) % 4)

assert base64.b64decode(
    padded, altchars=b"-_", validate=True
) == raw
```

## Common Mistakes

- Encoding functions return bytes, not strings.
- Standard and URL-safe Base64 may both contain `=` padding.
- URL-safe decoding does not automatically restore missing padding.
- The default `b64decode()` can discard characters outside the alphabet. Use `validate=True` when validating structured input.
- Invalid input or incorrect padding may raise `binascii.Error`.
- Base64 is an encoding, not encryption, and provides neither confidentiality nor integrity.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [binascii](binascii.md)
- [json](../text-parsing-and-serialization/json.md)

## References

- [base64 — Python Documentation](https://docs.python.org/3.12/library/base64.html)