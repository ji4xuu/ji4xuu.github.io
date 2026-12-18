# Key Derivation

`Crypto.Protocol.KDF` derives key material from passwords or existing secret inputs. PBKDF2 and scrypt apply tunable password-processing costs. HKDF derives explicitly separated keys from high-entropy secret material.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `PBKDF2(password, salt, dkLen=..., count=..., hmac_hash_module=SHA256)` | Derive bytes using repeated HMAC. Select the digest and iteration count explicitly. |
| `scrypt(password, salt, key_len, N, r, p, num_keys=1)` | Derive key material using a configurable memory and computation cost. N must be a power of two. |
| `HKDF(master, key_len, salt, hashmod, num_keys=1, context=None)` | Derive key material using extraction and expansion with an optional context string. |
| `get_random_bytes(n)` | Generate a random salt or a high-entropy master secret. |
| `num_keys=1` | Request a single derived bytes value with HKDF or scrypt. Larger counts return a list of key values. |

## Examples

### Password-based derivation

```python
from Crypto.Hash import SHA256
from Crypto.Protocol.KDF import PBKDF2, scrypt
from Crypto.Random import get_random_bytes

password = "example passphrase".encode("utf-8")
salt = get_random_bytes(16)

key1 = PBKDF2(password, salt, dkLen=32, count=1_000_000, hmac_hash_module=SHA256)
assert len(key1) == 32
assert key1 == PBKDF2(password, salt, dkLen=32, count=1_000_000, hmac_hash_module=SHA256)

# Example cost parameters for a local demonstration.
key2 = scrypt(password, salt, key_len=32, N=2**14, r=8, p=1)
assert len(key2) == 32
assert key2 == scrypt(password, salt, key_len=32, N=2**14, r=8, p=1)
```

### Derive keys for different purposes

```python
from Crypto.Hash import SHA256
from Crypto.Protocol.KDF import HKDF
from Crypto.Random import get_random_bytes

master = get_random_bytes(32)
salt = get_random_bytes(16)
first = HKDF(master, 32, salt, SHA256, context=b"notes:purpose-a")
second = HKDF(master, 32, salt, SHA256, context=b"notes:purpose-b")
assert len(first) == len(second) == 32
assert first != second
assert first == HKDF(master, 32, salt, SHA256, context=b"notes:purpose-a")
```

## Common Mistakes

- Encode textual passwords explicitly, for example using UTF-8. String arguments to older PyCryptodome KDF interfaces may be interpreted with Latin-1 encoding.
- Generate a fresh salt for distinct password-derived keys and retain it with the algorithm and cost parameters. A salt need not be secret.
- Select password KDF cost parameters according to current policy and benchmarking for the intended platform. The example parameters demonstrate the API.
- HKDF assumes suitable secret input material. Use a password KDF for human-memorable passwords and choose distinct context strings for distinct key purposes.

## Related Topics

- [Randomness](randomness.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Python secrets](../python/standard-library/randomness/secrets.md)

## Official References

- [Key derivation functions](https://www.pycryptodome.org/src/protocol/kdf)
- [KDF in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Protocol/KDF.py)
