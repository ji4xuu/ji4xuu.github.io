# Input and Output

Text streams operate on characters through an encoding, while binary streams operate directly on bytes. Use context managers to manage file resources safely.

## File Modes

| Mode | Behavior |
| --- | --- |
| `r` | Read an existing text file. |
| `w` | Write text, truncating an existing file. |
| `a` | Append text to a file. |
| `x` | Create a new file, failing if it already exists. |
| `rb` | Read binary data. |
| `wb` | Write binary data, truncating an existing file. |
| `ab` | Append binary data. |
| `r+` | Read and write without truncation. |
| `w+` | Read and write, truncating an existing file. |

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `open(path, mode="r", encoding=None)` | Open a file stream. |
| `with open(...) as f:` | Automatically close the file when leaving the block. |
| `f.read(size=-1)` | Read all remaining data or up to a specified number of units. |
| `f.readline()` | Read one line, including its terminating newline if present. |
| `f.readlines()` | Read remaining lines into a list. |
| `for line in f:` | Iterate over lines without loading the entire file. |
| `f.write(data)` | Write text or bytes and return the number of units written. |
| `f.writelines(lines)` | Write multiple strings or byte sequences without adding separators. |
| `f.seek(offset, whence=0)` | Change the stream position. |
| `f.tell()` | Return the current stream position. |
| `f.flush()` | Flush buffered output. |
| `input(prompt)` | Read one line of text from standard input. |
| `print(*objects, sep=" ", end="\n", file=None, flush=False)` | Format and write objects to a text stream. |

## Text and Binary Files

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    path = Path(directory) / "example.txt"

    # Write text
    with open(path, "w", encoding="utf-8") as f:
        f.write("alpha\nbeta\n")

    # Read text
    with open(path, "r", encoding="utf-8") as f:
        assert f.read() == "alpha\nbeta\n"

    # Read lines
    with open(path, "r", encoding="utf-8") as f:
        lines = f.read().splitlines()
        assert lines == ["alpha", "beta"]

    # Read raw bytes
    with open(path, "rb") as f:
        assert f.read(5) == b"alpha"
```

## File Positioning

The `whence` parameter determines the reference point of the offset.

| Whence | Reference position |
| --- | --- |
| `0` | Beginning of the stream |
| `1` | Current position |
| `2` | End of the stream |

```python
with TemporaryDirectory() as directory:
    path = Path(directory) / "example.bin"
    path.write_bytes(b"abcdef")

    with open(path, "rb") as f:
        assert f.read(2) == b"ab"
        assert f.tell() == 2

        f.seek(3)
        assert f.read(2) == b"de"

        f.seek(-2, 2)
        assert f.read() == b"ef"
```

## Standard Input and Output

```python
# Read and convert input
number = int(input())
values = list(map(int, input().split()))

# Output formatting
print(1, 2, 3, sep=",")    # 1,2,3
print("Loading", end=" ")
print("Done", flush=True)

# Formatted output
print(f"{255:08x}")        # 000000ff
print(f"{3.14159:.3f}")     # 3.142
print(f"{'abc'!r}")         # 'abc' with quotes
```

## Quick File Reading

```python
# Read the entire file
text = open("data.txt", "r").read()

# Read all lines, preserving line endings
lines = open("data.txt", "r").readlines()

# Read lines without line endings
lines = open("data.txt", "r").read().splitlines()

# Read raw bytes
data = open("data.bin", "rb").read()
```

For concise file operations with automatic resource management, use `pathlib`.

```python
from pathlib import Path

text = Path("data.txt").read_text(encoding="utf-8")
lines = Path("data.txt").read_text(encoding="utf-8").splitlines()
data = Path("data.bin").read_bytes()
```

Avoid relying on implicit file closure when using chained `open()` calls. Prefer `with open()` or `pathlib` for reliable resource management.

## Common Mistakes

- Mode `w` truncates an existing file immediately.
- Binary mode reads and writes `bytes`; text mode reads and writes `str`.
- Do not pass an encoding argument when opening a file in binary mode.
- Text mode may normalize line endings. Use binary mode if exact byte representation matters.
- `read(n)` may return fewer than `n` units near EOF.
- At EOF, reads return `""` in text mode or `b""` in binary mode.
- Subsequent reads continue from the current stream position. Use `seek(0)` to restart.
- Text-mode `tell()` does not necessarily represent a byte offset, and text-mode seeking has restrictions.
- `writelines()` does not insert newline characters automatically.
- `strip()` removes surrounding whitespace, not just line endings.
- `input()` returns a string, even when the input represents a number.

## Related Topics

- [Strings and Bytes](strings-and-bytes.md)
- [pathlib](../standard-library/filesystem/pathlib.md)
- [io](../standard-library/filesystem/io.md)
- [sys](../standard-library/system-and-cli/sys.md)

## References

- [Built-in Functions](https://docs.python.org/3.12/library/functions.html#open)
- [Input and Output](https://docs.python.org/3.12/tutorial/inputoutput.html)