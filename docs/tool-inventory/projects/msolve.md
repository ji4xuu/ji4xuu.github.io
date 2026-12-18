# msolve

msolve is a standalone computational algebra tool for polynomial-system computation. The Ji4x environment records it as a native dependency used by mathematical research software.

## Assessment

| Property | Local evidence |
| --- | --- |
| Location | `$CONDA_PREFIX/bin/msolve` |
| Availability | Standalone executable present |
| Version | 0.11.0 (historical local record, matching binary hash) |
| License | GNU GPL version 2 text historically observed, exact grant NEEDS CONFIRMATION |
| Runtime | Unverified in this assessment |

## Mathematical scope

The mathematical problem involves systems of polynomial relations and their common solutions. Coefficient domains, polynomial ideals, and algebraic solution sets are relevant abstractions. The locally available installation records establish polynomial-system computation as the tool's purpose. Exact supported coefficient domains, algorithm options, and limitations of the recorded build require confirmation from its upstream documentation.

### Mathematical example

The equations $x^2-1=0$ and $y-x=0$ have two common solutions over the rational numbers. The following snippet verifies those solutions directly using a small finite set of integers.

```python
from itertools import product

points = [(x, y) for x, y in product(range(-1, 2), repeat=2)
          if x*x - 1 == 0 and y - x == 0]
assert points == [(-1, -1), (1, 1)]
```

Expected result verified with Python 3.12.16. This illustrates simultaneous polynomial equations independently of msolve.

## Environment and evidence

- The executable's SHA-256 hash matches the historical inventory record.
- Static ELF dependency metadata lists `libneogb`, FLINT, MPFR, GMP, OpenMP, and the C runtime.
- `env/native-tools-manifest.json` records msolve 0.11.0 and 71 historical native tests passed.
- `env/README.md` records a successful version query and explicitly leaves native polynomial computation untested in that recorded step.
- Current executable behavior, dynamic library resolution, and integration with Python 3.12.16 or SageMath 10.9 remain unverified. No Python import namespace was established.

## Related Topics

- [SageMath Reference](../../reference/sage/index.md)
- [cuso](cuso.md)
- [Tool Inventory](../tools.md)

## Official References

- [msolve upstream repository](https://github.com/algebraic-solving/msolve)
