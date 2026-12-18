# sys

`sys` exposes interpreter state, command-line arguments, process exit conventions, and standard streams.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `sys.argv` | List of argument strings, with the script name conventionally at index zero. |
| `sys.stdin, sys.stdout, sys.stderr` | Standard text streams. Their `.buffer` attributes usually expose binary streams. |
| `sys.exit(code=0)` | Raise `SystemExit`. Nonzero integer codes conventionally signal failure. |
| `sys.executable, sys.version_info` | Interpreter executable path and structured version tuple. |
| `sys.path` | Mutable module search path. |
| `sys.byteorder` | Host byte order, either `'little'` or `'big'`. |
| `sys.getsizeof(obj), sys.getrecursionlimit()` | Shallow object size in bytes and interpreter recursion limit. |

## Examples

```python
import sys

assert isinstance(sys.argv, list)
assert sys.version_info >= (3, 10)
assert sys.byteorder in {"little", "big"}
sys.stdout.write("reference output\n")
print("diagnostic", file=sys.stderr)

if sys.executable:
    assert isinstance(sys.executable, str)
```

## Common Mistakes

- Arguments are strings. Use `argparse` for validation rather than hand-parsing complex options.
- Standard streams may be replaced by file-like objects without `.buffer`. Prefer an explicit output stream for reusable functions.
- `getsizeof` does not include the sizes of referred-to objects, and object sizes are implementation-dependent.
- `sys.exit` raises an exception and can be caught. Use it at a program entry point.

## Related Topics

- [argparse](argparse.md)
- [Input and Output](../../core/input-and-output.md)
- [subprocess](subprocess.md)

## References

- [sys — Python documentation](https://docs.python.org/3.12/library/sys.html)
