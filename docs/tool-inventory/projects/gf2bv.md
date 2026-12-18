# gf2bv

gf2bv represents linear systems over the binary field $\mathbb{F}_2$ through bitvectors. It uses M4RI for native binary linear algebra. It is relevant to general parity constraints and exact binary matrix computations.

## Assessment

| Property | Local evidence |
| --- | --- |
| Checkout | `vendor/gf2bv`, revision `4357db5cae0d` |
| Distribution | `gf2bv` 0.1.0 |
| Namespace | `gf2bv` |
| Installation | Installed distribution metadata and native extension present |
| License | GNU GPL version 2 text in checkout, exact grant NEEDS CONFIRMATION |
| Runtime | Package import and behavior unverified |

## Mathematical scope

A linear system has coefficients in $\mathbb{F}_2$. Addition is XOR, multiplication has the usual binary-field interpretation, and an equation can be represented by a linear expression constrained to zero. Bitvectors group binary coordinates into symbolic values.

The general-purpose `LinearSystem` abstraction is defined in `gf2bv/__init__.py`. The local README documents constructing a system, obtaining symbolic generators, and enumerating solutions of small linear systems. The source declares a dimension bound for enumeration. Solution counts can grow exponentially with the number of free binary variables.

### Mathematical example

Two binary coordinates satisfying $a+b=1$ have exactly two solutions. This standalone Python snippet checks the truth table using the same field arithmetic, independently of the package.

```python
from itertools import product

solutions = [(a, b) for a, b in product(range(2), repeat=2)
             if a ^ b == 1]
assert solutions == [(0, 1), (1, 0)]
```

Expected result was verified with Python 3.12.16 using the standard library.

## Source organization

| Path relative to checkout | Role |
| --- | --- |
| `README.md` | General binary-linear examples and project overview |
| `pyproject.toml`, `setup.py`, `MANIFEST.in` | Build and extension packaging |
| `gf2bv/__init__.py` | Python linear-system representation |
| `gf2bv/_internal.c`, `_internal.h`, `_internal.pyi` | Native extension and interface declarations |
| `gf2bv/crypto/` | Separate research-oriented utilities |
| `examples/` | Example code |

No dedicated test directory was found. The examples remain unexecuted.

## Environment and limitations

- The manifest requires Python 3.11 or later. Python 3.12.16 satisfies that declaration.
- The installed extension filename `_internal.cpython-312-x86_64-linux-gnu.so` provides CPython 3.12 ABI evidence.
- M4RI 20250128 is installed according to Conda metadata. setuptools is the declared build requirement.
- The registered distribution references another local source location. Equivalence with the Ji4x checkout is unconfirmed.
- SageMath 10.9 interoperability has not been tested. The package represents its own binary-field objects.

## Related Topics

- [SageMath Linear Algebra](../../reference/sage/linear-algebra/index.md)
- [Python Reference](../../reference/python/index.md)
- [Tool Inventory](../tools.md)

## Official References

- [gf2bv upstream repository](https://github.com/maple3142/gf2bv)
- [M4RI upstream repository](https://github.com/malb/m4ri)
