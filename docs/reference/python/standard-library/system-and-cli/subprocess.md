# subprocess

`subprocess` starts and manages child processes. Use an explicit argument list, handle exit codes and bound execution time.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `subprocess.run(args,check=False,capture_output=False,text=False,timeout=None)` | Run a child and return `CompletedProcess`. Optional checking raises on a nonzero exit. |
| `input=data, encoding='utf-8'` | Supply standard input and optionally select text encoding. |
| `cwd=path, env=mapping` | Set the working directory or replacement environment for the child. |
| `result.returncode, stdout, stderr` | Read process status and captured outputs. |
| `subprocess.Popen(args,stdout=PIPE,stderr=PIPE)` | Start a process and expose pipes for incremental interaction. |
| `process.communicate(input=None,timeout=None)` | Read available outputs, supply input and wait for completion. |
| `CalledProcessError, TimeoutExpired` | Exceptions for checked failures and elapsed time limits. |

## Examples

```python
import subprocess
import sys

result = subprocess.run(
    [sys.executable, "-c", "print(6 * 7)"],
    capture_output=True, text=True, check=True, timeout=5,
)
assert result.returncode == 0
assert result.stdout.strip() == "42"
assert result.stderr == ""

failed = subprocess.run([sys.executable, "-c", "raise SystemExit(3)"], timeout=5)
assert failed.returncode == 3
```

## Common Mistakes

- Pass separate arguments as a sequence and keep `shell=False` unless shell parsing is specifically required. Do not interpolate external text into shell commands.
- `capture_output=True` buffers all output in memory. Use appropriately bounded streaming or file destinations for large output.
- `text=True` decodes streams and can translate line endings. Omit it for binary data.
- A child may wait for pipe space if outputs are not drained. `communicate` handles ordinary finite captured streams. Explicit Popen timeout cleanup is necessary.

## Related Topics

- [sys](sys.md)
- [os](../filesystem/os.md)
- [Exception Handling](../../core/exception-handling.md)

## References

- [subprocess — Python documentation](https://docs.python.org/3.12/library/subprocess.html)
