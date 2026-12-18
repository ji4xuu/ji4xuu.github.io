# multiprocessing

`multiprocessing` creates independent Python processes and provides pools, interprocess communication and synchronization. Separate processes can run CPU-bound Python tasks on different cores.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `multiprocessing.get_context(method)` | Return a context selecting `spawn`, `fork`, or another available start method. |
| `ctx.Process(target=fn,args=(),kwargs={})` | Create a child process. Call `start` and `join` to manage it. |
| `process.exitcode` | Inspect child completion status after termination. |
| `ctx.Pool(processes=None)` | Create a pool with `map`, `imap`, and `apply_async` operations. |
| `pool.map(fn,iterable,chunksize=None)` | Return a list of ordered task results. |
| `ctx.Queue(), queue.put(x), queue.get(timeout=...)` | Transfer serialized objects through a process-safe queue. |
| `ctx.Value(typecode,value), ctx.Array(typecode,sequence)` | Create shared-memory objects with optional locking. |

## Examples

```python
import multiprocessing as mp

def square(n):
    return n * n

def main():
    ctx = mp.get_context("spawn")
    with ctx.Pool(processes=2) as pool:
        assert pool.map(square, [2, 3, 4]) == [4, 9, 16]

if __name__ == "__main__":
    main()
```

## Common Mistakes

- Run spawn examples as a Python file. The main guard prevents unintended recursive process creation, and worker functions should be defined at module level.
- Process arguments and outputs are generally serialized. A normal list in one process is not automatically shared with other processes.
- `fork` has platform and threading constraints, and defaults vary by Python version. Explicitly choose a suitable available context.
- Pool startup and interprocess communication have costs. Batch tiny tasks and ensure pools are closed when work is complete.

## Related Topics

- [concurrent.futures](concurrent-futures.md)
- [threading](threading.md)
- [Functions and Arguments](../../core/functions-and-arguments.md)

## References

- [multiprocessing — Python documentation](https://docs.python.org/3.12/library/multiprocessing.html)
