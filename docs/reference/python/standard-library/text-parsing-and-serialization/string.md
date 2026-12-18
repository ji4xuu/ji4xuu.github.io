# string

`string` includes ASCII character constants and lightweight string templating. Ordinary string methods remain the primary interface for text manipulation.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `string.ascii_letters, ascii_lowercase, ascii_uppercase` | Fixed ASCII letter sets independent of locale. |
| `string.digits, hexdigits, octdigits` | Strings containing ASCII numeral alphabets. |
| `string.punctuation, whitespace, printable` | ASCII punctuation, whitespace and printable character constants. |
| `Template(template).substitute(mapping,**kwargs)` | Replace `$name` or `${name}` placeholders. Missing names raise `KeyError`. |
| `Template(...).safe_substitute(mapping,**kwargs)` | Leave missing or malformed placeholder forms in the result where possible. |
| `string.capwords(text,sep=None)` | Split, capitalize words and join with delimiter. |

## Examples

```python
from string import Template, ascii_lowercase, digits, hexdigits

assert len(ascii_lowercase) == 26
assert all(c in hexdigits for c in "Ab12")
assert set(digits) == set("0123456789")
template = Template("$name: ${count} items; $$5")
assert template.substitute(name="Ada", count=3) == "Ada: 3 items; $5"
assert Template("$a/$b").safe_substitute(a="left") == "left/$b"
```

## Common Mistakes

- `ascii_letters` and `digits` do not cover all Unicode letters or numeric characters. Choose the relevant string methods or ASCII matching rules.
- `string.printable` contains whitespace control characters and differs from `str.isprintable()`.
- `safe_substitute` tolerates missing placeholders but does not escape output for HTML or other structured formats.

## Related Topics

- [Strings and Bytes](../../core/strings-and-bytes.md)
- [re](re.md)
- [base64](../encoding-and-binary-data/base64.md)

## References

- [string — Python documentation](https://docs.python.org/3.12/library/string.html)
