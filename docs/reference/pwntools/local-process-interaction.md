# Local Process Interaction

`pwnlib.tubes.process.process` launches a local program and exposes its input and output through a tube. Use explicit argument lists, controlled input, and a bounded wait for child process completion.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `process(argv, shell=False, cwd=None, env=None)` | Start the named local program with its arguments, optional working directory and environment. |
| `stdin=PIPE, stdout=PIPE` | Use ordinary operating-system pipes for input and output. |
| `stdout=PTY, stderr=STDOUT` | Select a pseudo-terminal for output or combine standard error with standard output. |
| `child.pid` | Inspect the process ID of the child you launched. |
| `child.poll(block=False)` | Return an exit code when the child has exited, or `None` if it is running. |
| `child.wait_for_close(timeout=...)` | Wait for the child tube to close within the allotted time. |
| `child.shutdown('send'), child.recvall(timeout=...)` | Signal end of input on a pipe and retrieve the remaining output. |
| `with process(...) as child` | Scope the child's resources and close the tube on exit. |

## Examples

### Pass explicit arguments and environment values

```python
import os
import sys
from tempfile import TemporaryDirectory
from pwnlib.context import context
from pwnlib.tubes.process import process, PIPE

program = "import os, sys; print(sys.argv[1], os.environ['DEMO_LABEL'])"
environment = {**os.environ, "DEMO_LABEL": "notes"}

with TemporaryDirectory() as directory, context.local(log_level="error"):
    with process([sys.executable, "-u", "-c", program, "sample"],
                 cwd=directory, env=environment, stdout=PIPE) as child:
        assert child.pid > 0
        assert child.recvall(timeout=3).strip() == b"sample notes"
        assert child.poll(block=True) == 0
```

### Signal the end of standard input

```python
import sys
from pwnlib.context import context
from pwnlib.tubes.process import process, PIPE

program = "import sys; data=sys.stdin.buffer.read(); sys.stdout.buffer.write(data.upper())"
with context.local(log_level="error"):
    with process([sys.executable, "-u", "-c", program], stdin=PIPE, stdout=PIPE) as child:
        child.send(b"hello")
        child.shutdown("send")
        assert child.recvall(timeout=3) == b"HELLO"
        assert child.poll(block=True) == 0
```

## Common Mistakes

- Pass arguments separately with `shell=False`. This avoids unintended shell parsing of argument values.
- A pipe and a pseudo-terminal have different buffering behavior. Use `-u` for unbuffered Python children and explicitly flush output when a prompt lacks a newline.
- Standard error is commonly merged into the tube output. Select the intended handling when parsing structured output.
- A child reading to EOF requires the sending pipe to close before it can finish. Always bound I/O waits and allow the context manager to release resources.

## Related Topics

- [Tubes and Input/Output](tubes-and-io.md)
- [Logging and Debugging](logging-and-debugging.md)
- [Python subprocess](../python/standard-library/system-and-cli/subprocess.md)
- [Python sys](../python/standard-library/system-and-cli/sys.md)

## Official References

- [Local process API](https://docs.pwntools.com/en/stable/tubes/processes.html)
- [Process source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/tubes/process.py)
