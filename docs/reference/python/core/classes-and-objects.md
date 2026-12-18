# Classes and Objects

Classes organize related state and behavior into reusable objects. Instance attributes usually represent individual object state, while class attributes are shared through attribute lookup.

Python supports composition, inheritance, method binding, properties, and operator customization through special methods.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `class Name:` | Define a class and its namespace. |
| `__init__(self, ...)` | Initialize a newly created instance. Must return `None`. |
| `self.attr` | Access an attribute through an instance. |
| `Class.attr` | Access an attribute through a class. |
| `@property` | Expose a method through attribute syntax. |
| `@name.setter` | Define how a property handles assignment. |
| `@classmethod` | Define a method receiving the class as its first argument. |
| `@staticmethod` | Define a method receiving no implicit instance or class argument. |
| `class Child(Parent):` | Define a class inheriting from another class. |
| `super()` | Delegate attribute lookup through the method resolution order. |
| `getattr(obj, name, default)` | Retrieve an attribute with an optional fallback. |
| `setattr(obj, name, value)` | Assign an attribute dynamically. |
| `hasattr(obj, name)` | Check whether an attribute can be retrieved. |
| `delattr(obj, name)` | Delete an attribute. |
| `isinstance(obj, cls)` | Check whether an object is an instance of a class or its subclass. |
| `issubclass(Child, Parent)` | Check whether a class is a subclass of another class. |
| `vars(obj)` | Return the object's `__dict__`, if available. |

## Class and Instance Attributes

```python
class Counter:
    created = 0

    def __init__(self, value=0):
        self.value = value
        Counter.created += 1

    def increment(self, step=1):
        self.value += step


a = Counter(10)
b = Counter(20)

a.increment(5)

assert a.value == 15
assert b.value == 20
assert Counter.created == 2
```

`created` is a class attribute, while `value` is an instance attribute.

Assigning an attribute through an instance may shadow an existing class attribute without modifying the class.

```python
class Example:
    value = 10


a = Example()
b = Example()

a.value = 20

assert a.value == 20
assert b.value == 10
assert Example.value == 10
```

## Instance, Class, and Static Methods

```python
class Buffer:
    def __init__(self, data=b""):
        self.data = bytearray(data)

    def append(self, value):
        self.data.append(value)

    @classmethod
    def from_hex(cls, text):
        return cls(bytes.fromhex(text))

    @staticmethod
    def valid_byte(value):
        return isinstance(value, int) and 0 <= value <= 255


buf = Buffer.from_hex("0102")
buf.append(3)

assert buf.data == bytearray([1, 2, 3])
assert Buffer.valid_byte(255)
assert not Buffer.valid_byte(256)
```

| Method type | Implicit argument | Typical purpose |
| --- | --- | --- |
| Instance method | `self` | Read or modify instance state. |
| Class method | `cls` | Alternative constructors and class-level operations. |
| Static method | None | Related utilities that require neither instance nor class state. |

An instance method is automatically bound to its instance.

```python
buf.append(4)

# Equivalent explicit call
Buffer.append(buf, 4)
```

## Properties

Properties provide attribute-style access while retaining control over how values are computed or assigned.

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

    @property
    def square(self):
        return self.width == self.height


rect = Rectangle(3, 4)

assert rect.area == 12
assert not rect.square

rect.height = 3

assert rect.area == 9
assert rect.square
```

A setter can validate or transform a value during assignment.

```python
class Counter:
    def __init__(self, value=0):
        self.value = value

    @property
    def value(self):
        return self._value

    @value.setter
    def value(self, new_value):
        if new_value < 0:
            raise ValueError("value must be nonnegative")

        self._value = new_value


counter = Counter(10)
counter.value = 20

assert counter.value == 20
```

## Inheritance

Inheritance allows a subclass to extend or override behavior defined by another class.

```python
class Shape:
    def __init__(self, name):
        self.name = name

    def describe(self):
        return self.name


class Circle(Shape):
    def __init__(self, radius):
        super().__init__("circle")
        self.radius = radius

    def describe(self):
        return f"{super().describe()}: radius={self.radius}"


circle = Circle(5)

