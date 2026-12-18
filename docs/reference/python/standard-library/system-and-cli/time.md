# time

`time` provides clocks, elapsed-time measurement and conversions involving epoch timestamps. Choose a clock based on whether calendar time, monotonic duration, or CPU time is required.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `time.time(), time.time_ns()` | Wall-clock time since the platform epoch, in seconds or integer nanoseconds. |
| `time.monotonic(), monotonic_ns()` | Nondecreasing clock for durations and deadlines. |
| `time.perf_counter(), perf_counter_ns()` | High-resolution clock for measuring elapsed time. |
| `time.process_time(), thread_time()` | CPU time used by the process or current thread. |
| `time.sleep(seconds)` | Suspend the calling thread for approximately the requested interval. |
| `time.gmtime(seconds), localtime(seconds)` | Convert an epoch timestamp to a UTC or local struct_time. |
| `time.strftime(format,t), strptime(text,format)` | Format or parse a structured time value. |

## Examples

```python
import time

start = time.perf_counter_ns()
total = sum(range(1000))
elapsed_ns = time.perf_counter_ns() - start
assert total == 499500 and elapsed_ns >= 0
assert time.strftime("%Y-%m-%d", time.gmtime(0)) == "1970-01-01"
assert time.strptime("2026-12-18", "%Y-%m-%d").tm_year == 2026

deadline = time.monotonic() + 1.0
remaining = max(0.0, deadline - time.monotonic())
assert 0.0 <= remaining <= 1.0
```

## Common Mistakes

- Wall-clock timestamps can jump when system time is adjusted. Use a monotonic clock for deadlines and elapsed time.
- Nanosecond return types avoid float rounding, but actual clock resolution may be coarser.
- `sleep` does not guarantee exact wake-up time because scheduling can cause delays.
- For calendar arithmetic and timezone-aware datetimes, use the `datetime` standard-library module.

## Related Topics

- [concurrent.futures](../concurrency/concurrent-futures.md)
- [threading](../concurrency/threading.md)
- [tqdm](../../third-party/tqdm.md)

## References

- [time — Python documentation](https://docs.python.org/3.12/library/time.html)
