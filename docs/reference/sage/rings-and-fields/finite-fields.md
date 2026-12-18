# Finite Fields and Extensions

A finite field has order `q = p**d`, where p is prime. Extension fields can be constructed using an irreducible polynomial over GF(p).

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `GF(p)` | Prime field of order p. |
| `GF(p**d, name='a')` | Extension field of degree d. |
| `GF(p**d, name='a', modulus=f)` | Extension with specified defining polynomial. |
| `F.order(), F.cardinality()` | Number of field elements. |
| `F.characteristic(), F.degree()` | Characteristic and extension degree. |
| `F.gen(), F.gens()` | Distinguished field generator(s). |
| `F.modulus()` | Defining polynomial. |
| `F.prime_subfield()` | Prime subfield. |
| `F.primitive_element()` | Multiplicative group generator. |
| `F.random_element()` | Random field element. |
| `a.polynomial()` | Polynomial representation. |
| `a.trace(), a.norm()` | Trace and norm to the prime field. |
| `a.multiplicative_order()` | Multiplicative order of a nonzero element. |
| `~a, a**(-1)` | Multiplicative inverse. |
| `F.from_integer(n), a.to_integer()` | Convert between integer encoding and field element. |
| `list(F)` | Enumerate elements of a small field. |

## Prime Fields

```python
from sage.all import *

F = GF(11)

a = F(3)
b = F(2)

a + b                             # 5
a * b                             # 6
a / b                             # 7
a**2                              # 9
~b                                # 6

F(14)                             # 3
F.order()                         # 11
F.characteristic()                # 11
F.degree()                        # 1
```

## Extension Fields

```python
from sage.all import *

# Automatically selected irreducible polynomial
F = GF(3**2, name="a")
a = F.gen()

# Explicit irreducible polynomial
R = PolynomialRing(GF(3), "x")
x = R.gen()
f = x**2 + 1

assert f.is_irreducible()

F = GF(3**2, name="a", modulus=f)
a = F.gen()

F.order()                         # 9
F.characteristic()                # 3
F.degree()                        # 2
F.modulus()                       # x^2 + 1
F.prime_subfield()                # GF(3)

a**2                              # 2
a.trace()                         # 0
a.norm()                          # 1
a.multiplicative_order()          # 4

g = F.primitive_element()
g.multiplicative_order()          # 8
```

## Element Representation

```python
b = 1 + a

b.polynomial()                    # x + 1
b.polynomial().list()             # [1, 1]

F(3)                              # 0
F.from_integer(3)                 # a
F.from_integer(4)                 # a + 1

a.to_integer()                    # 3
b.to_integer()                    # 4
```

## Common Mistakes

- `GF(n)` requires n to be a prime power.
- `GF(p**d)` and `Zmod(p**d)` are different when d > 1.
- The defining polynomial must be irreducible and have degree d.
- `F.gen()` is not necessarily a multiplicative generator.
- `F.primitive_element()` has multiplicative order `F.order() - 1`.
- `F(n)` embeds an integer into the prime subfield; `F.from_integer(n)` interprets its base-p digits as polynomial coefficients.
- Specify the defining polynomial when reproducible element representations are required.
- Avoid enumerating large finite fields.

## Related Topics

- [Zmod and Modular Rings](modular-rings.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Changing Coefficient Domains](../polynomials/coefficient-domains.md)

## Official References

- [Finite Field Constructor](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/finite_field_constructor.html)
- [Finite Field Methods](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/finite_field_base.html)
- [Finite Field Elements](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/element_base.html)
