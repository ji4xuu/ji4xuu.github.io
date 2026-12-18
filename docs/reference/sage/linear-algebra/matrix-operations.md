# Matrix Operations and Echelon Form

Matrix operations and invariants depend on the coefficient domain.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `A + B, A - B, A * B` | Matrix arithmetic. |
| `A**k` | Matrix exponentiation. |
| `A.rank()` | Matrix rank. |
| `A.det(), A.determinant()` | Determinant. |
| `A.trace()` | Sum of diagonal entries. |
| `A.charpoly("t")` | Characteristic polynomial. |
| `A.inverse(), ~A` | Matrix inverse. |
| `A.echelon_form()` | Echelon form. |
| `A.rref()` | Reduced row echelon form. |
| `A.echelonize()` | In-place echelon reduction. |
| `A.pivots()` | Tuple of pivot column indices. |
| `A.change_ring(K)` | Convert entries to another coefficient domain. |
| `copy(A)` | Independent mutable matrix copy. |

## Basic Matrix Operations

```python
from sage.all import *

A = matrix(QQ, [[2, 1],
                [1, 3]])

A**2
A.rank()                          # 2
A.det()                           # 5
A.trace()                         # 5
A.charpoly("t")                   # t^2 - 5*t + 5

B = A.inverse()
assert A * B == identity_matrix(QQ, 2)
```

## Echelon Form and Rank

```python
from copy import copy

A = matrix(QQ, [[1, 2, 3],
                [2, 4, 6]])

B = A.echelon_form()
C = A.rref()

# Both B and C:
# [1 2 3]
# [0 0 0]

A.rank()                          # 1
A.pivots()                        # (0,)

# In-place reduction of an independent copy
D = copy(A)
D.echelonize()

assert D == B
```

## Changing Coefficient Domains

```python
from sage.all import *

A = matrix(ZZ, [[1, 2],
                [2, 1]])

Q = A.change_ring(QQ)
F = A.change_ring(GF(3))

Q.rank()                          # 2
Q.det()                           # -3

F.rank()                          # 1
F.det()                           # 0
```

## Common Mistakes

- Matrix multiplication uses `*`, not entrywise multiplication.
- Determinant, trace, inverse, and matrix powers require square matrices.
- A singular matrix has no ordinary inverse.
- Inverting an integer matrix may produce rational entries.
- `echelon_form()` returns a matrix without modifying the original.
- `echelonize()` modifies a mutable matrix in place.
- `B = A` does not create an independent copy.
- Row reduction over a ring is not necessarily equivalent to row reduction over a field.
- Rank may decrease after reduction modulo a prime.

## Related Topics

- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Solving Linear Systems](linear-systems.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)

## Official References

- [Matrix Operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
- [Integer Matrix Operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_integer_dense.html)
- [Rational Matrix Operations](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_rational_dense.html)
