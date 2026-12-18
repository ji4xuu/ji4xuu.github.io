# concurrent.futures

The executor interface schedules independent callables and exposes results through futures. Thread pools are useful for overlapping blocking I/O. Process pools can distribute CPU-bound Python work.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `ThreadPoolExecutor(max_workers=...), ProcessPoolExecutor(max_workers=...)` | Create worker pools with a shared scheduling interface. |
| `executor.submit(fn,*args,**kwargs)` | Schedule a call and return a Future. |
| `executor.map(fn,*iterables,timeout=None,chunksize=1)` | Return an iterator of results in input order. Process pools can batch jobs. |
| `future.result(timeout=None), future.exception(timeout=None)` | Retrieve the result or raised error, waiting if necessary. |
| `future.cancel(), done(), cancelled()` | Attempt cancellation or query execution state. |
| `as_completed(futures,timeout=None)` | Yield completed futures as they finish. |
| `wait(futures,timeout=None,return_when=ALL_COMPLETED)` | Return done and not-done sets. |

## Examples

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

def square(n):
    return n * n

with ThreadPoolExecutor(max_workers=2) as executor:
    ordered = list(executor.map(square, [1, 2, 3]))
    jobs = {executor.submit(square, n): n for n in [4, 5, 6]}
    results = {jobs[future]: future.result() for future in as_completed(jobs)}
assert ordered == [1, 4, 9]
assert results == {4: 16, 5: 25, 6: 36}
```

## Common Mistakes

- Worker exceptions are raised when retrieving results. Inspect futures rather than ignoring them.
- Waiting inside a task for another future in the same saturated executor can deadlock.
- In conventional GIL-enabled CPython, pure Python CPU-bound threads may not scale across cores. Process pools add serialization and startup costs.
- Process pool targets and arguments must be serializable, and the main module must be importable. See multiprocessing.

## Related Topics

- [multiprocessing](multiprocessing.md)
- [threading](threading.md)
- [time](../system-and-cli/time.md)

## References

- [concurrent.futures — Python documentation](https://docs.python.org/3.12/library/concurrent.futures.html)
