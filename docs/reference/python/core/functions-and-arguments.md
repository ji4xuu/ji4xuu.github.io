# Functions and Arguments

Functions bind arguments according to their signature and return a value or `None`. Use keyword-only parameters for explicit options, annotations for interfaces, and the main guard for importable scripts.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `def f(x, /, y=0, *, scale=1)` | Positional-only `x`, positional or keyword `y`, keyword-only `scale`. |
| `def f(*args, **kwargs)` | Collect extra positional values as a tuple and extra keyword values as a dictionary. |
| `f(*values, **options)` | Expand an iterable and mapping into call arguments. |
| `return value` | Return a value and exit. Multiple comma-separated values form a tuple. |
| `lambda x: expression` | Create a function from a single expression. |
| `def f(x: int) -> int` | Annotate parameter and return types. Python normally does not enforce annotations. |
| `@decorator` | Bind the decorated name to the decorator's returned value. |
| `if __name__ == '__main__':` | Run command-line entry code only when the module is executed as the main program. |

## Examples

```python
def scale_value(x: int, /, offset: int = 0, *, factor: int = 1) -> int:
    return (x + offset) * factor

assert scale_value(3, factor=2) == 6
assert scale_value(*[3, 1], **{"factor": 2}) == 8

def append_value(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

assert append_value(1) == [1]
assert append_value(2) == [2]

def main():
    assert scale_value(2, offset=1) == 3

if __name__ == "__main__":
    main()
```

## Common Mistakes

- Default expressions are evaluated once when the function is defined. Use `None` as a sentinel for an optional mutable input.
- Arguments bind object references. Mutating a passed list can affect the caller. Rebinding a local variable does not.
- A closure captures variables, not a frozen value of every expression. Use `lambda i=i: i` when capturing a loop's current index.
- The main guard is essential for importable scripts and for launching child processes on spawn-based platforms.

## Related Topics

- [Classes and Objects](classes-and-objects.md)
- [functools](../standard-library/iteration-and-collections/functools.md)
- [argparse](../standard-library/system-and-cli/argparse.md)
- [multiprocessing](../standard-library/concurrency/multiprocessing.md)

## References

- [Defining functions](https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions)
- [Function definitions](https://docs.python.org/3.12/reference/compound_stmts.html#function-definitions)
