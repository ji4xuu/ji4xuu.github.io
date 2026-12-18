# Sage Syntax and the Preparser

This reference uses SageMath 10.9 through standard Python files (`.py`). Unlike `.sage` files, ordinary Python files do not use the Sage preparser.

## Quick Reference

| Operation | Sage syntax (`.sage`) | Standard Python (`.py`) |
| --- | --- | --- |
| Import Sage | Automatic | `from sage.all import *` |
| Execution | `sage file.sage` | `python file.py` |
| Exponentiation | `a^b` | `a**b` |
| Integer literal | `2` (Sage Integer) | `2` (Python int) |
| Sage integer | `2` | `ZZ(2)` or `Integer(2)` |
| Exact rational | `1/3` | `QQ(1)/3` |
| Polynomial generator | `R.<x> = PolynomialRing(QQ)` | `R = PolynomialRing(QQ, "x"); x = R.gen()` |

## Standard Python Examples

```python
from sage.all import *

# Native Python arithmetic
assert type(3) is int
assert type(1 / 3) is float
assert 2**5 == 32
assert 2 ^ 5 == 7

# Sage arithmetic
n = ZZ(3)
q = QQ(1) / 3

assert n.parent() is ZZ
assert q.parent() is QQ

# Polynomial ring
R = PolynomialRing(QQ, "x")
x = R.gen()

f = x**2 + 2*x + 1

assert f == (x + 1)**2
```

## Common Mistakes

- Use `**` for exponentiation. In ordinary Python, `^` is the XOR operator.
- Python integer literals remain native `int` objects, even after importing SageMath.
- Python division between two native integers returns a float.
- Avoid `QQ(1/3)` because the division happens before conversion. Use `QQ(1)/3` or `QQ("1/3")`.
- The generator declaration `R.<x>` is only available through the Sage preparser.
- Use the Python interpreter belonging to the SageMath environment.

## Related Topics

- [Mathematical Types, Parents, and Coercion](parents-and-coercion.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Python Data Types and Type Conversion](../../python/core/data-types.md)

## Official References

- [Sage Preparser](https://doc.sagemath.org/html/en/reference/repl/sage/repl/preparse.html)
- [Sage Tutorial](https://doc.sagemath.org/html/en/tutorial/)