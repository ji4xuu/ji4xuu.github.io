# Solving Linear Systems

Sage solves linear systems directly over exact coefficient fields.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `A.solve_right(b)` | Solve A*x = b. |
| `A.solve_left(b)` | Solve x*A = b. |
| `A.solve_right(B)` | Solve A*X = B for multiple right-hand sides. |
| `A.solve_left(B)` | Solve X*A = B for multiple right-hand sides. |
| `A.solve_right(b, check=True)` | Solve with consistency checking. |
| `A.augment(b.column())` | Construct the augmented matrix [A\|b]. |
| `A.right_kernel()` | Homogeneous solution space of A*x = 0. |
| `A.rank()` | Rank of the coefficient matrix. |

## Square Linear Systems

```python
from sage.all import *

A = matrix(QQ, [[2, 1],
                [1, 3]])

b = vector(QQ, [5, 7])

x = A.solve_right(b)              # (8/5, 9/5)
assert A * x == b

# Left-sided equation
b = vector(QQ, [4, 1])
x = A.solve_left(b)               # (11/5, -2/5)
assert x * A == b
```

## Multiple Right-Hand Sides

```python
B = matrix(QQ, [[5, 2],
                [7, 1]])

X = A.solve_right(B)
assert A * X == B
```

## Rectangular Linear Systems

```python
from sage.all import *

F = GF(7)

A = matrix(F, [[1, 2, 3],
               [0, 1, 1]])

b = vector(F, [1, 4])

x = A.solve_right(b)
assert A * x == b

# Homogeneous solution space
K = A.right_kernel()
K.dimension()                     # 1
```

## Consistency and Uniqueness

For a matrix A over a field:

```python
# Is the system consistent?
consistent = A.rank() == A.augment(b.column()).rank()

# Is the solution unique, assuming consistency?
unique = A.rank() == A.ncols()
```

A consistent system has solution set:

$$x = x_0 + v,\qquad v \in \ker(A)$$

Here, x0 is one particular solution and the kernel is the right kernel.

## Common Mistakes

- `solve_right()` solves A*x = b.
- `solve_left()` solves x*A = b.
- A singular or rectangular system may have multiple solutions.
- `solve_right()` returns one solution, not the complete solution space.
- Inconsistent exact systems may raise `ValueError`.
- Solving over ZZ can produce rational solutions; integer solvability is a separate problem.
- Prefer direct solving over explicitly computing a matrix inverse.

## Related Topics

- [Matrix and Vector Construction](matrices-and-vectors.md)
- [Matrix Operations and Echelon Form](matrix-operations.md)
- [Kernels and Vector Spaces](kernels-and-vector-spaces.md)

## Official References

- [Sage Matrix Methods](https://doc.sagemath.org/html/en/reference/matrices/sage/matrix/matrix2.html)
- [Linear Algebra Constructions](https://doc.sagemath.org/html/en/constructions/linear_algebra.html)
