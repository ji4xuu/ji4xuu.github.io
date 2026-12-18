# Signatures

Crypto.Signature provides digital signature generation and verification using asymmetric keys.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `pss.new(rsa_key)` | RSA-PSS signature interface. |
| `pkcs1_15.new(rsa_key)` | RSA PKCS#1 v1.5 signature interface. |
| `DSS.new(ecc_key, mode, encoding)` | ECDSA signature interface. |
| `eddsa.new(ecc_key, "rfc8032")` | EdDSA signature interface. |
| `signer.sign(hash_object)` | Generate RSA or ECDSA signature. |
| `verifier.verify(hash_object, signature)` | Verify RSA or ECDSA signature. |
| `signer.sign(message)` | Sign message bytes using pure EdDSA. |
| `verifier.verify(message, signature)` | Verify a pure EdDSA signature. |

## Signature Schemes

| Scheme | Key Type | Signing Input |
| --- | --- | --- |
| RSA-PSS | RSA | Hash object |
| PKCS#1 v1.5 | RSA | Hash object |
| ECDSA | ECC | Hash object |
| Pure EdDSA | Edwards curve | Message bytes |

## RSA-PSS

```python
from Crypto.PublicKey import RSA
from Crypto.Hash import SHA256
from Crypto.Signature import pss

private = RSA.generate(2048)
public = private.public_key()
message = b"sample record"

h = SHA256.new(message)
signature = pss.new(private).sign(h)

try:
    pss.new(public).verify(SHA256.new(message), signature)
    print("Valid")
except ValueError:
    print("Invalid")
```

## ECDSA

```python
from Crypto.PublicKey import ECC
from Crypto.Hash import SHA256
from Crypto.Signature import DSS

private = ECC.generate(curve="P-256")
public = private.public_key()
message = b"sample record"

signer = DSS.new(private, "deterministic-rfc6979", encoding="der")
signature = signer.sign(SHA256.new(message))

verifier = DSS.new(public, "deterministic-rfc6979", encoding="der")
verifier.verify(SHA256.new(message), signature)
```

## Ed25519

```python
from Crypto.PublicKey import ECC
from Crypto.Signature import eddsa

private = ECC.generate(curve="Ed25519")
public = private.public_key()
message = b"sample record"

signature = eddsa.new(private, "rfc8032").sign(message)

eddsa.new(public, "rfc8032").verify(message, signature)
```

## Common Mistakes

- Sign with the private key and verify with a trusted public key.
- RSA and ECDSA interfaces consume hash objects.
- Pure EdDSA consumes the original message bytes.
- ECDSA binary and DER signature encodings are different.
- Do not determine verification success from the truthiness of its return value.
- Invalid signatures raise ValueError.
- Both sides must use compatible signature parameters.
- Digital signatures provide authenticity, not confidentiality.

## Related Topics

- [Asymmetric Cryptography](asymmetric-cryptography.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Randomness](randomness.md)

## Official References

- [RSA-PSS](https://www.pycryptodome.org/src/signature/pkcs1_pss)
- [RSA PKCS#1 v1.5](https://www.pycryptodome.org/src/signature/pkcs1_v1_5)
- [ECDSA](https://www.pycryptodome.org/src/signature/dsa)
- [EdDSA](https://www.pycryptodome.org/src/signature/eddsa)
