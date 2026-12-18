# Context and Configuration

`pwnlib.context.context` stores default settings for data representation, local process interaction, timeouts and diagnostic output. Use scoped context overrides to make binary record examples predictable without changing the settings of surrounding code.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `context.arch, context.os` | Architecture and OS presets used by context-aware APIs. |
| `context.bits, context.endian, context.signed` | Default integer word width, byte order and signedness. |
| `context.timeout` | Default I/O timeout in seconds. |
| `context.log_level` | Control logging verbosity, such as `debug`, `info`, `warning`, or `error`. |
| `context.update(bits=32, endian='little')` | Update multiple settings at once. |
| `with context.local(...):` | Temporarily override settings for the scope and restore them on exit. |
| `context.clear()` | Reset context options to library defaults. |

## Examples

### Scoped data representation

```python
from pwnlib.context import context
from pwnlib.util.packing import p16

before = (context.bits, context.endian, context.signed)

with context.local(bits=16, endian="big", signed=False):
    assert p16(0x1234).hex() == "1234"
    with context.local(endian="little"):
        assert p16(0x1234).hex() == "3412"
    assert context.endian == "big"

assert (context.bits, context.endian, context.signed) == before
```

### Local execution settings

```python
from pwnlib.context import context

with context.local(arch="amd64", os="linux", bits=64,
                   endian="little", timeout=2, log_level="warning"):
    assert context.arch == "amd64"
    assert context.bits == 64 and context.endian == "little"
    assert context.timeout == 2  # seconds
```

## Common Mistakes

- Architecture presets can initialize the word width and byte order if those settings have not already been set. Specify the intended representation explicitly for portable data formats.
- `context.bits` is measured in bits, while packed data lengths and tube read sizes are measured in bytes.
- Use `context.local` for reusable code so the caller's context is restored on exit.
- An I/O timeout limits individual waiting operations. Select it deliberately for local programs that produce output slowly.

## Related Topics

- [Packing and Unpacking](packing-and-unpacking.md)
- [Tubes and Input/Output](tubes-and-io.md)
- [Logging and Debugging](logging-and-debugging.md)
- [Python Data Types and Type Conversion](../python/core/data-types.md)

## Official References

- [Context API](https://docs.pwntools.com/en/stable/context.html)
- [Context source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/context/__init__.py)
