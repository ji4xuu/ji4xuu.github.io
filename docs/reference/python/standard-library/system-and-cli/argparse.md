# argparse

`argparse` turns a declared CLI interface into validated argument values. It automatically generates help and reports invalid command lines.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `ArgumentParser(prog=None,description=None)` | Create a parser with help and usage metadata. |
| `parser.add_argument(name_or_flags,type=...,default=...,choices=...)` | Declare positional or optional arguments, conversion and allowed values. |
| `action='store_true', action='append'` | Declare boolean flags or accumulate repeated option values. |
| `nargs='?', '*', '+', or integer` | Specify how many argument values are accepted. |
| `parser.parse_args(args=None)` | Return a Namespace. Default input is the process argument list excluding the script name. |
| `parser.parse_known_args(args=None)` | Return `(Namespace, remaining_args)`. |
| `parser.add_subparsers(dest=...,required=True)` | Create a group of subcommands. |

## Examples

```python
import argparse

def make_parser():
    parser = argparse.ArgumentParser(description="Describe a record")
    parser.add_argument("path")
    parser.add_argument("--count", type=int, default=1)
    parser.add_argument("--format", choices=["text", "json"], default="text")
    parser.add_argument("--verbose", action="store_true")
    return parser

args = make_parser().parse_args(["record.txt", "--count", "3", "--verbose"])
assert (args.path, args.count, args.format, args.verbose) == ("record.txt", 3, "text", True)
```

## Common Mistakes

- `type=bool` does not parse textual true/false in the expected way. Use boolean flag actions or a dedicated converter.
- Parser errors usually terminate with `SystemExit`. Parse only at a command-line entry point or explicitly supply a list for testing.
- Positional arguments have no leading hyphen. Options usually do. Use `--` to mark the end of options when necessary.
- `nargs='*'` permits zero values, while `nargs='+'` requires at least one.

## Related Topics

- [sys](sys.md)
- [Functions and Arguments](../../core/functions-and-arguments.md)
- [subprocess](subprocess.md)

## References

- [argparse — Python documentation](https://docs.python.org/3.12/library/argparse.html)
