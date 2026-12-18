# Signatures

`Crypto.Signature` provides signing and verification objects for standard signature schemes. Sign with a private key and verify using the corresponding public key, the expected message, and the matching signature format.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `pss.new(rsa_key)` | Create an RSA-PSS signer or verifier. |
| `pkcs1_15.new(rsa_key)` | Create a PKCS#1 v1.5 RSA signature interface when required by an existing protocol. |
| `DSS.new(ecc_key, mode='deterministic-rfc6979', encoding='der')` | Create an ECDSA signature interface with deterministic signing and DER encoding. |
| `eddsa.new(ecc_key, 'rfc8032')` | Create an EdDSA signer or verifier for a supported Edwards-curve key. |
| `signer.sign(hash_object)` | Generate a signature from a digest object for RSA-PSS, PKCS#1 v1.5 or ECDSA. |
| `verifier.verify(hash_object, signature)` | Verify the digest-based signature. Successful RSA-PSS and PKCS#1 v1.5 verification returns `None`. DSS returns `False` on success in 3.23.0. |
| `signer.sign(message), verifier.verify(message, signature)` | For pure EdDSA, use the original message bytes. Invalid signatures raise `ValueError`. |

## Examples

### RSA-PSS signatures

```python
from Crypto.Hash import SHA256
from Crypto.PublicKey import RSA
from Crypto.Signature import pss

private = RSA.generate(2048)
message = b"reference record"
signature = pss.new(private).sign(SHA256.new(message))
assert len(signature) == 256
assert pss.new(private.public_key()).verify(SHA256.new(message), signature) is None
```

### ECDSA signatures

```python
from Crypto.Hash import SHA256
from Crypto.PublicKey import ECC
from Crypto.Signature import DSS

private = ECC.generate(curve="P-256")
message = b"reference record"
signer = DSS.new(private, "deterministic-rfc6979", encoding="der")
signature = signer.sign(SHA256.new(message))
verifier = DSS.new(private.public_key(), "deterministic-rfc6979", encoding="der")
assert verifier.verify(SHA256.new(message), signature) is False  # valid in 3.23.0
```

### Ed25519 signatures

```python
from Crypto.PublicKey import ECC
from Crypto.Signature import eddsa

private = ECC.generate(curve="Ed25519")
message = b"reference record"
signature = eddsa.new(private, "rfc8032").sign(message)
assert len(signature) == 64
assert eddsa.new(private.public_key(), "rfc8032").verify(message, signature) is None
```

## Common Mistakes

- Verification needs the exact message and matching public key. Trust in the public key must come from the intended identity or protocol.
- Keep hash selection and signature scheme parameters consistent between signing and verification. EdDSA's pure mode consumes message bytes directly.
- ECDSA's binary and DER encodings are different representations. Specify the encoding expected by the receiving application.
- Verification signals failure with an exception. DSS in 3.23.0 returns `False` on successful verification, so testing the return value's truthiness is incorrect.

## Related Topics

- [Asymmetric Cryptography](asymmetric-cryptography.md)
- [Hashing and HMAC](hashing-and-hmac.md)
- [Randomness](randomness.md)
- [SageMath Elliptic Curves](../sage/elliptic-curves/curve-arithmetic.md)

## Official References

- [RSA-PSS](https://www.pycryptodome.org/src/signature/pkcs1_pss)
- [ECDSA (DSS)](https://www.pycryptodome.org/src/signature/dsa)
- [DSS verification in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Signature/DSS.py)
- [EdDSA](https://www.pycryptodome.org/src/signature/eddsa)
- [PKCS#1 v1.5 signatures](https://www.pycryptodome.org/src/signature/pkcs1_v1_5)
