# Environment

The Ji4x workspace contains repository checkouts, environment specifications, and local research documentation. Its computational environment is the existing `cry` Conda environment. This page records the environment observed on 2026-12-18.

## Organization

`$JI4X_HOME` represents the root of the Ji4x workspace. `$CONDA_PREFIX` represents the installed `cry` environment when selected.

| Location | Role |
| --- | --- |
| `$JI4X_HOME/` | Local workspace and project metadata in `pyproject.toml`. |
| `$JI4X_HOME/vendor/` | Upstream Git source checkouts. |
| `$JI4X_HOME/env/` | Environment definitions, inventory snapshots, and installation documentation. |
| `$JI4X_HOME/env/activate.sh` | Existing environment activation helper documented in the local workspace. |
| `$CONDA_PREFIX/bin/` | Python, SageMath, native tools, and standalone executables. |
| `$CONDA_PREFIX/lib/python3.12/site-packages/` | Python package files, distribution metadata, and editable installation records. |
| `$CONDA_PREFIX/conda-meta/` | Installed Conda package records, versions, dependencies, and owned file lists. |

## Runtime versions

| Component | Version | Evidence |
| --- | --- | --- |
| Conda environment | `cry` | Existing environment directory and package records. |
| Python | 3.12.16 | Installed `python` Conda record and interpreter file. |
| SageMath | 10.9 | Installed `sage` and `sagelib` records and executable/package paths. |
| Conda target platform | `linux-64` | Existing explicit environment specification. |

The workspace uses SageMath as its primary computational mathematics environment. Python libraries and native mathematical backends coexist within `cry`. The website has its own MkDocs development dependencies declared in its repository.

## Dependency management

The existing `env/cry-environment.yml` declares 35 direct dependencies and uses the `conda-forge` channel with `nodefaults`. All 35 declared dependencies have matching installed Conda package records. The current Python distribution metadata also contains seven entries outside Conda's recorded file ownership.

| Local source (relative to `$JI4X_HOME`) | Recorded information |
| --- | --- |
| `env/README.md` | Environment organization and existing installation conventions. |
| `env/cry-environment.yml` | Direct Conda dependencies and channel policy. |
| `env/cry-linux-64-explicit.txt` | Historical platform-specific explicit package specification. |
| `env/cry-package-versions.json` | Recorded package versions. |
| `env/cry-inventory-2026-11-09.json` | Historical environment inventory. |
| `env/native-tools-manifest.json` | Recorded native tool builds and provenance. |
| `UPSTREAMS.md` | Upstream project provenance. |
| `ATTRIBUTIONS.md` | Existing upstream attributions. |
| `pyproject.toml`, `vendor/*/pyproject.toml`, `vendor/*/setup.py` | Local project and packaging metadata, where present. |

The environment YAML is the direct dependency declaration. Installed records establish the observed current state. Historical snapshots and explicit specifications document earlier states and may differ from the live environment.

### Installed package metadata

| Count | Records |
| --- | ---: |
| Installed Conda package records | 431 |
| Python distribution entries | 202 |
| Python distribution metadata owned by Conda packages | 195 |
| Python distribution entries outside recorded Conda ownership | 7 |
| Combined installation metadata records | 438 |

The combined count is 431 Conda records plus seven Python distributions outside Conda's recorded ownership. A Conda package can own Python distribution files, so adding all 202 Python distributions would double-count many installations.

The seven additional distribution entries are `gf2bv`, `texttable`, `igraph`, `lll_cvp`, `ji4x`, `pyzbar`, and `cuso`. Editable registration for `ji4x` requires confirmation of the intended import namespace. Two standalone native executables are recorded separately in the [tool inventory](tools.md). The counts include registered package metadata and native runtime dependencies. The master inventory groups related packages by project or tool.

## Inventory methodology

The inventory uses local README files, repository revision metadata, declared package configuration, Conda records, Python distribution metadata, file existence, and static binary inspection. Native tool hashes were compared with existing records. The project rows summarize the software most relevant to the workspace, the environment files and installed package records retain the full dependency-level detail.

No discovered project scripts were executed, no inspected third-party packages were imported, and no network services were contacted. Runtime functionality remains unverified.

## Related Topics

- [Tool inventory](tools.md)
- [Python Reference](../reference/python/index.md)
- [SageMath Reference](../reference/sage/index.md)
