# SymPy

SymPy models symbolic expressions, exact numbers, polynomials and matrices. Install `sympy`. Use explicit symbols and exact rational objects when the algebraic result matters.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `sp.Symbol(name,**assumptions), sp.symbols(names)` | Create symbolic variables. |
| `sp.Integer(n), sp.Rational(p,q)` | Construct exact numbers. |
| `expr.subs(old,new), expr.evalf(n=15)` | Substitute values or obtain a numerical approximation. |
| `sp.expand(expr), sp.factor(expr), sp.simplify(expr)` | Rewrite algebraic expressions. |
| `sp.Poly(expr,x,domain=...), poly.all_coeffs()` | Represent a polynomial in an explicit coefficient domain. |
| `sp.solve(equations,symbols,dict=True)` | Return solution dictionaries in common equation-solving cases. |
| `sp.Matrix(rows), M.det(), M.inv(), M.LUsolve(b)` | Create exact matrices and perform linear algebra. |
| `sp.integer_nthroot(n,k), sp.isprime(n), sp.factorint(n)` | Return floor integer root and exactness, test primality, or factor a positive integer into a prime/exponent mapping. |
| `sympy.ntheory.modular.crt(moduli,residues)` | Combine compatible congruences, returning a residue and modulus or `None`. |

## Examples

```python
import sympy as sp

x = sp.Symbol("x")
expr = (x + 1) * (x - 1)
assert sp.expand(expr) == x**2 - 1
assert sp.factor(x**2 - 1) == (x - 1) * (x + 1)
assert expr.subs(x, 3) == 8
assert sp.Rational(1, 3) + sp.Rational(1, 6) == sp.Rational(1, 2)
poly = sp.Poly(2*x**2 + 3*x + 1, x, domain=sp.ZZ)
assert poly.all_coeffs() == [2, 3, 1]
assert sp.solve(x - 3, x, dict=True) == [{x: 3}]
```

```python
import sympy as sp
from sympy.ntheory.modular import crt

A = sp.Matrix([[2, 1], [1, 3]])
b = sp.Matrix([5, 7])
solution = A.LUsolve(b)
assert A * solution == b and A.det() == 5
assert sp.integer_nthroot(81, 4) == (3, True)
assert sp.isprime(97)
assert sp.factorint(84) == {2: 2, 3: 1, 7: 1}
residue, modulus = crt([3, 5], [2, 3])
assert modulus == 15 and residue % 3 == 2 and residue % 5 == 3
```

## Common Mistakes

- `1 / 3` is evaluated as a Python float before SymPy sees it. Construct `Rational(1, 3)` for exact arithmetic.
- Expression `==` checks structural equality, so algebraically equivalent forms may need simplification. `Eq(a,b)` represents a symbolic equation.
- Assumptions and coefficient domains influence simplification and polynomial operations. Numerical approximation does not prove exact equality.
- `solve` can return different structures depending on the selected problem and options. Request `dict=True` for consistent dictionary-oriented results where supported.

## Related Topics

- [fractions](../standard-library/mathematics/fractions.md)
- [Arithmetic and Bitwise Operations](../core/arithmetic-and-bitwise.md)
- [NumPy](numpy.md)
- [gmpy2](gmpy2.md)

## References

- [SymPy API reference](https://docs.sympy.org/latest/reference/index.html)
- [Number theory](https://docs.sympy.org/latest/modules/ntheory.html)
- [Matrices](https://docs.sympy.org/latest/modules/matrices/matrices.html)
