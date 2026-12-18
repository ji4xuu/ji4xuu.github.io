# Asymmetric Cryptography

Crypto.PublicKey provides RSA and elliptic curve key objects for standard public-key cryptographic operations.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `RSA.generate(bits, e=65537)` | Generate an RSA key pair. |
| `ECC.generate(curve="P-256")` | Generate an ECC key pair. |
| `key.public_key()` | Return the public-only key. |
| `key.has_private()` | Test whether a private component exists. |
| `rsa.n, rsa.e` | Public RSA modulus and exponent. |
| `rsa.size_in_bits(), rsa.size_in_bytes()` | Modulus size. |
| `ecc.curve, ecc.pointQ` | ECC curve name and public point. |
| `key.export_key(format="PEM")` | Export a key in PEM format. |
| `key.export_key(format="DER")` | Export a key in DER format. |
| `RSA.import_key(data)` | Import an RSA key. |
| `ECC.import_key(data)` | Import an ECC key. |
| `PKCS1_OAEP.new(key, hashAlgo=SHA256)` | Create an RSA-OAEP cipher. |

## RSA Keys

```python
from Crypto.PublicKey import RSA

private = RSA.generate(2048)
public = private.public_key()

public.n                          # Public modulus
public.e                          # 65537
public.size_in_bits()             # 2048
public.size_in_bytes()            # 256

private.has_private()             # True
public.has_private()              # False
```

## ECC Keys

```python
from Crypto.PublicKey import ECC

private = ECC.generate(curve="P-256")
public = private.public_key()

public.curve
public.pointQ
public.has_private()              # False
```

## Key Serialization

```python
from Crypto.PublicKey import RSA
from Crypto.Random import get_random_bytes

private = RSA.generate(2048)
public = private.public_key()

# Public key export and import
pem = public.export_key(format="PEM")
der = public.export_key(format="DER")

loaded = RSA.import_key(pem)
assert loaded.n == public.n

# Protected private-key serialization
passphrase = get_random_bytes(32)  # Example passphrase

encrypted = private.export_key(
    format="DER",
    passphrase=passphrase,
    pkcs=8,
    protection="PBKDF2WithHMAC-SHA512AndAES256-CBC",
    prot_params={"iteration_count": 210000}
)

loaded = RSA.import_key(encrypted, passphrase=passphrase)
assert loaded.has_private()
```

## RSA-OAEP

```python
from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP
from Crypto.Hash import SHA256

private = RSA.generate(2048)
public = private.public_key()

enc = PKCS1_OAEP.new(public, hashAlgo=SHA256)
ct = enc.encrypt(b"sample")

dec = PKCS1_OAEP.new(private, hashAlgo=SHA256)
pt = dec.decrypt(ct)

assert pt == b"sample"
```

## Common Mistakes

- Distribute public keys, never private key material.
- PEM and DER are serialization formats, not encryption guarantees.
- Protect private keys using an appropriate storage mechanism.
- RSA-OAEP supports only limited message lengths.
- Both OAEP endpoints must use matching parameters.
- RSA-OAEP encryption does not authenticate the sender.
- Use appropriate signature or key-agreement interfaces for ECC keys.

## Related Topics

- [Signatures](signatures.md)
- [Randomness](randomness.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Key Derivation](key-derivation.md)
- [Sage Elliptic Curves](../sage/elliptic-curves/curve-arithmetic.md)

## Official References

- [RSA Keys](https://www.pycryptodome.org/src/public_key/rsa)
- [ECC Keys](https://www.pycryptodome.org/src/public_key/ecc)
- [RSA-OAEP](https://www.pycryptodome.org/src/cipher/oaep)
