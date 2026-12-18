# zipfile

`zipfile` reads and writes ZIP containers, whose members can be compressed individually. A ZIP archive holds named entries and metadata, accessible through `ZipInfo` objects.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `ZipFile(file,mode='r',compression=ZIP_STORED,compresslevel=None)` | Open an archive. Modes `r`, `w`, `a`, `x` read, rewrite, append or exclusively create. |
| `ZIP_STORED, ZIP_DEFLATED` | Store entries directly or compress using DEFLATE. |
| `archive.namelist(), infolist(), getinfo(name)` | Return member names, metadata objects or one matching entry's metadata. |
| `archive.read(name), open(name,mode='r')` | Return bytes or open a binary member stream. |
| `archive.write(filename,arcname=None), writestr(name,data)` | Add a filesystem file or in-memory content. |
| `info.file_size, compress_size, CRC, is_dir()` | Inspect member metadata and type. |
| `archive.testzip()` | Check member CRCs. Return the first bad member name or `None`. |

## Examples

```python
from io import BytesIO
from zipfile import ZipFile, ZIP_DEFLATED

data = BytesIO()
with ZipFile(data, "w", compression=ZIP_DEFLATED) as archive:
    archive.writestr("notes.txt", "alpha\nbeta\n")
data.seek(0)

with ZipFile(data, "r") as archive:
    assert archive.namelist() == ["notes.txt"]
    assert archive.getinfo("notes.txt").file_size == 11
    with archive.open("notes.txt") as stream:
        assert stream.readline() == b"alpha\n"
    assert archive.read("notes.txt").decode("utf-8") == "alpha\nbeta\n"
    assert archive.testzip() is None
```

## Common Mistakes

- Archive names are logical member paths. Supply relative names for portable archives, and use `ZipInfo` to distinguish duplicate member names.
- Closing the archive finalizes its directory metadata. Use a context manager.
- Inspect entries and constrain total output size before processing external archives. Prefer selective reads to unchecked extraction.
- Available compression formats can depend on the Python build. CRC checks detect corruption and do not authenticate contents.

## Related Topics

- [io](../filesystem/io.md)
- [zlib](zlib.md)
- [tarfile](tarfile.md)

## References

- [zipfile — Python documentation](https://docs.python.org/3.12/library/zipfile.html)
