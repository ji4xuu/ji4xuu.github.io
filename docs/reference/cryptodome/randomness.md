# Randomness

Crypto.Random provides secure random bytes and random selections using an OS-backed random source.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `get_random_bytes(n)` | Generate n random bytes. |
| `Random.new().read(n)` | Read n random bytes. |
| `random.getrandbits(k)` | Random nonnegative integer with at most k bits. |
| `random.randrange(stop)` | Random integer in `[0, stop)`. |
| `random.randrange(start, stop, step)` | Random selection from a range. |
| `random.randint(a, b)` | Random integer in `[a, b]`. |
| `random.choice(seq)` | Select one random element. |
| `random.sample(seq, k)` | Select k positions without replacement. |
| `random.shuffle(seq)` | Shuffle a mutable sequence in place. |
| `getPrime(k)` | Generate a prime with exactly k bits. |

## Random Bytes

```python
from Crypto.Random import get_random_bytes

data = get_random_bytes(16)

len(data)                         # 16
len(data.hex())                   # 32

n = int.from_bytes(data, "big")
```

## Random Integers and Selections

```python
from Crypto.Random import random

n = random.getrandbits(12)        # 0 <= n < 4096
n = random.randrange(10)          # 0 <= n < 10
n = random.randint(1, 6)           # 1 <= n <= 6

item = random.choice(["a", "b", "c"])
items = random.sample(range(10), 3)

values = [1, 2, 3, 4, 5]
random.shuffle(values)
```

## Random Primes

```python
from Crypto.Util.number import getPrime, isPrime

p = getPrime(16)                  # Small mathematical example

assert p.bit_length() == 16
assert isPrime(p)
```

## Common Mistakes

- Crypto.Random.random is different from Python's standard random module.
- `getrandbits(k)` may return fewer than k significant bits.
- `getPrime(k)` produces a prime of exactly k bits.
- `randrange()` excludes the upper endpoint.
- `randint()` includes both endpoints.
- `shuffle()` modifies the original sequence.
- Use cryptographically secure randomness for secrets.
- Use standard key-generation APIs for cryptographic key generation.

## Related Topics

- [Number Utilities](number-utilities.md)
- [Symmetric Ciphers](symmetric-ciphers.md)
- [Python secrets](../python/standard-library/randomness/secrets.md)
- [Python random](../python/standard-library/randomness/random.md)

## Official References

- [Crypto.Random](https://www.pycryptodome.org/src/random/random)
- [Crypto.Util.number](https://www.pycryptodome.org/src/util/util)
