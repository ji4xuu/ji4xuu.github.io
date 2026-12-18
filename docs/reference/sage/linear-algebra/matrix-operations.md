# Matrix Operations and Echelon Form

Matrix invariants and row reduction depend on the chosen coefficient domain. Over fields, Gaussian elimination determines rank and reduced echelon form. Exact integer matrices can be transported to QQ when fractional pivots are required.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `A + B, A * B, A**k` | Addition, matrix multiplication, and powers of square matrices. |
| `A.rank(), A.det(), A.determinant()` | Compute rank and determinant over a supported coefficient ring. |
| `A.trace(), A.charpoly('t')` | Compute trace and characteristic polynomial of a square matrix. |
| `A.inverse(), ~A` | Return an inverse when defined. |
| `A.echelon_form(), A.rref()` | Return echelon form or reduced row echelon form where supported. |
| `A.echelonize()` | Perform in-place row reduction on a mutable matrix. |
| `A.pivots()` | Return the pivot column indices. |
| `A.change_ring(K)` | Convert every entry to the new coefficient ring. |
| `copy(A)` from `copy` | Create an independent mutable matrix copy. |

## Examples

Use rational entries and verify identities exactly.

```python
from sage.all import QQ, matrix, identity_matrix

A = matrix(QQ, [[2, 1], [1, 3]])
assert A.rank() == 2
assert A.det() == 5
assert A.trace() == 5
assert A.inverse()*A == identity_matrix(QQ, 2)
assert A.echelon_form() == identity_matrix(QQ, 2)
assert A.rref() == identity_matrix(QQ, 2)
assert A.pivots() == (0, 1)
assert A.charpoly("t").degree() == 2
```

The same entries may have different ranks in different coefficient domains.

```python
from copy import copy
from sage.all import ZZ, QQ, GF, matrix

A = matrix(ZZ, [[1, 2], [2, 1]])
Q = A.change_ring(QQ)
F = A.change_ring(GF(3))
assert Q.rank() == 2 and Q.det() == -3
assert F.rank() == 1 and F.det() == 0

B = matrix(QQ, [[1, 2, 3], [2, 4, 6]])
C = B.echelon_form()
assert C == matrix(QQ, [[1, 2, 3], [0, 0, 0]])
assert B.pivots() == (0,)
assert B.rank() == 1
mutable = copy(B)
mutable.echelonize()
assert mutable == C and B != C
```

## Explanation

Reduction modulo p can turn a nonzero determinant into zero and decrease rank. Rank comparisons therefore need a fixed coefficient field.
Over `ZZ`, the inverse of a nonsingular matrix may have rational entries. A unimodular integer matrix, with determinant $1$ or $-1$, has an integer inverse.

## Common Mistakes

- Determinants, traces and ordinary inverses require square matrices. A singular matrix has no ordinary inverse.
- The presence of nonzero entries does not imply a pivot is invertible in a ring with zero divisors.
- Over approximate fields, numerical tolerances and precision can influence computed rank and inversion. Prefer exact domains for exact linear algebra.
- Echelon form over an integer ring and reduced row echelon form over a field can describe different operations. Choose the field explicitly when division is intended.

## Related Topics

- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Solving Linear Systems](linear-systems.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)
- [The Integer Ring and Rational Field](../rings-and-fields/base-rings.md)

## Official References

- [Matrix operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
- [Integer matrix operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_integer_dense.html)
- [Rational matrix operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_rational_dense.html)
