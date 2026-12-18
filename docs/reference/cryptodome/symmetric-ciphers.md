# Symmetric Ciphers

Symmetric cipher objects hold a secret key and mode-specific state for one message. Authenticated encryption modes such as AES-GCM and ChaCha20-Poly1305 provide confidentiality and integrity together. Retain the nonce, ciphertext, tag, and any associated data needed for decryption.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `AES.new(key, AES.MODE_GCM, nonce=nonce)` | Create an authenticated AES cipher with a 16-, 24-, or 32-byte key. A 12-byte nonce is a standard GCM choice. |
| `AES.new(key, AES.MODE_EAX, nonce=nonce)` | Create an authenticated EAX cipher with a unique nonce. |
| `ChaCha20_Poly1305.new(key=key, nonce=nonce)` | Create an authenticated cipher with a 32-byte key. A 12-byte nonce selects IETF ChaCha20-Poly1305. |
| `cipher.update(aad)` | Supply associated data to authenticate before processing the message. |
| `cipher.encrypt_and_digest(data)` | Return `(ciphertext, tag)` for authenticated encryption. |
| `cipher.decrypt_and_verify(data, tag)` | Return plaintext after successful authentication. Reject invalid tags with `ValueError`. |
| `AES.new(key, AES.MODE_CBC, iv=iv)` | Create a classic block cipher with a 16-byte unpredictable IV and block-aligned input. |
| `AES.new(key, AES.MODE_CTR, nonce=nonce, initial_value=0)` | Create counter-mode encryption with a distinct nonce/counter sequence for the key. |
| `cipher.encrypt(data), cipher.decrypt(data)` | Process data in the selected direction. Classic modes need separate authentication. |
| `AES.block_size, cipher.nonce, cipher.iv` | Inspect the AES block size or retrieve the mode-specific nonce or IV. |

## Examples

### AES-GCM

```python
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes

key = get_random_bytes(16)
nonce = get_random_bytes(12)
aad = b"notes:v1"
message = b"sample document"

sender = AES.new(key, AES.MODE_GCM, nonce=nonce)
sender.update(aad)
ciphertext, tag = sender.encrypt_and_digest(message)
assert len(ciphertext) == len(message) and len(tag) == 16

receiver = AES.new(key, AES.MODE_GCM, nonce=nonce)
receiver.update(aad)
assert receiver.decrypt_and_verify(ciphertext, tag) == message
```

### ChaCha20-Poly1305

```python
from Crypto.Cipher import ChaCha20_Poly1305
from Crypto.Random import get_random_bytes

key = get_random_bytes(32)
sender = ChaCha20_Poly1305.new(key=key, nonce=get_random_bytes(12))
ciphertext, tag = sender.encrypt_and_digest(b"sample")
receiver = ChaCha20_Poly1305.new(key=key, nonce=sender.nonce)
assert receiver.decrypt_and_verify(ciphertext, tag) == b"sample"
```

### CBC data format interoperability

This local round trip demonstrates the CBC interface for formats that specify separate authentication.

```python
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
from Crypto.Util.Padding import pad, unpad

key = get_random_bytes(16)
sender = AES.new(key, AES.MODE_CBC)
ciphertext = sender.encrypt(pad(b"sample", AES.block_size))
receiver = AES.new(key, AES.MODE_CBC, iv=sender.iv)
assert unpad(receiver.decrypt(ciphertext), AES.block_size) == b"sample"
```

## Common Mistakes

- Generate keys using secure randomness or a suitable key derivation function. Choose the correct key length for the algorithm.
- Use unique nonces per key for GCM, EAX, CTR and ChaCha20-Poly1305. Preserve the nonce for decryption, and use the required random IV for CBC.
- For AEAD, authenticate the same associated data on both sides. Reject failed verification before using or processing plaintext.
- CBC and CTR alone provide confidentiality. Prefer authenticated encryption for new message formats. CBC requires padding for partial blocks and AES always has a 16-byte block size.
- A cipher object is stateful. Create a fresh object for every independent message or the corresponding decryption.

## Related Topics

- [Byte Utilities](byte-utilities.md)
- [Randomness](randomness.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Key Derivation](key-derivation.md)

## Official References

- [AES](https://www.pycryptodome.org/src/cipher/aes)
- [Authenticated modes](https://www.pycryptodome.org/src/cipher/modern)
- [ChaCha20-Poly1305](https://www.pycryptodome.org/src/cipher/chacha20_poly1305)
- [AES in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Cipher/AES.py)
