# Zmod and Modular Rings

`Zmod(n)` represents the quotient ring ZZ/nZZ. For n > 1, this ring is a field if and only if n is prime.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `Zmod(n), Integers(n)` | Construct a modular ring. |
| `R(a), Mod(a, n)` | Construct a residue class. |
| `R.order(), R.characteristic()` | Ring size and characteristic. |
| `R.is_field()` | Test whether the ring is a field. |
| `a.parent()` | Return the parent ring. |
| `a.lift(), int(a)` | Extract an integer representative. |
| `a.is_unit()` | Test invertibility. |
| `a.is_zero()` | Test equality to zero. |
| `~a, a**(-1)` | Invert a unit. |
| `a.multiplicative_order()` | Multiplicative order of a unit. |

## Modular Ring Operations

```python
from sage.all import *

R = Zmod(12)

a = R(5)
b = R(8)

R(14)                             # 2
Mod(14, 12)                       # 2

a + b                             # 1
a * b                             # 4
a**2                              # 1

a.parent()                        # Ring of integers modulo 12
a.lift()                          # Sage integer 5
int(a)                            # Python integer 5

R.order()                         # 12
R.characteristic()                # 12
R.is_field()                      # False
```

## Units and Zero Divisors

```python
a.is_unit()                       # True
b.is_unit()                       # False

~a                                # 5
a.multiplicative_order()          # 2

R(3) * R(4)                       # 0
R(4).is_zero()                    # False

# Prime modulus
F = Zmod(11)
F.is_field()                      # True
F(3) / F(2)                       # 7
```

## Zmod vs GF

| Construction | Order | Characteristic | Field? |
| --- | --- | --- | --- |
| `Zmod(7)` | 7 | 7 | Yes |
| `GF(7)` | 7 | 7 | Yes |
| `Zmod(9)` | 9 | 9 | No |
| `GF(9, name="a")` | 9 | 3 | Yes |
| `Zmod(12)` | 12 | 12 | No |

## Common Mistakes

- Not every nonzero element of a composite modular ring is invertible.
- A residue class is a unit exactly when `gcd(a.lift(), n) == 1`.
- `.lift()` removes the modular parent from the resulting value.
- `~a` computes an inverse for modular elements but performs bitwise complement on native Python integers.
- Isomorphic prime fields do not necessarily have identical Sage parents.
- Never treat a composite modular ring as a field.

## Related Topics

- [Modular Arithmetic](../number-theory/modular-arithmetic.md)
- [Finite Fields and Extensions](finite-fields.md)
- [Ideals and Quotient Rings](../abstract-algebra/ideals-and-quotients.md)

## Official References

- [Integer Modular Ring](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/integer_mod_ring.html)
- [Modular Integer Elements](https://doc.sagemath.org/html/en/reference/finite_rings/sage/rings/finite_rings/integer_mod.html)
