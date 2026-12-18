# secrets

`secrets` draws cryptographically strong random values from OS-backed entropy for tokens, unpredictable selections and integer sampling.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `secrets.token_bytes(nbytes=None)` | Return random bytes of requested length. |
| `secrets.token_hex(nbytes=None)` | Return hexadecimal text of length twice the byte count. |
| `secrets.token_urlsafe(nbytes=None)` | Return URL-safe Base64 text derived from random bytes. |
| `secrets.randbelow(exclusive_upper_bound)` | Return an integer uniformly sampled from zero up to the exclusive bound. |
| `secrets.randbits(k)` | Return a nonnegative random integer with at most `k` bits. |
| `secrets.choice(sequence)` | Select an element from a nonempty sequence. |
| `secrets.compare_digest(a,b)` | Compare compatible text or bytes values using an implementation intended to reduce content-dependent timing. |

## Examples

```python
import secrets

token = secrets.token_bytes(16)
assert len(token) == 16
assert len(secrets.token_hex(16)) == 32
assert 0 <= secrets.randbelow(10) < 10
assert 0 <= secrets.randbits(8) < 256
assert secrets.choice("abc") in "abc"
assert secrets.compare_digest(token, bytes(token))
```

## Common Mistakes

- Specify `nbytes` explicitly when the required size matters. Default lengths can change.
- `randbelow` requires a positive upper bound. `randbits(k)` may return a value with fewer than k significant bits.
- The output is intentionally non-reproducible. A seeded `random.Random` instance is better for repeatable tests.
- Token strength depends on unpredictability and length. A constant-time comparison cannot compensate for an undersized token.

## Related Topics

- [random](random.md)
- [os](../filesystem/os.md)
- [hmac](../hashing/hmac.md)

## References

- [secrets — Python documentation](https://docs.python.org/3.12/library/secrets.html)
