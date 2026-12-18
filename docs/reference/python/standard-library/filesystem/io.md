# io

The `io` module defines stream abstractions and in-memory streams. `BytesIO` handles bytes, `StringIO` handles text, and buffering wrappers adapt lower-level streams.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `io.BytesIO(initial_bytes=b'')` | Create a seekable in-memory binary file. |
| `io.StringIO(initial_value='')` | Create a seekable in-memory text file. |
| `stream.read(size=-1), write(data), seek(offset)` | Read, write, and reposition a stream. |
| `stream.getvalue()` | Return the complete contents of an in-memory stream regardless of cursor position. |
| `BytesIO.getbuffer()` | Return a writable view of the buffer without copying. |
| `io.TextIOWrapper(buffer,encoding=...,newline=...)` | Wrap a binary file or buffer to encode and decode text. |
| `io.BufferedReader(raw), BufferedWriter(raw)` | Add buffering to raw binary streams. |

## Examples

```python
import io

with io.BytesIO() as binary:
    binary.write(b"abc")
    assert binary.tell() == 3
    assert binary.read() == b""
    binary.seek(0)
    assert binary.read(2) == b"ab"
    assert binary.getvalue() == b"abc"

with io.StringIO() as text:
    print("one", "two", sep=",", file=text)
    assert text.getvalue() == "one,two\n"

with io.BytesIO(b"abc") as binary:
    with binary.getbuffer() as view:
        view[0] = ord("z")
    assert binary.getvalue() == b"zbc"
```

## Common Mistakes

- Reading starts at the current cursor. Seek back to zero before rereading data after writes.
- An exported `BytesIO` buffer prevents resizing or closing until the view is released.
- Closing a `TextIOWrapper` normally closes its underlying stream. Flush text before inspecting the underlying bytes.
- Text and binary file-like interfaces expect different data types. Do not pass a text buffer into a binary parser.

## Related Topics

- [Input and Output](../../core/input-and-output.md)
- [Strings and Bytes](../../core/strings-and-bytes.md)
- [struct](../encoding-and-binary-data/struct.md)
- [zipfile](../compression-and-archives/zipfile.md)

## References

- [io — Python documentation](https://docs.python.org/3.12/library/io.html)
