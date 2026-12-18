# Logging and Debugging

`pwnlib.log` provides progress messages and verbosity controls for inspecting ordinary local program behavior. Scoped debug logging can also display the bytes exchanged by a tube.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `install_default_handler()` | Install Pwntools' default formatter and handler for the `pwnlib` logging hierarchy when using direct `pwnlib` imports. |
| `getLogger(name)` | Return a Pwntools-compatible logger for the named component. |
| `logger.info(message, *args), logger.debug(message, *args)` | Emit a status message or detailed diagnostic message with standard formatting arguments. |
| `logger.warning(message), logger.success(message), logger.failure(message)` | Report warning, successful outcome, or failure status. |
| `logger.error(message)` | Log an error and raise `PwnlibException`. |
| `logger.progress(message), progress.status(text)` | Create a progress display and update its status. |
| `progress.success(text), progress.failure(text)` | Finish a progress display with the chosen outcome. |
| `with context.local(log_level='debug'):` | Temporarily enable debug messages, including tube send and receive diagnostics. |

## Examples

### Status and progress messages

```python
from pwnlib.context import context
from pwnlib.log import getLogger, install_default_handler

install_default_handler()
logger = getLogger("pwnlib.notes.reference")
records = [b"one", b"two"]
with context.local(log_level="info"):
    logger.info("Processing %d records", len(records))
    with logger.progress("Counting bytes") as progress:
        total = sum(len(record) for record in records)
        progress.status("Counted %d bytes" % total)
        assert total == 6
    logger.success("Finished")
```

### Inspect I/O of a local child

```python
import sys
from pwnlib.context import context
from pwnlib.log import install_default_handler
from pwnlib.tubes.process import process, PIPE

install_default_handler()
program = "print(input().upper())"
with context.local(log_level="debug", timeout=3):
    with process([sys.executable, "-u", "-c", program],
                 stdin=PIPE, stdout=PIPE) as child:
        child.sendline(b"notes")  # debug log shows sent bytes
        assert child.recvline(drop=True) == b"NOTES"  # debug log shows received bytes
```

## Common Mistakes

- Debug-level tube logging can display complete byte contents. Use synthetic records for diagnostics and avoid logging secrets or private data.
- `logger.error` raises an exception, while `logger.failure` records a failure message. Choose the behavior required by your caller.
- Use `%` placeholders with separate formatting arguments, or build a complete message before logging.
- Keep temporary logging levels in `context.local` so unrelated operations retain their existing verbosity.

## Related Topics

- [Context and Configuration](context-and-configuration.md)
- [Tubes and Input/Output](tubes-and-io.md)
- [Local Process Interaction](local-process-interaction.md)
- [Python Exception Handling](../python/core/exception-handling.md)

## Official References

- [Logging API](https://docs.pwntools.com/en/stable/log.html)
- [Context logging settings](https://docs.pwntools.com/en/stable/context.html)
- [Logging source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/log.py)
