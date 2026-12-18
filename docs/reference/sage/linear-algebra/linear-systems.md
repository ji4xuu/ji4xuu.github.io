# Solving Linear Systems

Sage solves linear equations over exact coefficient fields directly. Choose whether the unknown multiplies the matrix from the right or left, and verify the equation in the intended domain.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `A.solve_right(b)` | Find x satisfying A*x == b. A vector right-hand side produces a vector. |
| `A.solve_left(b)` | Find x satisfying x*A == b. |
| `A.solve_right(B)` | Solve A*X == B for a matrix of right-hand sides. |
| `A.solve_right(b, check=True)` | Request a solution with consistency checking enabled. |
| `A.augment(b.column()).rank()` | Inspect the rank of the augmented matrix for a vector RHS. |
| `A.right_kernel()` | Find homogeneous solutions of A*x == 0. |
| `A.left_kernel()` | Find homogeneous solutions of x*A == 0. |

## Examples

Solve a square exact system without explicitly constructing an inverse.

```python
from sage.all import QQ, matrix, vector

A = matrix(QQ, [[2, 1], [1, 3]])
b = vector(QQ, [5, 7])
x = A.solve_right(b)
assert x == vector(QQ, [QQ(8)/5, QQ(9)/5])
assert A*x == b

row = vector(QQ, [4, 1])
y = A.solve_left(row)
assert y*A == row

B = matrix(QQ, [[5, 2], [7, 1]])
X = A.solve_right(B)
assert A*X == B
```

Solve a rectangular consistent system over a finite field.

```python
from sage.all import GF, matrix, vector

K = GF(7)
A = matrix(K, [[1, 2, 3], [0, 1, 1]])
b = vector(K, [1, 4])
particular = A.solve_right(b)
assert A*particular == b
kernel = A.right_kernel()
assert kernel.dimension() == A.ncols() - A.rank()
alternative = particular + kernel.basis()[0]
assert alternative != particular
assert A*alternative == b
```

## Explanation

For a linear map over a field, consistency of $Ax=b$ is equivalent to equality of the ranks of $A$ and its augmented matrix $[A\mid b]$. If consistent, a particular solution plus any vector in the right kernel gives another solution.
A system over the integers can have rational solutions that do not lie in `ZZ`. Integer solvability is a stricter question than ordinary linear solvability over `QQ`.

## Common Mistakes

- Use `solve_right` for the equation `A*x=b` and `solve_left` for `x*A=b`. Swapping directions changes the dimensions required of the right-hand side.
- A rectangular or singular system may have many solutions. `solve_right` returns one solution when supported, so verify the equation rather than expecting a particular free-variable assignment.
- An inconsistent system raises an error when checking is enabled. Handle it explicitly if inconsistency is an expected mathematical outcome.
- Do not solve a system by numerical inversion when exact linear algebra or direct solving is appropriate.

## Related Topics

- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Matrix Operations and Echelon Form](matrix-operations.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)

## Official References

- [Sage matrix methods including solve_right](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
- [Linear algebra constructions](https://doc.sagemath.org/html/en/constructions/linear_algebra.html)
