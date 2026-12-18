# re

Regular expressions identify structured text or byte patterns. Compile reusable patterns, choose the correct match operation, and retrieve captured groups from match objects.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `re.compile(pattern,flags=0)` | Return a reusable Pattern object. |
| `search(pattern,string), match(pattern,string), fullmatch(pattern,string)` | Find the first match anywhere, at offset zero, or across the entire input. Each function returns a Match or `None`. |
| `findall(pattern,string), finditer(pattern,string)` | Return matched values or an iterator over Match objects. |
| `m.group(n), m.groups(), m.groupdict(), m.span()` | Read captures and the half-open matched position. |
| `sub(pattern,repl,string,count=0), split(pattern,string,maxsplit=0)` | Replace or split by pattern. Zero means unlimited. |
| `re.escape(text)` | Escape literal text used as a regex pattern. |
| `IGNORECASE, MULTILINE, DOTALL, ASCII` | Change case matching, line anchor behavior, dot matching, or character-class semantics. |
| `r'\d+', rb'\x00'` | Raw text and raw bytes pattern literals. |

## Examples

```python
import re

pattern = re.compile(r"(?P<key>[a-z]+)=(?P<value>\d+)")
match = pattern.search("record: id=42, count=7")
assert match is not None
assert match.groupdict() == {"key": "id", "value": "42"}
assert pattern.findall("x=1 y=2") == [("x", "1"), ("y", "2")]
assert re.fullmatch(r"\d+", "12x") is None
assert re.sub(r"\s+", " ", "a   b\tc") == "a b c"
```

```python
import re

binary = bytes.fromhex("01020300ff")
match = re.search(rb"\x00(.)", binary)
assert match is not None
assert match.span() == (3, 5)
assert match.group(1) == bytes([255])
assert re.search(re.escape("a.b"), "a.b").group() == "a.b"
```

## Common Mistakes

- Patterns and input must both be `str` or both be `bytes`. For text patterns, `\d` includes Unicode decimal digits by default. Use `re.ASCII` for ASCII-only validation.
- `match` checks the start, `search` finds within the string and `fullmatch` checks all of it. Check for `None` before accessing groups.
- Capturing groups change `findall` output to strings or tuples of captures. Use `(?:...)` for grouping without capturing.
- Raw literals preserve backslashes through Python string parsing. Keep patterns simple and bound the size of untrusted input, because some patterns can consume excessive time.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [string](string.md)
- [ast](ast.md)

## References

- [re — Python documentation](https://docs.python.org/3.12/library/re.html)
