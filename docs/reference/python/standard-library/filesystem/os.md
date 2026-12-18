# os

`os` exposes portable interfaces to the operating system, environment, paths, filesystem enumeration and process information.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `os.environ, os.getenv(key,default=None)` | Environment mapping and lookup with fallback. |
| `os.getcwd(), os.chdir(path)` | Return or change the current working directory. |
| `os.path.join(*paths), os.path.basename(path), dirname(path)` | Compose and split paths using platform conventions. |
| `os.path.exists(path), isfile(path), isdir(path)` | Test path existence and type. |
| `os.listdir(path='.'), os.scandir(path='.')` | List names or iterate DirEntry objects with optional metadata. |
| `os.walk(top,topdown=True,followlinks=False)` | Yield `(directory, subdirectory_names, filenames)` tuples. |
| `os.makedirs(path,exist_ok=False), os.stat(path)` | Create parent directories or retrieve metadata. |
| `os.urandom(n)` | Return `n` bytes supplied by the OS random source. |

## Examples

```python
import os
from tempfile import TemporaryDirectory

with TemporaryDirectory() as root:
    subdir = os.path.join(root, "data")
    os.makedirs(subdir)
    filename = os.path.join(subdir, "sample.txt")
    with open(filename, "wb") as stream:
        stream.write(b"abc")
    assert os.path.isfile(filename)
    assert os.stat(filename).st_size == 3
    names = [name for _, _, files in os.walk(root) for name in files]
    assert names == ["sample.txt"]
assert len(os.urandom(16)) == 16
```

## Common Mistakes

- `os.listdir` and `os.walk` ordering depends on the filesystem. Sort when stable traversal is required.
- Absolute components can replace previous components in `os.path.join` rather than extending them.
- Changing the current working directory affects the entire process. Prefer explicit paths, especially with concurrency.
- `os.environ` values are text. Avoid relying on implicit environment-variable conversion to numbers. Use `pathlib` for convenient path objects.

## Related Topics

- [pathlib](pathlib.md)
- [Input and Output](../../core/input-and-output.md)
- [secrets](../randomness/secrets.md)
- [subprocess](../system-and-cli/subprocess.md)

## References

- [os — Python documentation](https://docs.python.org/3.12/library/os.html)