assert circle.name == "circle"
assert circle.describe() == "circle: radius=5"

assert isinstance(circle, Shape)
assert isinstance(circle, Circle)
assert issubclass(Circle, Shape)
```

`super()` follows the class's method resolution order (MRO), rather than necessarily referring to a single direct parent.

```python
assert Circle.mro() == [Circle, Shape, object]
```

## Special Methods

Special methods, commonly called dunder methods, define how objects interact with built-in operations and Python syntax.

| Special method | Associated operation |
| --- | --- |
| `__init__(self, ...)` | Instance initialization. |
| `__repr__(self)` | `repr(obj)` |
| `__str__(self)` | `str(obj)` |
| `__len__(self)` | `len(obj)` |
| `__bool__(self)` | `bool(obj)` |
| `__eq__(self, other)` | `obj == other` |
| `__lt__(self, other)` | `obj < other` |
| `__hash__(self)` | `hash(obj)` |
| `__getitem__(self, key)` | `obj[key]` |
| `__setitem__(self, key, value)` | `obj[key] = value` |
| `__contains__(self, item)` | `item in obj` |
| `__iter__(self)` | `iter(obj)` |
| `__next__(self)` | `next(obj)` |
| `__call__(self, ...)` | `obj(...)` |
| `__add__(self, other)` | `obj + other` |
| `__enter__, __exit__` | Context manager (`with` statement). |

```python
class Buffer:
    def __init__(self, data=b""):
        self.data = bytearray(data)

    def __len__(self):
        return len(self.data)

    def __getitem__(self, index):
        return self.data[index]

    def __setitem__(self, index, value):
        self.data[index] = value

    def __iter__(self):
        return iter(self.data)

    def __repr__(self):
        return f"Buffer({bytes(self.data)!r})"


buf = Buffer(b"ABC")

assert len(buf) == 3
assert buf[0] == 65
assert list(buf) == [65, 66, 67]

buf[0] = 90

assert list(buf) == [90, 66, 67]
assert repr(buf) == "Buffer(b'ZBC')"
```

## Equality

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented

        return (self.x, self.y) == (other.x, other.y)


a = Point(1, 2)
b = Point(1, 2)

assert a == b
assert a is not b
```

Equality compares values according to the object's implementation, while identity compares whether two references point to the same object.

## Attribute Inspection and Manipulation

```python
class Record:
    def __init__(self, name):
        self.name = name


obj = Record("Alice")

assert getattr(obj, "name") == "Alice"
assert getattr(obj, "age", 0) == 0

assert hasattr(obj, "name")
assert not hasattr(obj, "age")

setattr(obj, "age", 21)
assert obj.age == 21

assert vars(obj) == {"name": "Alice", "age": 21}

delattr(obj, "age")
assert not hasattr(obj, "age")
```

## Common Mistakes

- Mutable class attributes are shared across instances unless shadowed. Initialize per-instance containers inside `__init__`.
- Avoid mutable default arguments such as lists and dictionaries in constructors.
- `__init__` initializes an instance rather than creating it. Object creation is handled by `__new__`.
- A method receiving `self` is an instance method, while a class method receives `cls`.
- `super()` follows the method resolution order, which is particularly important in multiple inheritance.
- Prefer composition when objects need to collaborate without requiring an inheritance relationship.
- Defining `__eq__` without an appropriate `__hash__` normally makes instances unhashable. Avoid using mutable state as a hash key.
- Return `NotImplemented` from equality or arithmetic methods when an operand type is unsupported.
- `_attribute` is a convention for non-public attributes, not enforced access control.
- `vars(obj)` requires the object to provide a `__dict__`.

## Related Topics

- [Functions and Arguments](functions-and-arguments.md)
- [Data Types and Type Conversion](data-types.md)
- [Built-in Functions](built-in-functions.md)
- [Control Flow and Iteration](control-flow-and-iteration.md)
- [collections](../standard-library/iteration-and-collections/collections.md)

## References

- [Classes](https://docs.python.org/3.12/tutorial/classes.html)
- [Data Model and Special Methods](https://docs.python.org/3.12/reference/datamodel.html)
- [Built-in Functions](https://docs.python.org/3.12/library/functions.html)