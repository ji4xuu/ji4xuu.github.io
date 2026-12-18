# tqdm

tqdm adds progress reporting to iterables and tasks without changing their results. Install `tqdm` and use it for long-running loops, streaming reads, and batch computations.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `tqdm(iterable,total=None,desc=None,unit='it')` | Wrap an iterable and report progress. Sized iterables supply length automatically. |
| `tqdm(total=n), bar.update(delta=1)` | Manually track increments against a total. |
| `bar.set_description(text), bar.set_postfix(**kwargs)` | Update status fields shown in the progress bar. |
| `bar.close(), with tqdm(...) as bar` | Close a progress display explicitly or through a context manager. |
| `tqdm.write(message)` | Write a line without interrupting active bar display. |
| `disable=True, mininterval=..., leave=False` | Disable display, limit redraw frequency, or remove completed bars. |

## Examples

```python
from tqdm import tqdm

values = [n * n for n in tqdm(range(5), desc="squares", disable=True)]
assert values == [0, 1, 4, 9, 16]

chunks = [b"abc", b"de"]
with tqdm(total=5, unit="B", disable=False) as bar:
    result = bytearray()
    for chunk in chunks:
        result.extend(chunk)
        bar.update(len(chunk))
assert bytes(result) == b"abcde"
```

## Common Mistakes

- `update(n)` adds a delta, rather than assigning the current count.
- Wrapping an iterator does not make it reusable. Pass a total explicitly when the input size is known but the iterable has no length.
- Excessive display updates can hurt throughput. Allow redraw throttling and disable progress when machine-readable output is required.
- For notebooks, `tqdm.auto` can select a compatible interface when dependencies are present.

## Related Topics

- [Control Flow and Iteration](../core/control-flow-and-iteration.md)
- [Comprehensions and Generators](../core/comprehensions-and-generators.md)
- [time](../standard-library/system-and-cli/time.md)

## References

- [tqdm API](https://tqdm.github.io/docs/tqdm/)
- [tqdm project examples](https://github.com/tqdm/tqdm)
