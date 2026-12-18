# Input and Output

Text streams encode and decode characters. Binary streams preserve octets. Use context managers to scope resource lifetime and explicit encodings to make file processing portable.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `open(path, mode='r', encoding=None, newline=None)` | Open a stream. Modes `r`, `w`, `a`, `x` read, truncate/write, append, or create exclusively. `b` selects binary mode and `+` permits updating. |
| `with open(...) as f` | Close the stream when the block exits, even after an exception. |
| `f.read(size=-1), f.readline(), for line in f` | Read all or a limited quantity, read one line, or stream lines. |
| `f.write(data), f.writelines(lines)` | Write text or bytes. `write` returns the number of units written and `writelines` adds no newlines. |
| `f.seek(offset, whence=0), f.tell()` | Reposition and report the position. Text seek offsets are restricted. |
| `print(*objects, sep=' ', end='\n', file=None, flush=False)` | Convert objects to text and write to a stream. |
| `f'{value:spec}'`, `f'{value!r}'` | Format an expression using the format specification mini-language or insert its `repr` representation. |
| `input(prompt)` | Read one line from standard input as text with the terminal newline removed. Raises `EOFError` at end of input. |

## Examples

```python
from pathlib import Path
from tempfile import TemporaryDirectory

assert f"{255:08x}" == "000000ff"
assert f"{3.14159:.3f}" == "3.142"
assert f"{'abc'!r}" == "'abc'"

with TemporaryDirectory() as directory:
    path = Path(directory) / "records.txt"
    with open(path, "w", encoding="utf-8") as stream:
        print("alpha", "β", sep=",", file=stream)
    with open(path, "r", encoding="utf-8") as stream:
        assert stream.readline().strip() == "alpha,β"
        assert stream.read() == ""
    with open(path, "rb") as stream:
        data = stream.read()
        assert data.decode("utf-8").splitlines() == ["alpha,β"]
        stream.seek(0)
        assert stream.read(5) == b"alpha"
```

## Common Mistakes

- Mode `w` truncates existing files immediately. Use `x` for exclusive creation or `a` for appended records.
- Do not pass an encoding in binary mode. Text mode can translate line endings. Use binary mode when byte offsets matter.
- Reads can return fewer units at EOF. Iterate large files or read chunks instead of loading them all.
- Use `newline=''` or the protocol-specific line-ending behavior when processing structured text with explicit newline requirements.

## Related Topics

- [Strings and Bytes](strings-and-bytes.md)
- [pathlib](../standard-library/filesystem/pathlib.md)
- [io](../standard-library/filesystem/io.md)
- [sys](../standard-library/system-and-cli/sys.md)

## References

- [open and print](https://docs.python.org/3.12/library/functions.html#open)
- [Input and output](https://docs.python.org/3.12/tutorial/inputoutput.html)
