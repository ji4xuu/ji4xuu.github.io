# random

`random` provides reproducible pseudo-random sampling for simulations, testing and randomized non-security computations. Instantiate `Random` for isolated state.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `random.Random(seed=None), seed(a=None)` | Create an independent generator or initialize generator state. |
| `rng.random(), uniform(a,b)` | Generate a float in `[0,1)` or within the given interval. |
| `rng.randrange(start,stop,step=1), randint(a,b)` | Sample from a range with exclusive stop, or a closed integer interval. |
| `rng.choice(seq), choices(population,weights=None,k=1)` | One sampled element or a list sampled with replacement. |
| `rng.sample(population,k), shuffle(seq)` | Sample without replacement by position, or reorder a mutable sequence in place. |
| `rng.getrandbits(k), randbytes(n)` | Pseudo-random bits as a nonnegative integer, or pseudo-random bytes. |
| `rng.getstate(), setstate(state)` | Capture and restore generator state. |

## Examples

```python
from random import Random

rng = Random(123)
assert rng.randint(1, 6) in range(1, 7)
state = rng.getstate()
first = rng.randrange(0, 100, 2)
rng.setstate(state)
assert rng.randrange(0, 100, 2) == first
assert len(rng.choices(["a", "b"], k=5)) == 5
assert len(set(rng.sample(range(10), 4))) == 4
items = list(range(5))
rng.shuffle(items)
assert sorted(items) == list(range(5))
assert 0 <= rng.getrandbits(12) < 2**12
```

## Common Mistakes

- `randint(a,b)` includes both endpoints. `randrange` excludes the stop. Avoid using float arithmetic to select arbitrary-sized integer ranges.
- Sampling without replacement selects positions, so equal values in the input can still appear more than once.
- `shuffle` mutates its list and returns `None`. Seed independent instances for reproducible experiments.
- The default generator is designed for statistical sampling. Use `secrets` for authentication tokens or other unpredictable values.

## Related Topics

- [secrets](secrets.md)
- [itertools](../iteration-and-collections/itertools.md)
- [NumPy](../../third-party/numpy.md)

## References

- [random — Python documentation](https://docs.python.org/3.12/library/random.html)
