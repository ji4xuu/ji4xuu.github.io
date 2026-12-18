# Tubes and Input/Output

A tube provides a buffered byte-oriented interface for exchanging data with a stream. These examples use a child Python program running locally and demonstrate waiting for delimiters, sending lines and reading fixed-length records.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `tube.send(data), tube.sendline(data)` | Send bytes directly or append the tube's line ending before sending. |
| `tube.recv(numb, timeout=...)` | Read up to the requested number of bytes when available. |
| `tube.recvn(numb, timeout=...)` | Read exactly the requested number of bytes or return empty bytes on timeout. |
| `tube.recvline(drop=False, timeout=...)` | Read one line, optionally removing the delimiter. |
| `tube.recvuntil(delims, drop=False, timeout=...)` | Read through a specified delimiter or one of several delimiters. |
| `tube.recvall(timeout=...)` | Collect remaining output until EOF or timeout and close the tube. |
| `tube.can_recv(timeout=0), tube.settimeout(seconds)` | Check available input or set the default read timeout. |
| `tube.unrecv(data)` | Put bytes back at the front of the receive buffer. |
| `tube.shutdown('send'), tube.close()` | Close the sending direction or close the tube. |

## Examples

### Read a local prompt and respond

```python
import sys
from pwnlib.context import context
from pwnlib.tubes.process import process, PIPE

program = "print('ready>', end='', flush=True); text=input(); print('received=' + text)"
with context.local(log_level="error", timeout=3):
    with process([sys.executable, "-u", "-c", program], stdin=PIPE, stdout=PIPE) as child:
        assert child.recvuntil(b"ready>", timeout=3) == b"ready>"
        child.sendline(b"sample")
        assert child.recvline(drop=True, timeout=3) == b"received=sample"
```

### Read a fixed-length binary record

```python
import sys
from pwnlib.context import context
from pwnlib.tubes.process import process, PIPE

program = "import sys; sys.stdout.buffer.write(bytes([3]) + b'abc')"
with context.local(log_level="error", timeout=3):
    with process([sys.executable, "-u", "-c", program], stdout=PIPE) as child:
        length = child.recvn(1, timeout=3)
        assert length == bytes([3])
        assert child.recvn(length[0], timeout=3) == b"abc"
        assert child.recvall(timeout=3) == b""  # remaining output is empty
```

## Common Mistakes

- Use byte strings for tube data. Encode text explicitly when a local protocol specifies an encoding.
- `recv(n)` can return fewer than n bytes. Use `recvn(n)` for a known fixed-length record.
- A timeout returns empty bytes for buffered receive operations such as `recvn` and `recvuntil`; partially received data may remain buffered. EOF before a required record can raise `EOFError`.
- Check that the expected delimiter was received before sending a response. A child may block waiting on input, so use bounded timeouts and context managers.

## Related Topics

- [Local Process Interaction](local-process-interaction.md)
- [Context and Configuration](context-and-configuration.md)
- [Packing and Unpacking](packing-and-unpacking.md)
- [Python Input and Output](../python/core/input-and-output.md)
- [Python io](../python/standard-library/filesystem/io.md)

## Official References

- [Tube API](https://docs.pwntools.com/en/stable/tubes.html#pwnlib.tubes.tube.tube)
- [Tube source in 4.15.0](https://github.com/Gallopsled/pwntools/blob/4.15.0/pwnlib/tubes/tube.py)
