# Strings and Bytes

`str` stores Unicode text. `bytes` stores immutable octets and `bytearray` stores mutable octets. Explicit encodings and byte order keep conversions reversible across files and binary formats.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `text.encode(encoding='utf-8', errors='strict')` | Returns bytes. Unrepresentable text raises `UnicodeEncodeError` by default. |
| `data.decode(encoding='utf-8', errors='strict')` | Returns text. Invalid encoded input raises `UnicodeDecodeError` by default. |
| `bytes(iterable), bytearray(iterable), memoryview(buffer)` | Construct immutable or mutable buffers, or a view of existing buffer storage. |
| `data.hex(sep), bytes.fromhex(text)` | Format hex as text and reconstruct bytes. Hex parsing accepts whitespace. |
| `n.to_bytes(length, byteorder, signed=False)` | Serialize an integer at an explicit byte width and byte order. |
| `int.from_bytes(data, byteorder, signed=False)` | Interpret bytes as an integer. Signed mode uses two's complement. |
| `n.bit_length()` | Number of significant bits of the absolute value of an integer. |
| `s.split(sep=None, maxsplit=-1), s.rsplit(sep, maxsplit)` | Return lists of fields. Default splitting collapses runs of whitespace. |
| `s.strip(chars), s.splitlines(), sep.join(parts)` | Remove boundary characters, split lines, or concatenate fragments. |
| `s[start:stop:step], s.replace(old, new, count)` | Slice or produce a replacement string of the same representation. |
| `s.removeprefix(prefix), s.removesuffix(suffix)` | Remove an exact prefix or suffix if present. |

## Examples

Convert text, hex, and binary data without losing information.

```python
text = "café"
data = text.encode("utf-8")
assert data.hex() == "636166c3a9"
assert bytes.fromhex("63 61 66 c3 a9").decode("utf-8") == text
assert len(text) == 4 and len(data) == 5

packet = bytearray([0, 127, 255])
packet[1] = 128
view = memoryview(packet)
view[0] = 42
assert bytes(packet) == bytes([42, 128, 255])
assert data[0] == 99 and data[:1] == b"c"
```

Preserve width and byte order when serializing integers.

```python
n = 0x1234
assert n.to_bytes(4, "big").hex() == "00001234"
assert n.to_bytes(4, "little").hex() == "34120000"
assert int.from_bytes(bytes.fromhex("34120000"), "little") == n
assert (-2).to_bytes(2, "big", signed=True).hex() == "fffe"
assert int.from_bytes(bytes.fromhex("fffe"), "big", signed=True) == -2
width = max(1, (n.bit_length() + 7) // 8)
assert n.to_bytes(width, "big").hex() == "1234"
```

Parse fields while retaining intentional empty values.

```python
record = " key = value=extra  "
key, value = record.strip().split("=", 1)
assert (key.strip(), value.strip()) == ("key", "value=extra")
assert "a,,b".split(",") == ["a", "", "b"]
assert " a  b ".split() == ["a", "b"]
assert "a\nb\n".splitlines() == ["a", "b"]
assert b":".join([b"ab", b"cd"]) == b"ab:cd"
```

## Common Mistakes

- `bytes(3)` allocates three zero bytes. `bytes([3])` contains one octet with value 3. `str(b'abc')` produces a representation, so decode explicitly.
- `bytes` indexing returns an `int`. Slicing returns `bytes`. A slice of a `memoryview` shares storage until released.
- `int.from_bytes` loses original leading-zero padding. Save field width separately and specify it on output. Insufficient width raises `OverflowError`. The width calculation shown assumes a nonnegative integer.
- `strip(chars)` removes any listed boundary character, so use `removeprefix` for a literal prefix. An explicit separator preserves empty fields.
- `errors='ignore'` or `'replace'` can destroy information. Keep strict decoding for structured input unless data loss is intentional.

## Related Topics

- [Data Types and Type Conversion](data-types.md)
- [Arithmetic and Bitwise Operations](arithmetic-and-bitwise.md)
- [struct](../standard-library/encoding-and-binary-data/struct.md)
- [base64](../standard-library/encoding-and-binary-data/base64.md)
- [binascii](../standard-library/encoding-and-binary-data/binascii.md)
- [re](../standard-library/text-parsing-and-serialization/re.md)

## References

- [Text and binary sequence types](https://docs.python.org/3.12/library/stdtypes.html)
- [Unicode HOWTO](https://docs.python.org/3.12/howto/unicode.html)
