# re

The `re` module provides regular expression matching, extraction, validation, and replacement for text and binary data.

## Pattern Syntax

| Pattern | Meaning |
| --- | --- |
| `.` | Any character except newline by default. |
| `\d`, `\D` | Digit, non-digit. |
| `\w`, `\W` | Word character, non-word character. |
| `\s`, `\S` | Whitespace, non-whitespace. |
| `\b` | Word boundary. |
| `[abc]` | Any character in the specified set. |
| `[a-z]` | Character range. |
| `[^abc]` | Any character outside the specified set. |
| `^`, `$` | Start and end anchors. |
| `a\|b` | Match either alternative. |
| `*` | Zero or more repetitions. |
| `+` | One or more repetitions. |
| `?` | Zero or one repetition. |
| `{n}` | Exactly `n` repetitions. |
| `{m,n}` | Between `m` and `n` repetitions. |
| `*?`, `+?`, `{m,n}?` | Lazy (non-greedy) quantifiers. |
| `(expr)` | Capturing group. |
| `(?:expr)` | Non-capturing group. |
| `(?P<name>expr)` | Named capturing group. |
| `(?=expr)`, `(?!expr)` | Positive and negative lookahead. |
| `(?<=expr)`, `(?<!expr)` | Positive and negative lookbehind. |

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `re.compile(pattern, flags=0)` | Compile a reusable pattern. |
| `re.search(pattern, string)` | Find the first match anywhere. |
| `re.match(pattern, string)` | Match at the beginning of the input. |
| `re.fullmatch(pattern, string)` | Require the entire input to match. |
| `re.findall(pattern, string)` | Return a list of matches or captures. |
| `re.finditer(pattern, string)` | Return an iterator over Match objects. |
| `re.sub(pattern, repl, string, count=0)` | Replace matching occurrences. |
| `re.split(pattern, string, maxsplit=0)` | Split using a regular expression. |
| `re.escape(text)` | Escape regex metacharacters in literal text. |
| `m.group(0), m.group(n)` | Retrieve the full match or a captured group. |
| `m.groups(), m.groupdict()` | Retrieve all numbered or named captures. |
| `m.start(), m.end(), m.span()` | Retrieve match positions. |

## Flags

| Flag | Behavior |
| --- | --- |
| `re.I` / `re.IGNORECASE` | Case-insensitive matching. |
| `re.M` / `re.MULTILINE` | Allow line-oriented `^` and `$` anchors. |
| `re.S` / `re.DOTALL` | Allow `.` to match newlines. |
| `re.A` / `re.ASCII` | Use ASCII semantics for character classes in text patterns. |

Multiple flags can be combined with the bitwise OR operator.

## Matching and Extraction

```python
import re

text = "id=42 count=7"

# Extract matching substrings
assert re.findall(r"\d+", text) == ["42", "7"]

# Extract captured groups
assert re.findall(r"(\w+)=(\d+)", text) == [
    ("id", "42"), ("count", "7")
]

# Named groups
pattern = re.compile(r"(?P<key>\w+)=(?P<value>\d+)")
match = pattern.search(text)

assert match.group(0) == "id=42"
assert match.group("value") == "42"
assert match.groupdict() == {"key": "id", "value": "42"}

# Full input validation
assert re.fullmatch(r"\d+", "123") is not None
assert re.fullmatch(r"\d+", "123abc") is None
```

## Greedy vs Lazy Matching

```python
text = "[alpha] [beta]"

assert re.findall(r"\[.*\]", text) == [
    "[alpha] [beta]"
]

assert re.findall(r"\[.*?\]", text) == [
    "[alpha]", "[beta]"
]
```

## Replacement and Splitting

```python
assert re.sub(r"\s+", " ", "a   b\tc") == "a b c"

assert re.split(r"[,;\s]+", "a,b; c") == [
    "a", "b", "c"
]

assert re.search(re.escape("a.b"), "a.b").group() == "a.b"
```

## Binary Patterns

```python
data = bytes.fromhex("01020300ff")
match = re.search(rb"\x00(.)", data)

assert match is not None
assert match.span() == (3, 5)
assert match.group(1) == b"\xff"
```

## Common Mistakes

- Use raw string literals such as `r"\d+"` and raw bytes literals such as `rb"\x00"` to avoid unnecessary backslash escaping.
- Pattern and input must both be text or both be bytes.
- Check whether a match object is `None` before accessing its groups.
- `search()` finds a match anywhere, `match()` checks the beginning, and `fullmatch()` checks the complete input.
- Prefer `fullmatch()` for complete input validation rather than relying on `^` and `$`.
- Capturing groups change the return structure of `findall()`. Use non-capturing groups when captures are unnecessary.
- Text patterns interpret `\d`, `\w`, and `\s` using Unicode semantics by default. Use `re.ASCII` when necessary.
- Python lookbehind expressions must have a fixed length.
- Some patterns can cause excessive backtracking. Keep expressions simple and limit untrusted input sizes.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [string](string.md)
- [ast](ast.md)

## References

- [re — Python Documentation](https://docs.python.org/3.12/library/re.html)