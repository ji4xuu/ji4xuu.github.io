# Packing and Unpacking

`pwnlib.util.packing` converts integers to bytes and back using context-aware word sizes, endianness and signedness. Choose these settings explicitly when reading or writing binary records.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `p8(n), p16(n), p32(n), p64(n)` | Pack an integer into 1, 2, 4, or 8 bytes. |
| `u8(data), u16(data), u32(data), u64(data)` | Unpack bytes of the matching width into an integer. |
| `endianness='little' or 'big'` | Override byte order on context-aware packing operations. |
| `sign=True or False` | Select signed or unsigned interpretation. |
| `pack(n, word_size=..., endianness=..., sign=...)` | Pack a value at a specified bit width. |
| `unpack(data, word_size=..., endianness=..., sign=...)` | Read one integer from bytes at the specified bit width. |
| `unpack_many(data, word_size=...)` | Interpret a buffer as successive integer words. |
| `make_packer(word_size=..., endianness=..., sign=...)` | Return a packer with its representation settings fixed at creation. |

## Examples

### Fixed-width records

```python
from pwnlib.util.packing import p8, p16, p32, p64, u8, u16, u32

assert p16(0x1234, endianness="big").hex() == "1234"
assert p32(0x1234, endianness="little").hex() == "34120000"
assert len(p64(7, endianness="little")) == 8
assert u16(bytes.fromhex("1234"), endianness="big") == 4660
assert u32(bytes.fromhex("34120000"), endianness="little") == 4660

assert p8(-1, sign=True).hex() == "ff"
assert u8(bytes.fromhex("ff"), sign=True) == -1
assert u8(bytes.fromhex("ff"), sign=False) == 255
```

### Other integer widths and repeated records

```python
from pwnlib.context import context
from pwnlib.util.packing import pack, unpack, unpack_many, make_packer

with context.local(endian="big", signed=False):
    data = pack(0x123456, word_size=24)
    assert data.hex() == "123456"
    assert unpack(data, word_size=24) == 0x123456
    assert unpack_many(bytes.fromhex("000100020003"), word_size=16) == [1, 2, 3]

encode = make_packer(16, endianness="big", sign=False)
assert encode(42) == bytes.fromhex("002a")
```

## Common Mistakes

- `word_size` is measured in bits. Functions such as `u32` require exactly four bytes.
- Unsigned and signed interpretations produce different results for bytes whose highest bit is set.
- A value must fit the selected width and signedness. Packing out-of-range values raises an error.
- Use Python's `struct` module when a binary record includes multiple differently typed fields or explicit format padding.

## Related Topics

- [Context and Configuration](context-and-configuration.md)
- [Byte Manipulation](byte-manipulation.md)
- [Python struct](../python/standard-library/encoding-and-binary-data/struct.md)
- [Python Strings and Bytes](../python/core/strings-and-bytes.md)

## Official References

- [Packing and unpacking](https://docs.pwntools.com/en/stable/util/packing.html)
- [Packing source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/util/packing.py)
