# Groups and Group Operations

A Sage group is a parent representing a set with a group operation and identity. Permutation groups provide a concrete finite example, with elements represented by permutations acting on a finite set.

## Quick Reference

| Syntax or API | Result and behavior |
| --- | --- |
| `SymmetricGroup(n), CyclicPermutationGroup(n)` | Construct familiar finite permutation groups. |
| `G.gens(), G.gen(i)` | Inspect distinguished group generators. |
| `G.one(), G.identity()` | Return the identity element. |
| `G.order(), G.is_abelian()` | Inspect group size and commutativity. |
| `G('(1,2,3)'), g.parent()` | Construct a permutation by its cycle notation and inspect its group parent. |
| `g*h, ~g, g**k` | Compose group elements, take an inverse, or compute a group power. |
| `g.order(), g.is_one()` | Return element order and test whether it is the identity. |
| `G.subgroup(generators), g in H` | Construct a generated subgroup or test membership. |

## Examples

Inspect a small permutation group and an element's order.

```python
from sage.all import SymmetricGroup

G = SymmetricGroup(4)
g = G("(1,2,3)")
h = G("(1,4)")
e = G.one()
assert G.order() == 24
assert g.parent() is G
assert not G.is_abelian()
assert g.order() == 3
assert g**3 == e
assert g * (~g) == e
assert g*h != h*g
assert g(1) == 2
```

Create a cyclic group and one of its subgroups.

```python
from sage.all import CyclicPermutationGroup

G = CyclicPermutationGroup(6)
g = G.gen(0)
H = G.subgroup([g**2])
assert G.order() == 6
assert G.is_abelian()
assert g.order() == 6
assert H.order() == 3
assert g**2 in H
assert g not in H
assert H.one() in H
```

## Explanation

The order of a finite group is its cardinality. The order of a group element is the smallest positive exponent that produces the identity. In a finite group the element order divides the group order.
Different groups may implement different operations. Permutation-group multiplication is composition, while additive groups such as elliptic-curve points use addition and integer scalar multiplication.

## Common Mistakes

- Distinguish `G.order()` from `g.order()`. They generally refer to different quantities.
- Permutation labels here start at 1, whereas list indices start at zero. Check the domain of a permutation before evaluating it.
- Group generators generate the group algebraically and do not necessarily enumerate all of its elements.
- Permutation composition conventions can differ between systems. Check the action on points when transferring permutations between libraries.

## Related Topics

- [Mathematical Types, Parents, and Coercion](../fundamentals/parents-and-coercion.md)
- [Finite Fields and Extensions](../rings-and-fields/finite-fields.md)
- [Elliptic Curves](../elliptic-curves/curve-arithmetic.md)

## Official References

- [Permutation group implementations](https://doc.sagemath.org/html/en/reference/groups/sage/groups/perm_gps/permgroup.html)
- [Named permutation groups](https://doc.sagemath.org/html/en/reference/groups/sage/groups/perm_gps/permgroup_named.html)
