# Sage Syntax and the Preparser

SageMath 10.9 supports both preparsed Sage scripts and ordinary Python scripts that import Sage objects. The preparser rewrites certain mathematical notation before Python executes it. Choose the file type deliberately and keep portable Python code explicit.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `sage file.sage` | Run a script through the Sage preparser and then execute it. |
| `python file.py` | Run plain Python in the activated SageMath environment. |
| `from sage.all import ZZ, QQ, PolynomialRing` | Import Sage constructors into a normal Python module. |
| `R.<x> = PolynomialRing(QQ)` | Sage-only declaration combining ring construction and generator binding. |
| `R = PolynomialRing(QQ, 'x'); x = R.gen()` | Equivalent syntax that works in an ordinary Python file. |
| `2^10 / 3` | In preparsed Sage syntax, compute an exact rational power and division. |
| `ZZ(2)**10 / ZZ(3)` | Explicit exact Sage arithmetic in standard Python syntax. |
| `preparse(source)` | From `sage.repl.preparse`, show the Python source produced from Sage syntax. |

## Examples

Save this block as a `.sage` file or run it in the Sage prompt.

```python
# Sage preparser syntax (.sage file or Sage REPL)
assert parent(3) is ZZ
assert parent(1/3) is QQ
assert 2^5 == 32
assert 2^^5 == 7  # Sage preparser spelling for XOR

R.<x> = PolynomialRing(QQ)
assert x.parent() is R
assert (x^2 + 2*x + 1) == (x + 1)^2
assert R.gen() == x
```

Save this equivalent block as a `.py` file and run it with the Python interpreter from the SageMath environment.

```python
from sage.all import ZZ, QQ, PolynomialRing
from sage.repl.preparse import preparse

assert type(3) is int
assert type(1 / 3) is float
assert (ZZ(1) / ZZ(3)).parent() is QQ
assert 2**5 == 32
assert 2 ^ 5 == 7

R = PolynomialRing(QQ, "x")
x = R.gen()
assert (x**2 + 2*x + 1) == (x + 1)**2
assert "**" in preparse("2^5")
```

## Explanation

The preparser turns ordinary integer literals into Sage `Integer` objects and decimal literals into Sage real numbers. In `.py` files, integer and decimal literals remain native Python values unless converted explicitly.
Sage syntax is convenient for interactive mathematics and `.sage` scripts. Standard Python syntax is appropriate for importable modules and tools that parse Python source.

## Common Mistakes

- `^` is exponentiation in preparsed Sage and XOR in plain Python. Use `**` for exponentiation in portable Python scripts.
- `R.<x>` cannot be parsed by Python's normal parser. Use `PolynomialRing(..., 'x')` and `.gen()` in `.py` files.
- `QQ(1/3)` in a plain Python file passes an already rounded float to Sage. Use `QQ(1)/3` or `QQ('1/3')` to specify the exact rational directly.
- The active interpreter matters. Check `sage --version` and use the Python executable belonging to that environment.

## Related Topics

- [Mathematical Types, Parents, and Coercion](parents-and-coercion.md)
- [Polynomial Ring Construction](../polynomials/polynomial-rings.md)
- [Python Data Types and Type Conversion](../../python/core/data-types.md)

## Official References

- [Sage preparser](https://doc.sagemath.org/html/en/reference/repl/sage/repl/preparse.html)
- [Invoking Sage](https://doc.sagemath.org/html/en/reference/repl/options.html)
- [Sage tutorial](https://doc.sagemath.org/html/en/tutorial/)
