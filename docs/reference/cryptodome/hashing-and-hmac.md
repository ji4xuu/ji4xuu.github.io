# Hashing and HMAC

Crypto.Hash provides cryptographic hash functions and keyed message authentication codes.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `SHA256.new(data)` | Create a SHA-256 hash object. |
| `SHA512.new(data)` | Create a SHA-512 hash object. |
| `SHA3_256.new(data)` | Create a SHA3-256 hash object. |
| `h.update(data)` | Append bytes to the hash input. |
| `h.digest()` | Raw digest bytes. |
| `h.hexdigest()` | Hexadecimal digest string. |
| `h.copy()` | Copy the current hash state. |
| `h.digest_size, h.block_size` | Digest and block sizes in bytes. |
| `HMAC.new(key, msg, digestmod=SHA256)` | Create an HMAC object. |
| `mac.verify(tag)` | Verify a binary authentication tag. |
| `mac.hexverify(tag)` | Verify a hexadecimal authentication tag. |

## Hashing

```python
from Crypto.Hash import SHA256, SHA512, SHA3_256

data = b"hello"

h = SHA256.new(data)

digest = h.digest()               # bytes
hex_digest = h.hexdigest()        # str

h.digest_size                     # 32
h.block_size                      # 64

SHA512.new(data).digest()
SHA3_256.new(data).digest()
```

## Incremental Hashing

```python
from Crypto.Hash import SHA256

h = SHA256.new()

h.update(b"ab")
h.update(b"c")

assert h.digest() == SHA256.new(b"abc").digest()

snapshot = h.copy()
snapshot.update(b"d")

assert snapshot.digest() == SHA256.new(b"abcd").digest()
```

## HMAC Authentication

```python
from Crypto.Hash import HMAC, SHA256
from Crypto.Random import get_random_bytes

key = get_random_bytes(32)
message = b"record=7"

mac = HMAC.new(key, message, digestmod=SHA256)

tag = mac.digest()
hex_tag = mac.hexdigest()

receiver = HMAC.new(key, message, digestmod=SHA256)

try:
    receiver.verify(tag)
    print("Valid")
except ValueError:
    print("Invalid")
```

## Digest Sizes

| Algorithm | Digest Size |
| --- | ---: |
| SHA-224 | 28 bytes |
| SHA-256 | 32 bytes |
| SHA-384 | 48 bytes |
| SHA-512 | 64 bytes |
| SHA3-256 | 32 bytes |
| SHA3-512 | 64 bytes |

## Common Mistakes

- Hash functions process bytes, not Python strings.
- `digest()` returns bytes; `hexdigest()` returns a string.
- Hexadecimal output contains twice as many characters as raw digest bytes.
- Repeated `update()` calls hash the concatenated input.
- Always specify the digest algorithm when constructing HMAC.
- A plain hash does not provide keyed authentication.
- HMAC verification returns None on success and raises ValueError on failure.
- Use a password KDF rather than a fast general-purpose hash for password storage.

## Related Topics

- [Randomness](randomness.md)
- [Key Derivation](key-derivation.md)
- [Signatures](signatures.md)
- [Python hashlib](../python/standard-library/hashing/hashlib.md)
- [Python hmac](../python/standard-library/hashing/hmac.md)

## Official References

- [SHA-256](https://www.pycryptodome.org/src/hash/sha256)
- [HMAC](https://www.pycryptodome.org/src/hash/hmac)
