# struct

`struct` maps typed binary records to Python values using a format string that specifies field sizes, signedness and byte order. Use explicit layout prefixes for portable binary data.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `pack(fmt,*values)` | Return bytes with fields encoded according to the format. |
| `unpack(fmt,buffer)` | Return a tuple. Length of the buffer must exactly match the format. |
| `unpack_from(fmt,buffer,offset=0)` | Return a tuple from a record at the byte offset. |
| `pack_into(fmt,buffer,offset,*values)` | Write a record into a writable buffer at the offset and return `None`. |
| `iter_unpack(fmt,buffer)` | Yield tuples of consecutive records in a buffer of matching length. |
| `calcsize(fmt), Struct(fmt)` | Return format size or create a reusable compiled layout. |
| `<, >, !, =, @` | Little-endian, big-endian, network big-endian, native standard size, native size/alignment respectively. |
| `B/b, H/h, I/i, Q/q, f/d, Ns, x` | Unsigned/signed 8, 16, 32, 64-bit integers, floats, N-byte field, and padding byte with a standard prefix. |

## Examples

Encode and inspect a fixed-size record with explicit byte order.

```python
import struct

fmt = ">HI4s"
record = struct.pack(fmt, 0x1234, 9, b"note")
assert record.hex() == "1234000000096e6f7465"
assert struct.calcsize(fmt) == 10
assert struct.unpack(fmt, record) == (0x1234, 9, b"note")
assert struct.unpack_from(fmt, b"XX" + record, 2) == (0x1234, 9, b"note")
```

Reuse a layout and update a field in a buffer.

```python
from struct import Struct

layout = Struct("<Hh")
storage = bytearray(layout.size * 2)
layout.pack_into(storage, 0, 7, -2)
layout.pack_into(storage, layout.size, 9, -3)
assert list(layout.iter_unpack(storage)) == [(7, -2), (9, -3)]
```

## Common Mistakes

- Without a prefix, native format may insert alignment padding and depend on the platform. Prefer `<`, `>`, or `!` for wire and file formats.
- The integer value must fit its format width and signedness. Overflow raises `struct.error`.
- `Ns` is one byte-string field of exactly N bytes. Input is padded with zeros or truncated. `NB` represents N separate unsigned byte values.
- `unpack` requires exact size. `unpack_from` handles a larger buffer. Check available data before reading truncated records.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [Arithmetic and Bitwise Operations](../../core/arithmetic-and-bitwise.md)
- [io](../filesystem/io.md)

## References

- [struct — Python documentation](https://docs.python.org/3.12/library/struct.html)
