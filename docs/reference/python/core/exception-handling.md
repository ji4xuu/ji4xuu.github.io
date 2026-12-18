# Exception Handling

Exceptions signal failed operations without embedding error codes into every result. Catch expected failures near recovery points and use context managers or `finally` blocks to release resources.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `try / except SpecificError as exc` | Handle matching exception types, including subclasses. |
| `except (TypeError, ValueError):` | Handle any of several explicitly named exception types. |
| `try / else / finally` | Run `else` after a successful try suite and `finally` on exit. |
| `raise Error(message)` | Signal an explicit failure. |
| `raise NewError(message) from exc` | Wrap a failure while retaining the original cause. |
| `raise` | Re-raise the currently handled exception. |
| `assert condition, message` | Check a development-time invariant that optimized execution can remove. |

## Examples

```python
def parse_port(text):
    try:
        port = int(text)
    except ValueError as exc:
        raise ValueError("port must be an integer") from exc
    if not 0 <= port <= 65535:
        raise ValueError("port is outside the valid range")
    return port

assert parse_port("8080") == 8080
try:
    parse_port("invalid")
except ValueError as exc:
    assert isinstance(exc.__cause__, ValueError)
else:
    raise AssertionError("expected parsing failure")
```

## Common Mistakes

- Catch narrow exceptions. A bare `except` also catches `KeyboardInterrupt` and `SystemExit`.
- Place only the operation whose failure you intend to handle inside `try`. Use `else` for later work.
- Never rely on `assert` for input validation because optimized execution can skip assertions.
- A `return` inside `finally` can override both an earlier return value and a pending exception. Keep cleanup simple.

## Related Topics

- [Functions and Arguments](functions-and-arguments.md)
- [Input and Output](input-and-output.md)
- [subprocess](../standard-library/system-and-cli/subprocess.md)

## References

- [Errors and exceptions](https://docs.python.org/3.12/tutorial/errors.html)
- [Built-in exceptions](https://docs.python.org/3.12/library/exceptions.html)
