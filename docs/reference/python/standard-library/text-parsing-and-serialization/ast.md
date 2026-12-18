# ast

`ast` represents Python syntax as an abstract syntax tree. `literal_eval` parses supported literal values, and `parse` exposes syntax nodes for analysis.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `ast.literal_eval(text_or_node)` | Return a supported Python literal value such as a string, number, list, dict, tuple, set, bool or None. |
| `ast.parse(source,filename='<unknown>',mode='exec')` | Return an AST. Mode `eval` parses one expression and `exec` parses statements. |
| `ast.dump(node,indent=None,include_attributes=False)` | Render the tree for debugging or inspection. |
| `ast.walk(node), ast.iter_child_nodes(node)` | Traverse descendant nodes or direct children. |
| `isinstance(node,ast.Name), node.id` | Inspect the type and fields of a syntax node. |
| `ast.NodeVisitor` | Implement type-specific traversal methods. |

## Examples

```python
import ast

record = ast.literal_eval('{"count": 3, "values": (1, 2)}')
assert record == {"count": 3, "values": (1, 2)}
tree = ast.parse("total = quantity * price")
names = {node.id for node in ast.walk(tree) if isinstance(node, ast.Name)}
assert names == {"total", "quantity", "price"}
try:
    ast.literal_eval("2 + 3")
except ValueError:
    pass
else:
    raise AssertionError("expected a non-literal error")
```

## Common Mistakes

- `literal_eval` intentionally accepts literals and a limited set of forms, such as negative numbers. It does not evaluate arbitrary arithmetic, names or function calls.
- Malformed input can raise `SyntaxError` or `ValueError`. Deep or large input can consume substantial resources. Limit inputs.
- `parse` constructs a tree without executing the source. Node types and fields can change between Python versions.
- For interoperable data interchange use JSON. Do not substitute `eval` for a data parser.

## Related Topics

- [json](json.md)
- [Functions and Arguments](../../core/functions-and-arguments.md)
- [re](re.md)

## References

- [ast — Python documentation](https://docs.python.org/3.12/library/ast.html)
