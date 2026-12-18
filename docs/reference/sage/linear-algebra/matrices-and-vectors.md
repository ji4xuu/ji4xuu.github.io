# Matrix and Vector Construction

Sage matrices and vectors belong to spaces over a specified coefficient domain.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `matrix(K, rows), Matrix(K, rows)` | Construct a matrix from row lists. |
| `matrix(K, m, n, entries)` | Construct from a flat row-major list. |
| `matrix(K, m, n)` | Construct a zero matrix. |
| `matrix(K, m, n, lambda i, j: ...)` | Construct entries using a function. |
| `vector(K, entries)` | Construct a vector. |
| `MatrixSpace(K, m, n)` | Matrix space over K. |
| `zero_matrix(K, m, n)` | Zero matrix. |
| `identity_matrix(K, n)` | Identity matrix. |
| `diagonal_matrix(K, entries)` | Diagonal matrix. |
| `block_matrix(blocks)` | Assemble matrices from blocks. |
| `A.nrows(), A.ncols(), A.dimensions()` | Matrix dimensions. |
| `A[i,j], A.row(i), A.column(j)` | Access entries, rows, or columns. |
| `A.rows(), A.columns(), A.list()` | Row vectors, column vectors, or flattened entries. |
| `A.transpose(), A.T` | Transpose. |
| `A.augment(B), A.stack(B)` | Horizontal or vertical concatenation. |
| `v.dot_product(w), v.outer_product(w)` | Inner and outer products. |

## Matrix Construction

```python
from sage.all import *

A = matrix(ZZ, [[1, 2, 3],
                [4, 5, 6]])

B = matrix(ZZ, 2, 3, [1, 2, 3, 4, 5, 6])

A == B                            # True

# Initialize and assign entries
C = matrix(ZZ, 2, 3)
C[0, 1] = 5

# Construct entries from their indices
D = matrix(ZZ, 3, 3, lambda i, j: i + j)

I = identity_matrix(ZZ, 3)
Z = zero_matrix(ZZ, 3, 3)
D = diagonal_matrix(ZZ, [1, 2, 3])

B = block_matrix([[I, Z],
                  [Z, D]])
```

## Indexing and Manipulation

```python
A = matrix(ZZ, [[1, 2, 3],
                [4, 5, 6]])

A[1, 2]                           # 6
A.row(0)                          # (1, 2, 3)
A.column(1)                       # (2, 5)
A[:, 1:]                          # Last two columns

A.rows()                          # List of row vectors
A.columns()                       # List of column vectors
A.list()                          # [1, 2, 3, 4, 5, 6]

A.dimensions()                    # (2, 3)
A.base_ring()                     # Integer Ring

A.T                               # 3-by-2 matrix
A.augment(A)                      # 2-by-6 matrix
A.stack(A)                        # 4-by-3 matrix
```

## Vectors

```python
A = matrix(QQ, [[1, 2],
                [3, 4]])

v = vector(QQ, [5, 6])

A * v                             # (17, 39)
v * A                             # (23, 34)

v.row()                           # 1-by-2 matrix
v.column()                        # 2-by-1 matrix
v.dot_product(v)                  # 61
v.outer_product(v)                # 2-by-2 matrix
list(v)                           # [5, 6]
```

## Common Mistakes

- Specify the coefficient domain explicitly.
- Flat matrix input is filled in row-major order.
- Sage indexing starts at zero.
- `A * v` treats v as a column vector.
- `v * A` treats v as a row vector.
- `A.augment(B)` requires equal row counts.
- `A.stack(B)` requires equal column counts.

## Related Topics

- [Matrix Operations and Echelon Form](matrix-operations.md)
- [Solving Linear Systems](linear-systems.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)

## Official References

- [Matrix Constructor](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/constructor.html)
- [Matrix Space](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix_space.html)
- [Vector Elements](https://doc.sagemath.org/html/en/reference/modules/sage/modules/free_module_element.html)
