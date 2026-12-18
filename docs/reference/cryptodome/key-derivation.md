# Key Derivation

Key derivation functions generate cryptographic key material from passwords or existing secrets.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `PBKDF2(password, salt, dkLen, count, hmac_hash_module=SHA256)` | Password-based key derivation using repeated HMAC. |
| `scrypt(password, salt, key_len, N, r, p)` | Memory-hard password-based key derivation. |
| `HKDF(master, key_len, salt, hashmod, context=...)` | Key derivation from existing high-entropy secrets. |
| `get_random_bytes(n)` | Generate random salts or secret material. |
| `num_keys=n` | Derive multiple keys with HKDF or scrypt. |

## KDF Selection

| KDF | Input | Main Purpose |
| --- | --- | --- |
| PBKDF2 | Password | Password-based key derivation |
| scrypt | Password | Memory-hard password-based key derivation |
| HKDF | High-entropy secret | Key expansion and separation |

## PBKDF2

```python
from Crypto.Protocol.KDF import PBKDF2
from Crypto.Hash import SHA256
from Crypto.Random import get_random_bytes

password = b"example passphrase"
salt = get_random_bytes(16)

key = PBKDF2(
    password,
    salt,
    dkLen=32,
    count=1_000_000,
    hmac_hash_module=SHA256
)

assert len(key) == 32
```

## scrypt

```python
from Crypto.Protocol.KDF import scrypt
from Crypto.Random import get_random_bytes

password = b"example passphrase"
salt = get_random_bytes(16)

# Demonstration parameters
key = scrypt(
    password,
    salt,
    key_len=32,
    N=2**14,
    r=8,
    p=1
)

assert len(key) == 32
```

## HKDF

```python
from Crypto.Protocol.KDF import HKDF
from Crypto.Hash import SHA256
from Crypto.Random import get_random_bytes

master = get_random_bytes(32)
salt = get_random_bytes(16)

key_a = HKDF(master, 32, salt, SHA256, context=b"purpose-a")
key_b = HKDF(master, 32, salt, SHA256, context=b"purpose-b")

assert len(key_a) == 32
assert key_a != key_b
```

## Common Mistakes

- Encode textual passwords explicitly.
- A salt does not need to be secret.
- Generate fresh salts for independent password-derived keys.
- Preserve the salt, algorithm, and cost parameters.
- PBKDF2 iteration counts and scrypt cost parameters must follow the intended security policy.
- scrypt requires N to be a power of two.
- HKDF is not a password hashing function.
- Reusing the same input and parameters produces the same derived key.
- Use distinct HKDF contexts for different key purposes.

## Related Topics

- [Randomness](randomness.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Symmetric Ciphers](symmetric-ciphers.md)

## Official References

- [Key Derivation Functions](https://www.pycryptodome.org/src/protocol/kdf)
