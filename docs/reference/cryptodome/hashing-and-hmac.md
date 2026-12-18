# Hashing and HMAC

`Crypto.Hash` provides stateful digest objects and keyed HMAC objects. Feed exact byte sequences, select the digest explicitly, and use the built-in verification methods for authentication tags.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `SHA256.new(data=None), SHA512.new(data=None)` | Create a digest object, optionally initialized with bytes. |
| `h.update(data), h.copy()` | Feed additional bytes or clone the existing hash state. |
| `h.digest(), h.hexdigest()` | Return raw digest bytes or hexadecimal text. |
| `h.digest_size, h.block_size` | Inspect digest length and internal block size in bytes. |
| `HMAC.new(key, msg=b'', digestmod=SHA256)` | Initialize a keyed HMAC using an explicit digest module. |
| `mac.update(data), mac.copy()` | Feed message bytes or clone the state. |
| `mac.digest(), mac.hexdigest()` | Return the binary authentication tag or its hex rendering. |
| `mac.verify(tag), mac.hexverify(text)` | Return `None` on successful verification. Invalid tags raise `ValueError`. |

## Examples

### Incremental hashing

```python
from Crypto.Hash import SHA256

h = SHA256.new()
h.update(b"ab")
snapshot = h.copy()
h.update(b"c")
assert snapshot.digest() == SHA256.new(b"ab").digest()
assert h.digest() == SHA256.new(b"abc").digest()
assert len(h.digest()) == h.digest_size == 32  # bytes
assert len(h.hexdigest()) == 64  # hex characters
```

### Generate and verify an HMAC

```python
from Crypto.Hash import HMAC, SHA256
from Crypto.Random import get_random_bytes

key = get_random_bytes(32)
message = b"record=7"
sender = HMAC.new(key, digestmod=SHA256)
sender.update(message)
tag = sender.digest()
assert len(tag) == 32

receiver = HMAC.new(key, msg=message, digestmod=SHA256)
assert receiver.verify(tag) is None
assert receiver.hexverify(sender.hexdigest()) is None
```

## Common Mistakes

- Hashes and MACs process bytes. Text encoding and record serialization must agree on both sides.
- Always specify `digestmod` for HMAC. The historical default in 3.23.0 is MD5.
- Digest output is not an authentication tag unless it is part of an authenticated construction. Use HMAC for keyed authentication and a password KDF for passwords.
- Verify a received HMAC with `.verify()` or `.hexverify()` and treat `ValueError` as verification failure. Authentication succeeds only with the correct key and message bytes.

## Related Topics

- [PyCryptodome Randomness](randomness.md)
- [Key Derivation](key-derivation.md)
- [Python hashlib](../python/standard-library/hashing/hashlib.md)
- [Python hmac](../python/standard-library/hashing/hmac.md)
- [Signatures](signatures.md)

## Official References

- [SHA-256](https://www.pycryptodome.org/src/hash/sha256)
- [HMAC](https://www.pycryptodome.org/src/hash/hmac)
- [HMAC in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Hash/HMAC.py)
