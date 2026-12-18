# Classes and Objects

Classes group operations with state. Instances hold their own attributes, while class attributes and methods are shared through attribute lookup. Python supports composition, inheritance, descriptors and special methods.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `class Name:` | Define a class object and its namespace. |
| `__init__(self, ...)` | Initialize a newly created instance. The initializer must return `None`. |
| `self.attr, Class.attr` | Access instance or class attributes through attribute lookup. |
| `@property` | Expose a computed getter (and optional setter) through attribute syntax. |
| `@classmethod, @staticmethod` | Receive the class as the first argument, or receive no implicit argument. |
| `class Child(Parent), super()` | Inherit behavior and delegate through the method resolution order. |
| `__repr__, __eq__, __len__` | Define representation, equality and length behavior. |
| `getattr(obj, name, default), isinstance(obj, cls)` | Inspect an attribute with an optional fallback and test class membership. |

## Examples

```python
class Buffer:
    def __init__(self, data=b""):
        self.data = bytearray(data)

    @property
    def size(self):
        return len(self.data)

    @classmethod
    def from_hex(cls, text):
        return cls(bytes.fromhex(text))

    def __len__(self):
        return self.size

first = Buffer.from_hex("0102")
second = Buffer()
first.data.append(3)
assert len(first) == 3 and len(second) == 0
assert first.size == 3 and isinstance(first, Buffer)
```

## Common Mistakes

- A mutable class attribute is shared across instances unless shadowed. Initialize per-instance containers inside `__init__`.
- An instance method is bound to its instance. `Class.method(instance, ...)` is an equivalent explicit call.
- Class inheritance uses a method resolution order. Prefer composition when a relationship does not require substitutability.
- Defining `__eq__` can make instances unhashable unless an appropriate hash is defined. Avoid mutable hash keys.

## Related Topics

- [Functions and Arguments](functions-and-arguments.md)
- [Data Types and Type Conversion](data-types.md)
- [collections](../standard-library/iteration-and-collections/collections.md)

## References

- [Classes](https://docs.python.org/3.12/tutorial/classes.html)
- [Data model and special methods](https://docs.python.org/3.12/reference/datamodel.html)
