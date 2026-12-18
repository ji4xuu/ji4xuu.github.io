# Inequality Solving with CVP

This research repository explores integer linear inequalities in the context of the closest vector problem (CVP). Its README describes the mathematical motivation and includes a collection of competition-oriented research examples.

## Assessment

| Property | Local evidence |
| --- | --- |
| Checkout | `vendor/Inequality_Solving_with_CVP`, revision `81a5f77671ab` |
| Version | UNKNOWN |
| Installation | Source checkout |
| Package / import namespace | UNKNOWN |
| License | UNKNOWN, no license file found |
| Runtime | Unverified |

## Mathematical scope

The conceptual problem involves integer linear relations constrained by bounds. Relevant abstractions include integer matrices, lattices, distances between vectors, and feasible solutions of inequalities. The README discusses heuristic behavior and problem-specific conditions. Existence of a feasible solution and heuristic success are distinct mathematical questions.

## Source organization

| Path relative to checkout | Role |
| --- | --- |
| `README.md` | Mathematical background and limitations |
| Root Sage source | Research implementation |
| `Special_Case/` | Additional research cases |
| Example directories | Seven observed competition-oriented example directories |

No dedicated test directory, package manifest, or formal dependency declaration was found. The examples were observed through the source layout.

## Environment and limitations

- SageMath is the primary documented environment. The root implementation uses Sage source format.
- Exact Python and SageMath supported versions are UNKNOWN.
- SageMath 10.9 is present in `cry`. Compatibility with this checkout is unverified.
- No matching installed distribution was found.
- The scope is specialized, with case-dependent assumptions and heuristic limitations.
- lll_cvp's local README explicitly credits this repository as an inspiration.

## Related Topics

- [lll_cvp](lll_cvp.md)
- [Lattices in SageMath](../../reference/sage/lattices/index.md)

## Official References

- [Inequality Solving with CVP upstream repository](https://github.com/rkm0959/Inequality_Solving_with_CVP)
