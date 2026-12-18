# Local Process Interaction

The process interface launches a local program and exposes its input and output as a tube.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `process(argv)` | Launch a local program. |
| `process(argv, cwd=directory)` | Set the working directory. |
| `process(argv, env=environment)` | Specify environment variables. |
| `with process(...) as io` | Manage process resources automatically. |
| `io.pid` | Child process ID. |
| `io.poll()` | Exit status, or None while running. |
| `io.wait_for_close(timeout=...)` | Wait for tube closure. |
| `io.shutdown("send")` | Signal end of input. |
| `io.close()` | Close the process tube. |

## Starting a Local Process

```python
from pwn import *
import sys

# Python script using the current interpreter
io = process([sys.executable, "-u", "demo.py"])

# Python script with an explicit command
io = process(["python3", "-u", "demo.py"])

# Sage script requiring the Sage preparser
io = process(["sage", "demo.sage"])
```

For a regular Python file importing SageMath:

```python
# demo.py
from sage.all import *

print(ZZ(5)**2)
```

Run it using the Python interpreter from the SageMath environment.

## Commands and Arguments

Each item in the argument list represents a separate command-line argument.

```python
io = process([sys.executable, "-u", "demo.py", "10"])
```

The `-u` option disables Python output buffering.


## Passing Arguments

```python
program = "import sys; print(sys.argv[1])"

with process([sys.executable, "-u", "-c",
              program, "sample"]) as io:
    print(io.recvall(timeout=3))
```

## Process Lifecycle

```python
with process([sys.executable, "-u", "-c", "print(123)"]) as io:
    print(io.pid)
    print(io.recvall(timeout=3))
    print(io.poll())
```

## Common Mistakes

- Prefer explicit argument lists over shell command strings.
- Child output buffering can affect when bytes become available.
- Python's `-u` option enables unbuffered output.
- Standard error may be merged with standard output.
- Programs reading until EOF require the input direction to be closed.
- Use context managers and bounded I/O timeouts.

## Related Topics

- [Tubes and Input/Output](tubes-and-io.md)
- [Logging and Debugging](logging-and-debugging.md)
- [Python subprocess](../python/standard-library/system-and-cli/subprocess.md)

## Official References

- [Local Process API](https://docs.pwntools.com/en/stable/tubes/processes.html)
