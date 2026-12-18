# Randomness

`Crypto.Random` supplies OS-backed random bytes and secure random selections. Use the library's default randomness for cryptographic operations and request explicit output lengths.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `get_random_bytes(n)` | Return n random bytes. |
| `Random.new().read(n)` | Read n random bytes from a file-like RNG interface. |
| `random.getrandbits(k)` | Return a nonnegative integer with at most k bits. |
| `random.randrange(start, stop)`, `random.randrange(start, stop, step)` | Sample from a range with an exclusive upper endpoint. |
| `random.randint(a, b)` | Sample an integer with inclusive endpoints. |
| `random.choice(seq), random.sample(population, k)` | Select one element or k positions without replacement. |
| `random.shuffle(seq)` | Reorder a mutable sequence in place. |
| `number.getPrime(nbits, randfunc=None)` | Generate a probable prime of exactly nbits bits using the default random source when no callback is supplied. |

## Examples

### Random bytes

```python
from Crypto import Random
from Crypto.Random import get_random_bytes

data = get_random_bytes(16)
assert isinstance(data, bytes) and len(data) == 16
assert len(data.hex()) == 32

rng = Random.new()
assert len(rng.read(8)) == 8
rng.close()
```

### Random integers and mathematical primes

```python
from Crypto.Random import random
from Crypto.Util.number import getPrime, isPrime

assert 0 <= random.getrandbits(12) < 2**12
assert 0 <= random.randrange(10) < 10
assert 1 <= random.randint(1, 6) <= 6
assert random.choice(["red", "blue"]) in {"red", "blue"}
assert len(set(random.sample(range(10), 3))) == 3

p = getPrime(16)  # small prime for mathematical demonstration
assert p.bit_length() == 16 and isPrime(p)
```

## Common Mistakes

- `Crypto.Random.random` is distinct from Python's deterministic `random` module. Secure random output is intentionally different across executions.
- `getrandbits(k)` can have fewer than k significant bits, whereas `getPrime(k)` requires exactly k bits.
- Use explicit lengths for keys and nonces according to the chosen cryptographic interface. Prime generation for real cryptographic keys is handled by the key-generation API.
- Keep the default secure random source for key generation. A reproducibly seeded simulation generator is suitable for numerical experiments, while secure randomness is required for unpredictable secrets.

## Related Topics

- [Number Utilities](number-utilities.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Asymmetric Cryptography](asymmetric-cryptography.md)
- [Python secrets](../python/standard-library/randomness/secrets.md)
- [Python random](../python/standard-library/randomness/random.md)

## Official References

- [Crypto.Random reference](https://www.pycryptodome.org/src/random/random)
- [Crypto.Random.random in 3.23.0](https://github.com/Legrandin/pycryptodome/blob/v3.23.0/lib/Crypto/Random/random.py)
- [Prime generation](https://www.pycryptodome.org/src/util/util)
