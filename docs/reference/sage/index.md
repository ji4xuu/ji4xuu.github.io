# SageMath

A computational mathematics reference targeting SageMath 10.9, with explicit mathematical domains, small reproducible examples, and syntax for frequently used operations.

## Categories

- [Sage Fundamentals](fundamentals/index.md) — Preparsed syntax, executable script forms, exact and approximate numeric types, and coercion between mathematical parents.
- [Number Theory](number-theory/index.md) — Exact integer and rational operations, congruences, modular inverses, prime testing, and factorization.
- [Rings and Fields](rings-and-fields/index.md) — Explicit coefficient domains and arithmetic over integers, rationals, residue rings, and finite field extensions.
- [Polynomials](polynomials/index.md) — Create polynomial rings, perform arithmetic and find roots over the intended coefficient domain.
- [Linear Algebra](linear-algebra/index.md) — Exact matrices, vector spaces, row reduction, linear equations, and homogeneous solution spaces.
- [Abstract Algebra](abstract-algebra/index.md) — Group elements, generators, ideal membership, and quotient structures.
- [Computational Algebra](computational-algebra/index.md) — Monomial orders, polynomial equations, Gröbner bases, membership, and small systems over explicit fields.
- [Lattices](lattices/index.md) — Integer row modules, lattice membership, changes of basis, and LLL reducedness.
- [Elliptic Curves](elliptic-curves/index.md) — Weierstrass models, coefficient fields, group identity, point operations, and finite-field curve properties.

## Running the examples

Activate your existing SageMath environment and confirm its version with `sage --version`. Code blocks use standard Python syntax and explicit Sage imports unless they are labeled **Sage preparser syntax**.

- Run standard Python examples with `python example.py` using the Python interpreter in the active SageMath environment.
- Run Sage preparser examples with `sage example.sage`, or enter them in the Sage prompt.
- Use exact constructors such as `ZZ`, `QQ`, and `GF` when the mathematical domain matters. See [Mathematical Types, Parents, and Coercion](fundamentals/parents-and-coercion.md).

The examples target the installed SageMath 10.9 API. The linked HTML reference manual may document a newer release, and individual signatures can also be inspected with `help()` in the active 10.9 environment.

## Frequently used topics

- [Sage Syntax and the Preparser](fundamentals/syntax-and-preparser.md) and [Mathematical Types, Parents, and Coercion](fundamentals/parents-and-coercion.md).
- [Modular arithmetic and CRT](number-theory/modular-arithmetic.md), [Zmod](rings-and-fields/modular-rings.md), and [finite fields and extensions](rings-and-fields/finite-fields.md).
- [Polynomial ring construction](polynomials/polynomial-rings.md), [polynomial operations](polynomials/polynomial-operations.md), and [changing coefficient domains](polynomials/coefficient-domains.md).
- [Matrix and vector construction](linear-algebra/matrices-and-vectors.md), [solving linear systems](linear-algebra/linear-systems.md), and [LLL basis reduction](lattices/lll-reduction.md).

## Related reference

- [Python Reference](../python/index.md) for general-purpose language and library APIs.

## Official References

- [SageMath reference manual](https://doc.sagemath.org/html/en/reference/)
- [SageMath tutorial](https://doc.sagemath.org/html/en/tutorial/)
- [SageMath 10.9 release](https://github.com/sagemath/sage/releases/tag/10.9)
