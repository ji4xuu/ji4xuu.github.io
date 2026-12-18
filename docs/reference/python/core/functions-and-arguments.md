# Functions and Arguments

Functions bind arguments according to their signatures, execute a body, and return a value or `None`.

## Quick Reference

| Syntax | Result and behavior |
| --- | --- |
| `def f(x, y=0):` | Define a function with an optional parameter. |
| `def f(x, /, y=0, *, scale=1):` | Positional-only `x`, positional or keyword `y`, keyword-only `scale`. |
| `def f(*args, **kwargs):` | Collect positional arguments into a tuple and keyword arguments into a dictionary. |
| `f(*values, **options)` | Expand an iterable and a mapping into function arguments. |
| `return value` | Return a value and exit the function. |
| `return a, b` | Return multiple values as a tuple. |
| `lambda x: expression` | Create a function consisting of a single expression. |
| `def f(x: int) -> int:` | Annotate parameter and return types. |
| `@decorator` | Apply a decorator to a function. |
| `if __name__ == "__main__":` | Execute entry-point code only when running the module as the main program. |

## Parameters and Arguments

```python
def scale(x, offset=0, factor=1):
    return (x + offset) * factor

assert scale(3) == 3
assert scale(3, 1, 2) == 8
assert scale(3, factor=2) == 6
assert scale(3, offset=1, factor=2) == 8

# Argument unpacking
values = [3, 1]
options = {"factor": 2}

assert scale(*values, **options) == 8
```

### Positional-Only and Keyword-Only Parameters

```python
def scale(x, /, offset=0, *, factor=1):
    return (x + offset) * factor

scale(3, offset=1, factor=2)  # 8
# scale(x=3)                 # TypeError
# scale(3, 1, 2)             # TypeError
```

### Variable-Length Arguments

```python
def collect(*args, **kwargs):
    return args, kwargs

args, kwargs = collect(1, 2, 3, name="Alice", age=21)

assert args == (1, 2, 3)
assert kwargs == {"name": "Alice", "age": 21}
```

## Return Values

```python
def calculate(a, b):
    return a + b, a * b

total, product = calculate(3, 4)

assert total == 7
assert product == 12
```

## Lambda Functions

```python
square = lambda x: x ** 2
assert square(3) == 9

pairs = [(1, 5), (2, 3), (3, 1)]

sorted(pairs, key=lambda pair: pair[1])
# [(3, 1), (2, 3), (1, 5)]
```

## Default Arguments

```python
def append_value(value, items=None):
    if items is None:
        items = []

    items.append(value)
    return items

assert append_value(1) == [1]
assert append_value(2) == [2]
```

## Script Entry Point

```python
def main():
    print("Program started")

if __name__ == "__main__":
    main()
```

## Common Mistakes

- Default arguments are evaluated once at function definition, not on every call. Avoid mutable defaults such as `[]` or `{}`.
- Arguments bind object references. Mutating a passed list can affect the caller, while rebinding the local parameter does not.
- A function without an explicit return value returns `None`.
- Passing the same parameter both positionally and by keyword normally raises `TypeError`.
- Type annotations are not automatically enforced by Python.
- Closures capture variables rather than freezing their current values. Use `lambda i=i: i` to capture the current value of a loop variable.
- The main guard prevents entry-point code from executing when a module is imported.

## Related Topics

- [Classes and Objects](classes-and-objects.md)
- [functools](../standard-library/iteration-and-collections/functools.md)
- [argparse](../standard-library/system-and-cli/argparse.md)
- [multiprocessing](../standard-library/concurrency/multiprocessing.md)

## References

- [Defining Functions](https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions)
- [Function Definitions](https://docs.python.org/3.12/reference/compound_stmts.html#function-definitions)