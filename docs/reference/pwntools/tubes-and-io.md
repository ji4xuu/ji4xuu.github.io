# Tubes and Input/Output

Pwntools tubes provide a buffered byte-oriented interface for communicating with streams, local processes, and authorized network services.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `io.send(data)` | Send bytes. |
| `io.sendline(data)` | Send bytes followed by a newline. |
| `io.recv(n)` | Receive up to n bytes. |
| `io.recvn(n)` | Receive exactly n bytes. |
| `io.recvline()` | Receive one line. |
| `io.recvline(drop=True)` | Receive a line without its delimiter. |
| `io.recvuntil(delim)` | Receive through a delimiter. |
| `io.recvall()` | Receive remaining output and close the tube. |
| `io.can_recv(timeout=...)` | Check whether input is available. |
| `io.settimeout(seconds)` | Set the default timeout. |
| `io.shutdown("send")` | Close the sending direction. |
| `io.close()` | Close the tube. |

## Sending and Receiving

```python
from pwn import *
import sys

program = "text=input(); print(text.upper())"

with process([sys.executable, "-u", "-c", program]) as io:
    io.sendline(b"hello")

    result = io.recvline(timeout=3)
    print(result)                 # b'HELLO\n'
```

## Receive Operations

| Method | Use |
| --- | --- |
| `recv(n)` | Available data, up to n bytes. |
| `recvn(n)` | Fixed-length binary records. |
| `recvline()` | Line-oriented output. |
| `recvuntil(delim)` | Delimiter-based records. |
| `recvall()` | Remaining output from a finite stream. |

## Bytes and Strings

```python
text = "hello"
data = text.encode()

text = data.decode()
```

## Common Mistakes

- `sendline()` appends a newline; `send()` does not.
- `recv(n)` does not guarantee n bytes.
- Receive operations generally return bytes.
- An empty result may indicate a timeout.
- EOF may raise EOFError.
- `recvall()` closes the tube after collecting its output.
- Use bounded timeouts when reading from a stream.
- Only connect to services you are authorized to use.

## Related Topics

- [Local Process Interaction](local-process-interaction.md)
- [Packing and Unpacking](packing-and-unpacking.md)

## Official References

- [Tube API](https://docs.pwntools.com/en/stable/tubes.html)
