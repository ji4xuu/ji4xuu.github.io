# Mathematical Types, Parents, and Coercion

A Sage element has both an implementation type and a mathematical parent. Its parent determines the mathematical domain and the available operations.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `type(x)` | Inspect the Python implementation type. |
| `x.parent(), parent(x)` | Inspect the mathematical parent. |
| `ZZ(n)` | Construct an integer in the integer ring. |
| `QQ(q)` | Construct a rational number. |
| `GF(p)(n)` | Construct an element of a finite field. |
| `Zmod(n)(k)` | Construct an element of a modular ring. |
| `R(x)` | Explicitly convert an object into parent `R`. |
| `R.coerce(x)` | Request canonical coercion into `R`. |
| `R.has_coerce_map_from(S)` | Check whether a canonical coercion from `S` to `R` exists. |
| `R.characteristic()` | Return the characteristic of a ring. |
| `R.is_field(), R.is_exact()` | Inspect mathematical and arithmetic properties. |
| `x.base_ring()` | Inspect the underlying coefficient ring, when supported. |
| `x.change_ring(S)` | Change the coefficient domain, when supported. |
| `RealField(prec)` | Construct a real field with the specified bit precision. |
| `x.n(prec=...), x.n(digits=...)` | Obtain a numerical approximation, when supported. |

## Types and Parents

```python
from sage.all import *

a = 2
b = ZZ(2)
c = QQ(2)
d = GF(7)(2)

assert type(a) is int
assert parent(a) is int

assert parent(b) is ZZ
assert parent(c) is QQ
assert parent(d) == GF(7)
```

Although these objects may represent similar values, they belong to different mathematical domains.

## Conversion and Coercion

```python
n = ZZ(2)
q = QQ(1) / 3

# Automatic coercion into a common parent
result = n + q

assert result == QQ(7) / 3
assert result.parent() is QQ

# Canonical coercion
assert QQ.has_coerce_map_from(ZZ)
assert not ZZ.has_coerce_map_from(QQ)

assert QQ.coerce(n) == QQ(2)

# Explicit conversion
assert ZZ(QQ(4)) == 4
```

Conversion and coercion are not equivalent. A conversion may succeed for a particular element even when no canonical coercion exists between its source and destination domains.

## Exact and Approximate Arithmetic

```python
F = GF(7)
R = Zmod(8)

assert F.is_field()
assert not R.is_field()
assert F.characteristic() == 7
assert F.is_exact()

# Exact rational arithmetic
q = QQ(1) / 10
assert q.parent().is_exact()

# Approximate arithmetic with 100-bit precision
RF = RealField(100)
r = RF(q)

assert RF.precision() == 100
assert not RF.is_exact()
```

## Common Mistakes

- Objects with similar values do not necessarily belong to the same mathematical parent.
- Division and other operations may change the parent of the result.
- Explicit conversion does not imply that canonical coercion exists.
- Not every element can be converted into the requested domain. For example, `ZZ(QQ(1)/2)` fails.
- Unrelated finite fields and modular rings cannot be mixed arbitrarily.
- Real field precision is measured in bits, not decimal digits.
- Increasing precision after constructing an approximate value cannot generally recover lost information.

## Related Topics

- [Sage Syntax and the Preparser](syntax-and-preparser.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)
- [Changing Coefficient Domains](../polynomials/coefficient-domains.md)

## Official References

- [Sage Coercion Model](https://doc.sagemath.org/html/en/reference/coercion/)
- [Parents, Conversion and Coercion](https://doc.sagemath.org/html/en/tutorial/tour_coercion.html)
- [Parents and Elements](https://doc.sagemath.org/html/en/reference/structure/index.html)