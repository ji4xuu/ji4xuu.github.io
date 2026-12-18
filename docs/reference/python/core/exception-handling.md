# Exception Handling

Exceptions signal failed operations without embedding error codes into every result. Catch expected failures and use `finally` blocks or context managers for cleanup.

## Quick Reference

| Syntax | Result and behavior |
| --- | --- |
| `try / except Error as exc` | Catch a specific exception and its subclasses. |
| `except (TypeError, ValueError):` | Catch multiple exception types. |
| `except Exception as exc:` | Catch most ordinary exceptions. |
| `else:` | Execute after normal completion of the `try` block. |
| `finally:` | Execute cleanup code when leaving the exception-handling statement. |
| `raise Error(message)` | Raise an explicit exception. |
| `raise NewError(message) from exc` | Raise an exception while retaining its original cause. |
| `raise` | Re-raise the currently handled exception. |
| `assert condition, message` | Raise `AssertionError` if a development-time invariant fails. |

## Common Exceptions

| Exception | Typical cause |
| --- | --- |
| `ValueError` | Invalid value of an otherwise compatible type. |
| `TypeError` | Incompatible type or invalid function arguments. |
| `IndexError` | Sequence index out of range. |
| `KeyError` | Missing dictionary key. |
| `AttributeError` | Missing attribute or method. |
| `ZeroDivisionError` | Division or modulo by zero. |
| `OverflowError` | Result exceeds a supported representation. |
| `FileNotFoundError` | Requested file does not exist. |
| `ModuleNotFoundError` | Requested Python module cannot be found. |
| `UnicodeDecodeError` | Invalid byte sequence for the requested encoding. |
| `StopIteration` | Iterator has been exhausted. |
| `AssertionError` | Assertion condition evaluated to false. |

## Examples

### Handling Expected Errors

```python
values = ["10", "invalid", "20"]

numbers = []

for value in values:
    try:
        number = int(value)
    except ValueError:
        continue
    else:
        numbers.append(number)

assert numbers == [10, 20]
```

### Raising and Chaining Exceptions

```python
def parse_positive_integer(text):
    try:
        value = int(text)
    except (TypeError, ValueError) as exc:
        raise ValueError("expected an integer") from exc

    if value <= 0:
        raise ValueError("expected a positive integer")

    return value

assert parse_positive_integer("42") == 42
```

### Cleanup

```python
try:
    result = int("42")
except ValueError as exc:
    print(type(exc).__name__, str(exc))
else:
    print(result)
finally:
    print("Finished")
```

## Common Mistakes

- Catch specific exceptions whenever the expected failure type is known.
- A bare `except:` also catches `KeyboardInterrupt` and `SystemExit`; `except Exception:` normally does not.
- Keep `try` blocks narrow to avoid accidentally catching unrelated errors.
- Avoid silently ignoring unexpected exceptions with `except Exception: pass`.
- Exceptions raised inside `else` are not caught by the preceding `except` clauses.
- Do not rely on `assert` for input validation because optimized Python execution can remove assertions.
- A `return`, `break`, or `continue` inside `finally` can suppress a pending exception.
- Prefer context managers (`with`) when managing files or other resources.

## Related Topics

- [Functions and Arguments](functions-and-arguments.md)
- [Input and Output](input-and-output.md)
- [subprocess](../standard-library/system-and-cli/subprocess.md)

## References

- [Errors and Exceptions](https://docs.python.org/3.12/tutorial/errors.html)
- [Built-in Exceptions](https://docs.python.org/3.12/library/exceptions.html)