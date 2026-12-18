# hmac

HMAC computes a keyed message authentication code using a supported fixed-size digest algorithm. Both parties must share the secret key and agree on the exact message bytes.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `hmac.new(key,msg=None,digestmod=...)` | Construct an HMAC object using the key and optional initial message. Select the digest explicitly. |
| `mac.update(data), mac.copy()` | Add message bytes or copy the current state. |
| `mac.digest(), mac.hexdigest()` | Return raw MAC bytes or hexadecimal text. |
| `hmac.digest(key,msg,digest)` | Compute a MAC for an in-memory message in one call. |
| `hmac.compare_digest(a,b)` | Compare values of compatible type while avoiding simple content-dependent early exit. |

## Examples

```python
import hmac

# A fixed test key is used only to make the example reproducible.
key = b"reference-test-key"
data = b"revision=1"
tag = hmac.digest(key, data, "sha256")
mac = hmac.new(key, digestmod="sha256")
mac.update(b"revision=")
mac.update(b"1")
assert hmac.compare_digest(mac.digest(), tag)
assert len(tag) == 32
assert mac.hexdigest() == tag.hex()
```

## Common Mistakes

- Use a suitable randomly generated secret key in real applications. A fixed public example key is not secret.
- The MAC authenticates bytes. Both sender and receiver need the same canonical data representation before comparison.
- Compare bytes with bytes or ASCII text with ASCII text. Do not use an ordinary equality check for sensitive MAC verification.
- HMAC provides authenticity and integrity, not encryption. It needs a fixed-output digest algorithm rather than SHAKE.

## Related Topics

- [hashlib](hashlib.md)
- [secrets](../randomness/secrets.md)
- [Strings and Bytes](../../core/strings-and-bytes.md)

## References

- [hmac — Python documentation](https://docs.python.org/3.12/library/hmac.html)
