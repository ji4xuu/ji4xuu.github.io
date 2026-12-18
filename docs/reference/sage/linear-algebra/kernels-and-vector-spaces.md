# Kernels and Vector Spaces

Sage supports vector spaces, subspaces, and both left and right matrix kernels.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `VectorSpace(K, n)` | n-dimensional vector space over K. |
| `V(entries)` | Construct a vector in V. |
| `V.dimension(), V.degree()` | Dimension and ambient coordinate length. |
| `V.basis(), V.basis_matrix()` | Basis vectors or basis matrix. |
| `V.subspace(vectors)` | Subspace spanned by given vectors. |
| `W.intersection(U), W + U` | Intersection or sum of subspaces. |
| `v in W` | Test subspace membership. |
| `W.coordinate_vector(v)` | Coordinates relative to the basis. |
| `A.right_kernel()` | Space satisfying A*x = 0. |
| `A.left_kernel(), A.kernel()` | Space satisfying x*A = 0. |
| `A.right_kernel_matrix()` | Right-kernel basis stored as rows. |
| `A.left_kernel_matrix()` | Left-kernel basis stored as rows. |
| `A.row_space(), A.column_space()` | Row and column spaces. |
| `FreeModule(ZZ, n)` | Integer free module. |

## Right and Left Kernels

```python
from sage.all import *

A = matrix(QQ, [[1, 2, 3],
                [0, 1, 1]])

K = A.right_kernel()
L = A.left_kernel()

K.dimension()                     # 1
K.degree()                        # 3
L.dimension()                     # 0

K.basis()                         # Basis vectors
K.basis_matrix()                  # Basis stored as rows

v = K.basis()[0]
A * v                             # (0, 0)

N = A.right_kernel_matrix()
assert A * N.transpose() == zero_matrix(QQ, 2, 1)

A.kernel() == A.left_kernel()     # True

assert K.dimension() == A.ncols() - A.rank()
assert L.dimension() == A.nrows() - A.rank()
```

## Vector Spaces and Subspaces

```python
from sage.all import *

V = VectorSpace(QQ, 3)

W = V.subspace([[1, 0, 0],
                [0, 1, 0]])

U = V.subspace([[0, 1, 0],
                [0, 0, 1]])

W.dimension()                     # 2
W.degree()                        # 3

W + U                             # Full ambient space
W.intersection(U)                 # One-dimensional subspace

v = V([3, 4, 0])
v in W                            # True

c = W.coordinate_vector(v)
assert c * W.basis_matrix() == v
```

## Common Mistakes

- `A.kernel()` means the left kernel, not the right kernel.
- Right-kernel basis matrices store their basis vectors as rows.
- For a right-kernel basis matrix N, use `A * N.transpose()`.
- For a left-kernel basis matrix N, use `N * A`.
- Dimension means the number of basis vectors; degree means the ambient coordinate length.
- Integer submodules and rational vector spaces are different objects.

## Related Topics

- [Solving Linear Systems](linear-systems.md)
- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Integer Lattices and Basis Operations](../lattices/integer-lattices.md)

## Official References

- [Free Modules and Vector Spaces](https://doc.sagemath.org/html/en/reference/modules/sage/modules/free_module.html)
- [Matrix Kernel Methods](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
