# Kernels and Vector Spaces

Vector spaces describe linear combinations over a field. Kernel computations return spaces of vectors that satisfy a homogeneous equation. Sage supports both right and left kernels, so pay attention to the side of matrix multiplication.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `VectorSpace(K,n), V(entries)` | Create an ambient space over a field and construct a vector in it. |
| `V.dimension(), V.degree(), V.base_ring()` | Inspect dimension, ambient coordinate length, and base field. |
| `V.subspace(vectors), V.basis(), V.basis_matrix()` | Construct a subspace or inspect its basis. |
| `v in W, W.coordinate_vector(v)` | Test membership or obtain coordinates relative to the basis. |
| `W.intersection(U), W + U` | Compute the intersection or sum of subspaces. |
| `A.right_kernel(), A.right_kernel_matrix()` | Return the space of x with A*x == 0, or a matrix whose rows form its basis. |
| `A.left_kernel(), A.kernel()` | Return the space of x with x*A == 0. `kernel()` is the left-kernel convention. |
| `A.row_space(), A.column_space()` | Get the row and column spaces over a supported field. |
| `FreeModule(ZZ,n), M.submodule(vectors)` | Construct an integer free module and its generated submodule. |

## Examples

Inspect left and right kernels of a rectangular matrix.

```python
from sage.all import QQ, matrix, vector, zero_matrix

A = matrix(QQ, [[1, 2, 3], [0, 1, 1]])
K = A.right_kernel()
assert K.dimension() == 1 and K.degree() == 3
assert A*K.basis()[0] == vector(QQ, [0, 0])
N = A.right_kernel_matrix()
assert A*N.transpose() == zero_matrix(QQ, 2, 1)
assert A.left_kernel().dimension() == 0
assert A.kernel() == A.left_kernel()
assert A.row_space().dimension() == A.column_space().dimension() == 2
```

Create subspaces, combine them and recover basis coordinates.

```python
from sage.all import QQ, VectorSpace, vector

V = VectorSpace(QQ, 3)
W = V.subspace([V([1, 0, 0]), V([0, 1, 0])])
U = V.subspace([V([0, 1, 0]), V([0, 0, 1])])
assert W.dimension() == 2 and W.degree() == 3
assert (W + U) == V
assert W.intersection(U).dimension() == 1
v = V([3, 4, 0])
assert v in W
coords = W.coordinate_vector(v)
assert coords * W.basis_matrix() == v
```

## Explanation

The rank-nullity theorem over a field gives `A.right_kernel().dimension() == A.ncols() - A.rank()`. For the left kernel, use the row count.
Sage commonly displays vectors as rows in basis matrices. To multiply a matrix by a matrix of right-kernel basis rows, transpose the basis matrix first.

## Common Mistakes

- `A.kernel()` means the left kernel in Sage. Prefer the explicit `.right_kernel()` or `.left_kernel()` name in reference code.
- A subspace dimension is the number of independent basis vectors. Its degree is the number of coordinates in the ambient space.
- Integer submodule membership is stricter than membership in a rational span. Use `FreeModule` or lattice operations when integral combinations matter.
- Coordinate calculations depend on the chosen basis, which may be normalized by the subspace constructor.

## Related Topics

- [Solving Linear Systems](linear-systems.md)
- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Integer Lattices and Basis Operations](../lattices/integer-lattices.md)

## Official References

- [Free modules and vector spaces](https://doc.sagemath.org/html/en/reference/modules/sage/modules/free_module.html)
- [Matrix kernel methods](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
