# hashlib

`hashlib` exposes general-purpose cryptographic digest algorithms. Hash objects accept byte sequences incrementally and provide raw digests or hexadecimal text.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `hashlib.sha256(data=b''), sha512(data=b''), blake2b(data=b'')` | Create a hash object and optionally feed initial bytes. |
| `hashlib.new(name,data=b'')` | Construct an available algorithm dynamically. |
| `h.update(data)` | Feed more bytes and return `None`. |
| `h.digest(), h.hexdigest()` | Return raw digest bytes or hexadecimal representation. |
| `h.copy()` | Clone current hash state. |
| `h.digest_size, h.block_size, h.name` | Report digest size, internal block size, and algorithm name. |
| `hashlib.algorithms_guaranteed, algorithms_available` | Inspect portable and environment-specific supported algorithm names. |
| `hashlib.shake_128(data).digest(length)` | Produce a caller-specified byte length from an extendable-output function. |

## Examples

```python
import hashlib

message = b"technical notes"
whole = hashlib.sha256(message)
incremental = hashlib.sha256()
incremental.update(b"technical ")
incremental.update(b"notes")
assert whole.digest() == incremental.digest()
assert len(whole.digest()) == 32
assert len(whole.hexdigest()) == 64
assert bytes.fromhex(whole.hexdigest()) == whole.digest()
assert len(hashlib.shake_128(message).digest(20)) == 20
```

## Common Mistakes

- Hash APIs require bytes-like input. Define the encoding and record layout before hashing text or multiple fields.
- `digest()` returns bytes and `hexdigest()` returns text. The latter is twice the digest length in characters.
- A digest alone does not authenticate a message. Use a keyed construction such as HMAC when authenticity is required.
- MD5 and SHA-1 are unsuitable for collision-resistant security use. Password storage requires a dedicated password-hashing scheme.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [hmac](hmac.md)
- [Input and Output](../../core/input-and-output.md)

## References

- [hashlib — Python documentation](https://docs.python.org/3.12/library/hashlib.html)
