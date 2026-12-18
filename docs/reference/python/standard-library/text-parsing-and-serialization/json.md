# json

The `json` module serializes common Python types to text and reconstructs values from JSON. Use it for portable structured records and file-based settings.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `json.dumps(obj,ensure_ascii=True,indent=None,sort_keys=False)` | Return serialized JSON as `str`. Indentation and sorting control output formatting. |
| `json.loads(data,parse_float=float,parse_int=int,object_hook=None)` | Decode JSON text, bytes or bytearray. Optional callbacks customize result types. |
| `json.dump(obj,fp,**kwargs), json.load(fp,**kwargs)` | Use a file-like object instead of returning or receiving a complete string. |
| `separators=(',',':')` | Emit compact JSON syntax with no optional spaces. |
| `default=callable` | Convert otherwise unsupported values during encoding. |
| `allow_nan=False` | Reject non-finite float values when serializing standards-compliant JSON. |
| `json.JSONDecodeError` | Exception raised for invalid JSON syntax. |

## Examples

```python
import json
from decimal import Decimal

record = {"name": "café", "count": 2, "valid": True}
encoded = json.dumps(record, ensure_ascii=False, sort_keys=True)
assert "café" in encoded
assert json.loads(encoded) == record
assert json.loads("0.1", parse_float=Decimal) == Decimal("0.1")
assert json.loads(json.dumps({"items": (1, 2)})) == {"items": [1, 2]}
```

```python
import json
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    path = Path(directory) / "record.json"
    with path.open("w", encoding="utf-8") as stream:
        json.dump({"samples": [1, 2]}, stream, indent=2)
    with path.open(encoding="utf-8") as stream:
        assert json.load(stream) == {"samples": [1, 2]}
```

## Common Mistakes

- JSON object keys are strings. Numeric Python dictionary keys can change type on a round trip. Tuples become arrays (lists).
- Bytes, sets, Decimal and arbitrary objects need an explicit schema or conversion. Encode binary data to text first.
- By default, Python permits `NaN` and infinities in its encoder. Standard JSON forbids them. Use `allow_nan=False` and a rejecting `parse_constant` for strict interchange.
- Repeated `dump` calls into the same file do not produce one valid document. Use a list or define a separate line-delimited format.

## Related Topics

- [Input and Output](../../core/input-and-output.md)
- [base64](../encoding-and-binary-data/base64.md)
- [decimal](../mathematics/decimal.md)
- [ast](ast.md)

## References

- [json — Python documentation](https://docs.python.org/3.12/library/json.html)
