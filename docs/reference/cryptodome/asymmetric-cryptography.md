# Asymmetric Cryptography

`Crypto.PublicKey` creates and loads key objects, including RSA and ECC keys. RSA-OAEP provides a standard interface for short-message public-key encryption. Use public key serialization for distribution and password-protected private-key serialization for storage.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `RSA.generate(bits, e=65537)` | Generate an RSA key pair. The example uses a 2048-bit modulus. |
| `ECC.generate(curve='P-256')` | Generate a key pair on a named elliptic curve. |
| `key.public_key(), key.has_private()` | Obtain the public-only key or check whether a private component exists. |
| `rsa_key.n, rsa_key.e, rsa_key.size_in_bits()` | Inspect public RSA parameters and modulus width. |
| `ecc_key.curve, ecc_key.pointQ` | Inspect the ECC curve and public point. |
| `key.export_key(format='PEM')`, `key.export_key(format='DER')` | Export a key in the specified format. Use a passphrase and suitable protection for private-key storage. |
| `RSA.import_key(data, passphrase=None), ECC.import_key(data, passphrase=None)` | Parse a supported key representation. |
| `PKCS1_OAEP.new(key, hashAlgo=SHA256)` | Construct RSA-OAEP using the 3.23.0 interface and an explicit hash algorithm. |
| `cipher.encrypt(data), cipher.decrypt(data)` | Encrypt a short message with the public key or decrypt with the private key. |

## Examples

### Generate, export, and import keys

```python
from Crypto.PublicKey import RSA, ECC
from Crypto.Random import get_random_bytes

private = RSA.generate(2048)
public = private.public_key()
assert private.has_private() and not public.has_private()
assert public.size_in_bits() == 2048 and public.e == 65537
assert RSA.import_key(public.export_key(format="DER")).n == public.n

passphrase = get_random_bytes(32)  # synthetic test passphrase
encoded = private.export_key(
    format="PEM", passphrase=passphrase, pkcs=8,
    protection="PBKDF2WithHMAC-SHA512AndAES256-CBC",
    prot_params={"iteration_count": 210_000},
)
loaded = RSA.import_key(encoded, passphrase=passphrase)
assert loaded.has_private() and loaded.public_key().n == public.n

ecc_public = ECC.generate(curve="P-256").public_key()
round_trip = ECC.import_key(ecc_public.export_key(format="PEM"))
assert round_trip.pointQ == ecc_public.pointQ and not round_trip.has_private()
```

### RSA-OAEP encrypt and decrypt

```python
from Crypto.Cipher import PKCS1_OAEP
from Crypto.Hash import SHA256
from Crypto.PublicKey import RSA

private = RSA.generate(2048)
message = b"short example record"
sender = PKCS1_OAEP.new(private.public_key(), hashAlgo=SHA256)
ciphertext = sender.encrypt(message)
assert len(ciphertext) == private.size_in_bytes() == 256

receiver = PKCS1_OAEP.new(private, hashAlgo=SHA256)
assert receiver.decrypt(ciphertext) == message
```

## Common Mistakes

- Keep private keys secret and export only the public portion for distribution. A PEM or DER format describes representation and is not itself a guarantee of encryption.
- A short RSA-OAEP message must fit within `key.size_in_bytes() - 2 * hash_digest_size - 2`. Use an established authenticated hybrid encryption protocol for larger messages.
- Both OAEP endpoints must agree on the hash and label. Treat decryption failure as an error and use an authenticated protocol when sender identity matters.
- ECC keys are used by specific signature or key-agreement interfaces. Use RSA-OAEP through the cipher module, and keep mathematical curve operations in SageMath.

## Related Topics

- [Signatures](signatures.md)
- [Randomness](randomness.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Key Derivation](key-derivation.md)
- [SageMath Elliptic Curves](../sage/elliptic-curves/curve-arithmetic.md)

## Official References

- [RSA keys](https://www.pycryptodome.org/src/public_key/rsa)
- [RSA key API in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/PublicKey/RSA.py)
- [ECC keys](https://www.pycryptodome.org/src/public_key/ecc)
- [RSA-OAEP in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Cipher/PKCS1_OAEP.py)
- [RSA-OAEP concept](https://www.pycryptodome.org/src/cipher/oaep)
