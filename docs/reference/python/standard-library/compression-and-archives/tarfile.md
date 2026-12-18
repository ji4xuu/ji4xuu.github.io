# tarfile

`tarfile` handles TAR archives, which store file entries and metadata in a sequential container. Compression, if used, applies to the archive stream.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `tarfile.open(name=None,mode='r',fileobj=None)` | Return a TarFile. `r:*` auto-detects compression and `w:gz` writes gzip-compressed TAR. |
| `tar.add(name,arcname=None,recursive=True)` | Add paths with optional member name and directory recursion. |
| `tar.addfile(tarinfo,fileobj=None)` | Write an explicit member and its bytes from a file object. |
| `tar.getmembers(), tar.getnames(), tar.getmember(name)` | Inspect entries, names, or one member. |
| `tar.extractfile(member)` | Return a readable binary file object for a regular file or link. Other existing member types return `None`. A missing member raises `KeyError`. |
| `TarInfo(name), info.size, info.isfile()` | Create or inspect metadata including declared content size. |

## Examples

```python
import io
import tarfile

archive_bytes = io.BytesIO()
payload = b"technical notes"
with tarfile.open(fileobj=archive_bytes, mode="w:gz") as tar:
    info = tarfile.TarInfo("notes.txt")
    info.size = len(payload)
    tar.addfile(info, io.BytesIO(payload))
archive_bytes.seek(0)

with tarfile.open(fileobj=archive_bytes, mode="r:*") as tar:
    member = tar.getmember("notes.txt")
    assert member.isfile() and member.size == len(payload)
    with tar.extractfile(member) as stream:
        assert stream.read() == payload
```

## Common Mistakes

- Set `TarInfo.size` to the byte length of the supplied file content.
- TAR can store more than regular files, including links and metadata. Inspect member types and enforce size limits before processing external archives.
- Extraction policies vary by Python version. Python 3.14 defaults to the `data` filter. Older versions may need it explicitly. Even filtered extraction requires validation and resource limits.
- Streaming modes such as `r|*` process records sequentially. Arbitrary seeking and repeated member access are limited.

## Related Topics

- [zipfile](zipfile.md)
- [io](../filesystem/io.md)
- [pathlib](../filesystem/pathlib.md)

## References

- [tarfile — Python documentation](https://docs.python.org/3.12/library/tarfile.html)
