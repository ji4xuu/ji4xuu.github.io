# Project Assessments

This section assesses the six external source repositories in the Ji4x workspace and the two documented standalone mathematical executables in `cry`. It summarizes local evidence as of 2026-12-18.

| Project | Primary area | Availability |
| --- | --- | --- |
| [cuso](cuso.md) | Modular polynomial mathematics research | Installed distribution and checkout |
| [gf2bv](gf2bv.md) | Binary-field linear algebra | Installed distribution and checkout |
| [lll_cvp](lll_cvp.md) | Constrained integer linear mathematics | Editable installation and checkout |
| [Lattice-based Cryptanalysis Toolkit](lattice-based-cryptanalysis.md) | Lattice-oriented cryptographic research | Source checkout |
| [crypto-attacks](crypto-attacks.md) | Cryptographic research reference collection | Source checkout |
| [Inequality Solving with CVP](inequality-solving-with-cvp.md) | Integer linear inequalities research | Source checkout |
| [flatter](flatter.md) | Integer lattice basis reduction | Standalone executable |
| [msolve](msolve.md) | Polynomial-system computation | Standalone executable |

## Evidence conventions

- **Documented** means a capability or requirement is described by a local README, package configuration, source, test, or installation record.
- **Observed** means a source file, package registration, binary, revision, or other artifact was present during this assessment.
- **Historical test evidence** means an earlier local record reports a test result.
- **Runtime verified** requires execution and a confirmed result in the current assessment. No assessed repository code or native executable was run.

Mathematical examples use synthetic data and illustrate general mathematics. The research collections are assessed through their documented mathematical scope and architecture.

All locations under `vendor/` are relative to `$JI4X_HOME`. Environment locations are relative to the `cry` environment's `$CONDA_PREFIX`. Read-only metadata inspection used the existing local README files, source structure, packaging records, and `ATTRIBUTIONS.md` / `UPSTREAMS.md`. The [master inventory](../tools.md) retains the original availability and version records.

## Related Topics

- [Environment](../environment.md)
- [SageMath Reference](../../reference/sage/index.md)
- [Python Reference](../../reference/python/index.md)
