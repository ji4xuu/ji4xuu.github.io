# NumPy

NumPy provides homogeneous n-dimensional arrays (`ndarray`), vectorized arithmetic and numerical linear algebra. Install the `numpy` package and import it as `np`.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `np.array(data,dtype=None), np.asarray(data,dtype=None)` | Construct an array. `asarray` can reuse a compatible existing array. |
| `np.zeros(shape,dtype=float), np.ones(shape), np.eye(n)` | Create initialized arrays and identity matrices. |
| `np.arange(start,stop,step), np.linspace(start,stop,num)` | Generate numeric sequences with step size or sample count. |
| `a.shape, a.ndim, a.dtype, a.size` | Inspect axes, data type and element count. |
| `a.reshape(shape), a.T, a.astype(dtype)` | Reshape, transpose or convert element type. |
| `a[i,j], a[:,j], a[mask]` | Select a scalar, slice along an axis or perform Boolean indexing. |
| `a + b, a * b, a @ b` | Broadcasted elementwise addition and multiplication, or matrix multiplication. |
| `np.sum(a,axis=None), np.linalg.solve(A,b)` | Aggregate over selected axes or solve a full-rank square linear system numerically. |
| `np.linalg.det(A), np.allclose(a,b)` | Numerical determinant and tolerance-based array comparison. |
| `np.random.default_rng(seed), rng.integers(low,high,size)` | Create independent numerical random generator and sample integers. |

## Examples

```python
import numpy as np

a = np.array([[1, 2], [3, 4]], dtype=np.int64)
assert a.shape == (2, 2)
assert a.ndim == 2 and a.dtype == np.dtype("int64")
assert np.array_equal(a + np.array([10, 20]), [[11, 22], [13, 24]])
assert np.array_equal(a.sum(axis=0), [4, 6])
assert np.array_equal(a[:, 1], [2, 4])
assert np.array_equal(a * a, [[1, 4], [9, 16]])
assert np.array_equal(a @ a, [[7, 10], [15, 22]])
assert np.zeros((2, 3)).shape == (2, 3)
```

```python
import numpy as np

a = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 7.0])
x = np.linalg.solve(a, b)
assert np.allclose(a @ x, b)
assert np.isclose(np.linalg.det(a), 5.0)

rng = np.random.default_rng(1)
samples = rng.integers(0, 10, size=(2, 3))
assert samples.shape == (2, 3)
assert np.all((samples >= 0) & (samples < 10))
```

## Common Mistakes

- Fixed-width integer dtypes can overflow. Use Python integers or an exact-arithmetic library when unbounded arithmetic matters.
- Basic slicing can create views that share data. Advanced indexing and Boolean indexing create copies. Use `.copy()` to isolate changes.
- `*` multiplies elements, `@` performs matrix multiplication. Broadcasting aligns trailing dimensions, which must match or equal one.
- `np.linalg.solve` uses numerical arithmetic and requires a nonsingular square matrix. Use `allclose` for floating-point comparisons. Prefer SymPy for exact symbolic systems.

## Related Topics

- [Arithmetic and Bitwise Operations](../core/arithmetic-and-bitwise.md)
- [math](../standard-library/mathematics/math.md)
- [SymPy](sympy.md)

## References

- [NumPy reference](https://numpy.org/doc/stable/reference/)
- [Array creation](https://numpy.org/doc/stable/reference/routines.array-creation.html)
- [Linear algebra](https://numpy.org/doc/stable/reference/routines.linalg.html)
