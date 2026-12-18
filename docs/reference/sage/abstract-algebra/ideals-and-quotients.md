# Ideals and Quotient Rings

An ideal I of a ring R defines a quotient ring R/I in which all elements of I become zero.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `R.ideal(f), R.ideal([f, g])` | Construct an ideal from generators. |
| `I.ring(), I.gens()` | Ambient ring and ideal generators. |
| `f in I` | Ideal membership test. |
| `I + J, I * J` | Sum and product of ideals. |
| `R.quotient(I, names=("a",))` | Construct a quotient ring. |
| `R.quotient(f, names=("a",))` | Quotient by a principal polynomial relation. |
| `Q.gen(), Q.gens()` | Quotient generators. |
| `Q(f)` | Map an element into the quotient ring. |
| `a.lift()` | Retrieve a representative in the covering ring. |
| `Q.base_ring(), Q.is_field()` | Inspect algebraic properties where supported. |

## Ideals

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

I = R.ideal(x - 1)
J = R.ideal(x + 1)

I.gens()                          # (x - 1,)
I.ring()                          # R

x - 1 in I                        # True
x**2 - 1 in I                     # True
x + 1 in I                        # False

1 in I + J                        # True
x**2 - 1 in I*J                   # True
```

## Quotient Rings

```python
from sage.all import *

R = PolynomialRing(QQ, "x")
x = R.gen()

f = x**2 + 1
I = R.ideal(f)

Q = R.quotient(I, names=("a",))
a = Q.gen()

Q(f)                              # 0
a**2                              # -1
a**3                              # -a

Q(x**3 + x + 2)                   # 2

b = a + 1
b.lift()                          # x + 1

b.parent()                        # Quotient ring Q
b.lift().parent()                 # Polynomial ring R

assert Q(b.lift()) == b
```

## Integer Quotient Rings

```python
I = ZZ.ideal(6)

ZZ(12) in I                       # True
ZZ(5) in I                        # False

R = Zmod(6)
R(12)                             # 0
R(5)                              # 5
```

## Common Mistakes

- An ideal contains ring-linear combinations of its generators.
- The generators of a quotient's defining ideal become zero.
- Two different polynomials may represent the same quotient element.
- `.lift()` returns a representative, not the unique original polynomial.
- For a field K, the quotient K[x]/(f) is a field exactly when the nonconstant polynomial f is irreducible.
- Quotient rings with reducible defining polynomials may contain zero divisors.

## Related Topics

- [Zmod and Modular Rings](../rings-and-fields/modular-rings.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Ideals in Rings](https://doc.sagemath.org/html/en/reference/rings/sage/rings/ideal.html)
- [Quotient Rings](https://doc.sagemath.org/html/en/reference/rings/sage/rings/quotient_ring.html)
- [Polynomial Quotient Rings](https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_quotient_ring.html)
