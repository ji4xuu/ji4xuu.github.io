# threading

Threads share process memory. Use synchronization primitives to coordinate access to multi-step shared-state operations and to signal completion.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Thread(target=fn,args=(),kwargs=None,daemon=None)` | Create a thread that calls a function. |
| `thread.start(), join(timeout=None), is_alive()` | Start, wait, and inspect the running state. |
| `threading.Lock(), RLock()` | Create a mutual-exclusion lock or reentrant lock. |
| `with lock:` | Acquire and release a lock around a critical section. |
| `threading.Event(), event.set(), event.wait(timeout=None)` | Create, signal and wait on an event. Wait returns a truth value. |
| `threading.Semaphore(value=1)` | Bound concurrent access to a limited resource. |

## Examples

```python
from threading import Lock, Thread

lock = Lock()
counts = {"total": 0}

def increment(count):
    for _ in range(count):
        with lock:
            counts["total"] += 1

workers = [Thread(target=increment, args=(1000,)) for _ in range(3)]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
assert counts["total"] == 3000
```

## Common Mistakes

- The GIL in traditional CPython does not guarantee atomicity of a multi-step operation. Protect shared mutable state with explicit synchronization.
- A thread can be started only once. `join` returns `None` even on timeout. Check `is_alive()` to detect that case.
- Daemon threads may be stopped at interpreter shutdown without cleanup. Join workers that own resources.
- Worker exceptions do not automatically propagate through `join`. Executors provide a result interface with error propagation.

## Related Topics

- [concurrent.futures](concurrent-futures.md)
- [multiprocessing](multiprocessing.md)
- [time](../system-and-cli/time.md)

## References

- [threading — Python documentation](https://docs.python.org/3.12/library/threading.html)
