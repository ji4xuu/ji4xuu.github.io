# Matrix and Vector Construction

A Sage matrix or vector belongs to a space over an explicit coefficient ring. Use `ZZ` or `QQ` for exact integer and rational matrices, and a finite field for exact finite-field algebra.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `matrix(K, rows), Matrix(K, rows)` | Construct a matrix over K from row lists. |
| `matrix(K, nrows, ncols, entries)` | Construct from a flat row-major list of entries. |
| `MatrixSpace(K, m, n)` | Construct a parent representing all m-by-n matrices over K. |
| `vector(K, entries), VectorSpace(K, n)` | Construct a vector or ambient vector space over a field. |
| `zero_matrix(K, m, n), identity_matrix(K, n)` | Construct zero or identity matrices. |
| `diagonal_matrix(K, entries), block_matrix(blocks)` | Create a diagonal matrix or assemble compatible blocks. |
| `A.nrows(), A.ncols(), A.dimensions(), A.base_ring()` | Inspect shape and coefficient ring. |
| `A[i,j], A.row(i), A.column(j), A.rows()` | Index an entry, retrieve one row or column, or obtain row vectors. |
| `A.transpose(), A.augment(B), A.stack(B)` | Transpose or concatenate matrices horizontally or vertically. |
| `v.row(), v.column(), v.dot_product(w), v.outer_product(w)` | Convert vector orientation or compute scalar and outer products. |

## Examples

Construct and inspect exact matrices, and select rows or columns.

```python
from sage.all import ZZ, QQ, matrix, vector, MatrixSpace

A = matrix(ZZ, [[1, 2, 3], [4, 5, 6]])
B = matrix(ZZ, 2, 3, [1, 2, 3, 4, 5, 6])
assert A == B and A.dimensions() == (2, 3)
assert A.base_ring() is ZZ
assert A[1, 2] == 6
assert A.row(0) == vector(ZZ, [1, 2, 3])
assert A.column(1) == vector(ZZ, [2, 5])
assert A.transpose().dimensions() == (3, 2)
assert A.stack(A).dimensions() == (4, 3)
assert A.augment(A).dimensions() == (2, 6)

M = MatrixSpace(QQ, 2, 2)
assert M([[1, 0], [0, 1]]).parent() is M
```

Distinguish linear multiplication from vector orientation and scalar products.

```python
from sage.all import QQ, matrix, vector, identity_matrix, diagonal_matrix

A = matrix(QQ, [[1, 2], [3, 4]])
v = vector(QQ, [5, 6])
assert A*v == vector(QQ, [17, 39])
assert v*A == vector(QQ, [23, 34])
assert A*identity_matrix(QQ, 2) == A
assert v.dot_product(v) == 61
assert v.row().dimensions() == (1, 2)
assert v.column().dimensions() == (2, 1)
assert v.outer_product(v) == matrix(QQ, [[25, 30], [30, 36]])
assert diagonal_matrix(QQ, [2, 3]).list() == [2, 0, 0, 3]
```

## Explanation

When a matrix multiplies a vector on the right (`A*v`), the vector is interpreted as a column. When the vector multiplies on the left (`v*A`), it is interpreted as a row.
For matrix products use `*` in Sage. For entrywise products, explicitly choose the operation intended by the mathematical problem.

## Common Mistakes

- A Sage matrix stores an explicit base ring. Matrix products can change the coefficient parent if Sage finds a common domain.
- Flat input fills the matrix by rows. Provide the intended dimensions to avoid accidental reshaping.
- Indexing starts at zero. A slice returns a submatrix, while `.row()` and `.column()` expose vector objects.
- Do not assume an inferred parent is exact. Use `QQ` or `ZZ` explicitly when constructing objects from exact coefficients.

## Related Topics

- [Matrix Operations and Echelon Form](matrix-operations.md)
- [Solving Linear Systems](linear-systems.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)
- [NumPy Arrays](../../python/third-party/numpy.md)

## Official References

- [Matrix constructor](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/constructor.html)
- [Matrix space](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_space.html)
- [Vector elements](https://doc.sagemath.org/html/en/reference/modules/sage/modules/free_module_element.html)
