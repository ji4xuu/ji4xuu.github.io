# tqdm

tqdm provides progress bars for iterables and long-running tasks.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `tqdm(iterable)` | Wrap an iterable with a progress bar. |
| `trange(n), trange(a,b)` | Shortcut for tqdm(range(...)). |
| `tqdm(iterable, total=n)` | Specify total iterations explicitly. |
| `tqdm(iterable, desc="Processing")` | Set progress description. |
| `tqdm(total=n)` | Create a manually controlled progress bar. |
| `bar.update(n)` | Increment progress by n. |
| `bar.set_description(text)` | Change the description. |
| `bar.set_postfix(**kwargs)` | Display additional statistics. |
| `bar.close()` | Close the progress bar. |
| `tqdm.write(message)` | Print without disrupting progress bars. |
| `leave=False` | Remove the progress bar when finished. |
| `disable=True` | Disable progress display. |
| `mininterval=0.5` | Minimum interval between display refreshes. |

## Basic Usage

```python
from tqdm import tqdm, trange

for i in tqdm(range(100), desc="Processing"):
    value = i**2

# Equivalent shortcut
for i in trange(100):
    value = i**2

# List comprehension
values = [i**2 for i in tqdm(range(100))]
```

## Enumerate and Nested Loops

```python
items = ["a", "b", "c"]

for i, item in enumerate(tqdm(items)):
    pass

for i in trange(10, desc="Outer"):
    for j in trange(20, desc="Inner", leave=False):
        pass
```

## Dynamic Description and Statistics

```python
bar = tqdm(range(100))

for i in bar:
    value = i**2
    bar.set_postfix(value=value)

bar.close()
```

## Manual Progress

```python
from tqdm import tqdm

chunks = [b"abc", b"de"]

with tqdm(total=5, unit="B", unit_scale=True) as bar:
    for chunk in chunks:
        bar.update(len(chunk))
```

## Printing During Progress

```python
for i in trange(100):
    if i % 20 == 0:
        tqdm.write(f"Reached {i}")
```

## Common Mistakes

- `update(n)` increments progress rather than setting its absolute value.
- Prefer `enumerate(tqdm(items))` over `tqdm(enumerate(items))` for automatic total detection.
- For iterables without a known length, provide `total` explicitly when available.
- Use `tqdm.write()` instead of `print()` when progress bars are active.
- Frequent `set_postfix()` calls may reduce throughput.
- Use `disable=True` when progress reporting is unnecessary.

## Related Topics

- [Control Flow and Iteration](../core/control-flow-and-iteration.md)
- [Comprehensions and Generators](../core/comprehensions-and-generators.md)

## References

- [tqdm API](https://tqdm.github.io/docs/tqdm/)
- [tqdm GitHub](https://github.com/tqdm/tqdm)
