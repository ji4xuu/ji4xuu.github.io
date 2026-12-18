# Symmetric Ciphers

PyCryptodome provides symmetric cipher objects for encryption and decryption using a shared secret key.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `AES.new(key, mode, ...)` | Construct an AES cipher. |
| `ChaCha20_Poly1305.new(key=key, nonce=nonce)` | Construct ChaCha20-Poly1305 AEAD. |
| `cipher.encrypt(data)` | Encrypt bytes. |
| `cipher.decrypt(data)` | Decrypt bytes. |
| `cipher.update(aad)` | Authenticate additional associated data. |
| `cipher.encrypt_and_digest(data)` | Return ciphertext and authentication tag. |
| `cipher.decrypt_and_verify(data, tag)` | Decrypt and verify authentication. |
| `cipher.iv` | Initialization vector for applicable modes. |
| `cipher.nonce` | Nonce for applicable modes. |
| `AES.block_size` | AES block size: 16 bytes. |

## AES Modes

| Mode | Additional Input | Padding | Authentication |
| --- | --- | --- | --- |
| `AES.MODE_ECB` | None | Block-aligned input | No |
| `AES.MODE_CBC` | IV | Block-aligned input | No |
| `AES.MODE_CFB` | IV | No | No |
| `AES.MODE_OFB` | IV | No | No |
| `AES.MODE_CTR` | Nonce / counter | No | No |
| `AES.MODE_GCM` | Nonce | No | Yes |
| `AES.MODE_EAX` | Nonce | No | Yes |

AES supports keys of 16, 24, or 32 bytes.
Its block size is always 16 bytes.

ECB processes blocks independently and does not use an IV
or nonce. Identical plaintext blocks produce identical
ciphertext blocks under the same key.

ECB is unsuitable for protecting general-purpose messages.
Prefer authenticated encryption for new applications.


AES supports keys of 16, 24, or 32 bytes.

## AES-GCM

```python
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes

key = get_random_bytes(16)
nonce = get_random_bytes(12)
message = b"sample document"
aad = b"metadata"

enc = AES.new(key, AES.MODE_GCM, nonce=nonce)
enc.update(aad)
ct, tag = enc.encrypt_and_digest(message)

dec = AES.new(key, AES.MODE_GCM, nonce=nonce)
dec.update(aad)
pt = dec.decrypt_and_verify(ct, tag)

assert pt == message
```

## ChaCha20-Poly1305

```python
from Crypto.Cipher import ChaCha20_Poly1305
from Crypto.Random import get_random_bytes

key = get_random_bytes(32)
nonce = get_random_bytes(12)

enc = ChaCha20_Poly1305.new(key=key, nonce=nonce)
ct, tag = enc.encrypt_and_digest(b"sample")

dec = ChaCha20_Poly1305.new(key=key, nonce=nonce)
pt = dec.decrypt_and_verify(ct, tag)
```

## CBC Interoperability

The CBC interface requires block-aligned input. This example demonstrates a local round trip only; CBC alone does not authenticate the message.

```python
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
from Crypto.Util.Padding import pad, unpad

key = get_random_bytes(16)
iv = get_random_bytes(16)

enc = AES.new(key, AES.MODE_CBC, iv=iv)
ct = enc.encrypt(pad(b"sample", AES.block_size))

dec = AES.new(key, AES.MODE_CBC, iv=iv)
pt = unpad(dec.decrypt(ct), AES.block_size)
```

## Common Mistakes

- AES key size and block size are different concepts.
- AES always has a 16-byte block size.
- Use unique nonces per key for applicable modes.
- Never reuse a CTR counter sequence with the same key.
- Preserve the IV or nonce required for decryption.
- AEAD requires matching associated data on both sides.
- Reject invalid authentication tags before using plaintext.
- Create fresh cipher objects for independent messages.
- Prefer authenticated encryption for new applications.

## Related Topics

- [Byte Utilities](byte-utilities.md)
- [Randomness](randomness.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Key Derivation](key-derivation.md)

## Official References

- [AES](https://www.pycryptodome.org/src/cipher/aes)
- [Modern Modes](https://www.pycryptodome.org/src/cipher/modern)
- [ChaCha20-Poly1305](https://www.pycryptodome.org/src/cipher/chacha20_poly1305)
