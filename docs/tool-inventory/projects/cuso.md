# cuso

cuso is a research-oriented package for small-root problems in modular polynomial algebra. Its documentation describes multivariate polynomial relations and known moduli, with lattice and symbolic computer algebra as underlying mathematical components.

## Assessment

| Property | Local evidence |
| --- | --- |
| Checkout | `vendor/cuso`, revision `fb2747d2105a` |
| Distribution | `cuso` 0.4.0 |
| Namespace | `cuso` |
| License | LGPL-3.0-or-later (project metadata) |
| Installation | Python distribution metadata and installed package directory present |
| Runtime | Unverified in this assessment |

## Mathematical scope

The documented problem class concerns bounded integer roots of modular polynomial relations. The relevant abstractions include polynomial rings, modular congruences, integer lattices, and systems of polynomial equations. The README identifies multivariate cases as mathematically difficult and describes a mixture of theoretical and heuristic results. Success for arbitrary input systems is not guaranteed.

## Source organization

| Path relative to checkout | Role |
| --- | --- |
| `README.md` | Problem overview, installation documentation, research discussion |
| `pyproject.toml` | Package version, dependencies, license |
| `src/cuso/` | Python package, including solver, strategy, symbolic, data, and utility components |
| `examples/` | Research examples (21 Python files observed) |
| `COPYING.LESSER` | License text |

No dedicated `test/` or `tests/` directory was found. The examples directory establishes source availability. Its examples were not executed.

## Environment and limitations

- The README recommends SageMath 9.8 or later. SageMath 10.9 meets that stated lower bound.
- `pyproject.toml` and installed distribution metadata declare `fpylll` and `igraph`. The README additionally documents SageMath, flatter, and msolve as requirements.
- These dependencies are represented in the [environment inventory](../environment.md) and [tool table](../tools.md).
- No explicit Python version requirement is declared by the inspected distribution metadata.
- The local `ATTRIBUTIONS.md` records a cuso compatibility patch dated 2026-11-09. The patch attribution is preserved, and its effect under the current Python 3.12.16 and SageMath 10.9 environment remains unverified.

## Related Topics

- [SageMath](../../reference/sage/index.md)
- [flatter](flatter.md)
- [msolve](msolve.md)

## Official References

- [cuso upstream repository](https://github.com/keeganryan/cuso)
- [Solving Multivariate Coppersmith Problems with Known Moduli](https://eprint.iacr.org/2024/1577), cited in the local README.
