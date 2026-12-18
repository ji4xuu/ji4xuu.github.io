# Packing and Unpacking

Pwntools provides integer serialization and deserialization with configurable width, endianness, and signedness.

## Quick Reference

| Packing | Unpacking | Width |
| --- | --- | --- |
| `p8(n)` | `u8(data)` | 1 byte |
| `p16(n)` | `u16(data)` | 2 bytes |
| `p32(n)` | `u32(data)` | 4 bytes |
| `p64(n)` | `u64(data)` | 8 bytes |

| Syntax or API | Result |
| --- | --- |
| `pack(n, word_size=..., endianness=..., sign=...)` | Pack an integer with custom settings. |
| `unpack(data, word_size=...)` | Unpack an integer. |
| `unpack_many(data, word_size=...)` | Unpack successive integer records. |
| `endianness="little"` | Little-endian byte order. |
| `endianness="big"` | Big-endian byte order. |
| `sign=True` | Signed integer representation. |

## Packing

```python
from pwn import *

n = 0x1234

p16(n, endianness="little").hex()  # 3412
p16(n, endianness="big").hex()     # 1234

p32(n, endianness="little").hex()  # 34120000
p32(n, endianness="big").hex()     # 00001234

len(p64(n))                       # 8
```

## Unpacking

```python
data = bytes.fromhex("34120000")

u32(data, endianness="little")    # 0x1234

u16(bytes.fromhex("1234"),
    endianness="big")             # 0x1234

u8(b"\xff", sign=False)           # 255
u8(b"\xff", sign=True)            # -1
```

## Custom Widths and Multiple Records

```python
data = pack(0x123456, word_size=24, endianness="big")

unpack(data, word_size=24,
       endianness="big")          # 0x123456

data = bytes.fromhex("000100020003")
unpack_many(data, word_size=16,
            endianness="big")     # [1, 2, 3]
```

## Common Mistakes

- Packing functions use fixed byte widths.
- `word_size` is measured in bits.
- The input length must match the unpacking width.
- Endianness defaults depend on the Pwntools context.
- Negative integers require an appropriate signed representation.
- Packing is binary serialization, not hexadecimal text formatting.

## Related Topics

- [Byte Manipulation](byte-manipulation.md)
- [Context and Configuration](context-and-configuration.md)
- [Python Strings and Bytes](../python/core/strings-and-bytes.md)

## Official References

- [Packing and Unpacking](https://docs.pwntools.com/en/stable/util/packing.html)
