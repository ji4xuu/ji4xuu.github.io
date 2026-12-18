# Strings and Bytes

`str` represents Unicode text, `bytes` represents immutable binary data, and `bytearray` represents mutable binary data.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `text.encode(encoding="utf-8")` | Convert text to bytes. |
| `data.decode(encoding="utf-8")` | Decode bytes into text. |
| `bytes(iterable), bytearray(iterable)` | Construct immutable or mutable byte sequences. |
| `memoryview(buffer)` | Access existing buffer storage without copying it. |
| `data.hex(), bytes.fromhex(text)` | Convert between bytes and hexadecimal text. |
| `n.to_bytes(length, byteorder, signed=False)` | Serialize an integer into bytes. |
| `int.from_bytes(data, byteorder, signed=False)` | Interpret bytes as an integer. |
| `n.bit_length()` | Return the significant bit length of an integer. |
| `s.split(sep=None, maxsplit=-1)` | Split into fields from the left. |
| `s.rsplit(sep=None, maxsplit=-1)` | Split into fields from the right. |
| `s.splitlines()` | Split into lines. |
| `sep.join(parts)` | Concatenate fragments using a separator. |
| `s.strip(), s.lstrip(), s.rstrip()` | Remove surrounding, leading, or trailing characters. |
| `s.find(sub), s.index(sub)` | Find the first occurrence of a substring. |
| `s.count(sub)` | Count non-overlapping occurrences. |
| `s.startswith(prefix), s.endswith(suffix)` | Test a prefix or suffix. |
| `s.removeprefix(prefix), s.removesuffix(suffix)` | Remove an exact prefix or suffix if present. |
| `s.replace(old, new, count)` | Replace occurrences of a substring. |
| `s[start:stop:step]` | Extract a slice. |

## Text and Bytes

```python
text = "café"
data = text.encode("utf-8")

assert data == b"caf\xc3\xa9"
assert data.decode("utf-8") == text

# Characters and encoded bytes are not necessarily equal in length.
assert len(text) == 4
assert len(data) == 5

# Construct binary data
assert bytes(3) == b"\x00\x00\x00"
assert bytes([65, 66, 67]) == b"ABC"
assert b"\x41\x42\x43" == b"ABC"

# Indexing vs slicing
assert data[0] == 99
assert data[:1] == b"c"
```

## Mutable Byte Sequences

```python
data = bytearray([0, 127, 255])

data[1] = 128
data.append(10)

assert bytes(data) == b"\x00\x80\xff\x0a"

view = memoryview(data)
view[0] = 42

assert data[0] == 42
```

## Hexadecimal Conversion

```python
data = b"ABC"

assert data.hex() == "414243"
assert data.hex(" ") == "41 42 43"

assert bytes.fromhex("414243") == b"ABC"
assert bytes.fromhex("41 42 43") == b"ABC"
```

## Integer and Byte Conversion

| Byte order | Meaning |
| --- | --- |
| `"big"` | Most significant byte first. |
| `"little"` | Least significant byte first. |

```python
n = 0x1234

assert n.to_bytes(4, "big") == b"\x00\x00\x12\x34"
assert n.to_bytes(4, "little") == b"\x34\x12\x00\x00"

assert int.from_bytes(b"\x12\x34", "big") == n
assert int.from_bytes(b"\x34\x12", "little") == n

# Calculate minimum width for a nonnegative integer.
width = max(1, (n.bit_length() + 7) // 8)
assert n.to_bytes(width, "big") == b"\x12\x34"

# Signed conversion using two's complement
assert (-2).to_bytes(2, "big", signed=True) == b"\xff\xfe"
assert int.from_bytes(b"\xff\xfe", "big", signed=True) == -2
```

## Text Parsing and Manipulation

```python
record = " key = value=extra "

key, value = record.strip().split("=", 1)
assert (key.strip(), value.strip()) == ("key", "value=extra")

# Split with and without explicit separators
assert "a,,b".split(",") == ["a", "", "b"]
assert " a  b ".split() == ["a", "b"]
assert "a:b:c".rsplit(":", 1) == ["a:b", "c"]

# Split lines and join fragments
assert "a\nb\n".splitlines() == ["a", "b"]
assert ":".join(["ab", "cd"]) == "ab:cd"
assert b":".join([b"ab", b"cd"]) == b"ab:cd"

# Searching and replacement
assert "hello world".find("world") == 6
assert "hello world".find("test") == -1
assert "aaa".replace("a", "b", 2) == "bba"

# Prefix and suffix
assert "0xffff".removeprefix("0x") == "ffff"
assert "data.txt".removesuffix(".txt") == "data"

# Whitespace removal
assert "  abc  ".strip() == "abc"
assert "abc\n".rstrip("\n") == "abc"
```

## Common Mistakes

- `str(b"abc")` produces a textual representation of the bytes. Use `decode()` to recover encoded text.
- `str` and `bytes` cannot be concatenated directly.
- `bytes(3)` creates three zero bytes, while `bytes([3])` creates one byte with value 3.
- Byte values must be integers between 0 and 255.
- Indexing `bytes` returns an integer; slicing returns another `bytes` object.
- `int.from_bytes()` does not preserve leading-zero padding. Store the original width separately when it matters.
- Insufficient integer serialization width raises `OverflowError`.
- `strip(chars)` removes any listed boundary character, not an exact prefix or suffix.
- `find()` returns `-1` if a substring is absent, while `index()` raises `ValueError`.
- Explicit separators preserve empty fields, whereas default whitespace splitting does not.
- Encoding or decoding with `errors="ignore"` or `errors="replace"` may lose information.

## Related Topics

- [Data Types and Type Conversion](data-types.md)
- [Arithmetic and Bitwise Operations](arithmetic-and-bitwise.md)
- [struct](../standard-library/encoding-and-binary-data/struct.md)
- [base64](../standard-library/encoding-and-binary-data/base64.md)
- [binascii](../standard-library/encoding-and-binary-data/binascii.md)
- [re](../standard-library/text-parsing-and-serialization/re.md)

## References

- [Text and Binary Sequence Types](https://docs.python.org/3.12/library/stdtypes.html)
- [Unicode HOWTO](https://docs.python.org/3.12/howto/unicode.html)