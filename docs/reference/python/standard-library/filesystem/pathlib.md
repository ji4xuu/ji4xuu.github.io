# pathlib

`pathlib.Path` represents filesystem paths as objects with composition, metadata, traversal, and file I/O methods. Paths implement the filesystem-path protocol and can be passed to `open` and many `os` functions.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `Path(*parts), path / name` | Construct or join path components. |
| `path.name, stem, suffix, suffixes, parent` | Read structural path components without opening the filesystem. |
| `path.with_suffix(suffix), with_name(name)` | Return a path with a replaced suffix or final name. |
| `path.resolve(strict=False), path.absolute()` | Return resolved or absolute paths. Resolution follows symlinks. |
| `path.exists(), is_file(), is_dir(), stat()` | Inspect filesystem state. |
| `path.iterdir(), glob(pattern), rglob(pattern)` | Iterate immediate children or matching paths. |
| `path.read_text(encoding=...), read_bytes()` | Read an entire file as text or bytes. |
| `path.write_text(text,encoding=...), write_bytes(data)` | Write an entire file. Return the number of units written. |
| `path.mkdir(parents=False,exist_ok=False), path.open(mode='r')` | Create directories or open a stream. |

## Examples

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    root = Path(directory)
    records = root / "records"
    records.mkdir()
    path = records / "sample.tar.gz"
    assert path.name == "sample.tar.gz"
    assert path.suffixes == [".tar", ".gz"]
    path.write_bytes(b"abc")
    assert path.read_bytes() == b"abc"
    assert list(records.glob("*.gz")) == [path]
    text = root / "sample.txt"
    text.write_text("café", encoding="utf-8")
    assert text.read_text(encoding="utf-8") == "café"
```

## Common Mistakes

- Joining an absolute path can discard the earlier base path. A path is not automatically constrained to its parent directory.
- `write_text` and `write_bytes` overwrite existing files. Whole-file methods are convenient for small inputs. Stream large files.
- `resolve` touches filesystem state. `PurePath` and path components provide lexical operations without file I/O.
- Existence checks are snapshots and do not guarantee an immediately following open will succeed. Handle `OSError`.

## Related Topics

- [os](os.md)
- [Input and Output](../../core/input-and-output.md)
- [io](io.md)

## References

- [pathlib — Python documentation](https://docs.python.org/3.12/library/pathlib.html)
