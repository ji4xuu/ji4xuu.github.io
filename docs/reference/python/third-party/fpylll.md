# fpylll

fpylll provides integer lattice basis types and reduction routines backed by fplll. Install `fpylll`. Some installations also need `cysignals` and native numerical dependencies. Here a basis matrix represents basis vectors as rows.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `IntegerMatrix(rows,cols)` | Allocate an integer matrix with the requested dimensions. |
| `IntegerMatrix.from_matrix(sequence)` | Construct from a rectangular collection of integer rows. |
| `B.nrows, B.ncols, B[i,j]` | Inspect dimensions or access an exact integer entry. |
| `B[i,j] = n` | Replace one entry with an integer. |
| `IntegerMatrix(B)` | Construct a separate copy of a matrix. |
| `LLL.reduction(B,delta=0.99,eta=0.51)` | Reduce the basis in place and return the matrix. |
| `GSO.Mat(B), M.update_gso(), M.get_r(i,j)` | Construct Gram–Schmidt data, update it, and read an approximate coefficient. |

## Examples

```python
from fpylll import IntegerMatrix, LLL, GSO

B = IntegerMatrix.from_matrix([[4, 1], [3, 1]])
original = IntegerMatrix(B)

def det2(matrix):
    return matrix[0, 0] * matrix[1, 1] - matrix[0, 1] * matrix[1, 0]

LLL.reduction(B)
assert B.nrows == B.ncols == 2
assert abs(det2(B)) == abs(det2(original)) == 1

gso = GSO.Mat(B)
gso.update_gso()
assert gso.get_r(0, 0) > 0
```

## Common Mistakes

- LLL modifies the input matrix. Preserve a copy if the original coordinates are needed.
- Rows are basis vectors. Transposing a matrix changes the represented lattice unless the surrounding mathematical convention accounts for it.
- Equivalent reduced bases can differ in order and signs. Avoid asserting one exact basis when an invariant suffices.
- GSO values use floating-point computation with configurable precision. Matrix entries themselves are exact integers. Dependent rows need special care.

## Related Topics

- [NumPy](numpy.md)
- [SymPy](sympy.md)
- [gmpy2](gmpy2.md)

## References

- [fpylll module reference](https://fpylll.readthedocs.io/en/latest/modules.html)
- [fpylll project](https://github.com/fplll/fpylll)
