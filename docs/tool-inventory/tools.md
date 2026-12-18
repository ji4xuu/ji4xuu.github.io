# Tools

Inventory snapshot: 2026-12-18. The table covers all declared direct Conda dependencies, selected mathematical and native libraries, additional registered Python distributions, local repositories, and documented standalone tools. The [environment records](environment.md) provide the broader package inventory, including transitive dependencies.

Locations under `vendor/` are relative to `$JI4X_HOME`. Locations prefixed with `cry:` are relative to that environment's `$CONDA_PREFIX`. `cry Python:` denotes an import namespace under `lib/python3.12/site-packages/` or an editable source location. Dependency lists summarize important declared dependencies. License entries reflect local metadata and license files. Upstream links are taken from locally available project or package records.

| Availability | Entries | Meaning |
| --- | ---: | --- |
| Installed | 60 | Conda or Python distribution metadata and associated files present. |
| Installed + checkout | 2 | Installed distribution and a corresponding local source repository present. |
| Installed editable + checkout | 1 | Editable distribution and its source checkout present. |
| Editable metadata only | 1 | Distribution registration present, import namespace requires confirmation. |
| Source checkout | 3 | Local Git source present, corresponding installation unconfirmed. |
| Standalone | 2 | Executable present outside the package records. |
| **Total** | **69** | Grouped software entries. |

Package presence was established using metadata and filesystem inspection. Runtime behavior, importability, linkage at runtime, and compatibility remain untested. `UNKNOWN` indicates missing evidence and `NEEDS CONFIRMATION` indicates incomplete or conflicting evidence. Where a compiled artifact's implementation language is uncertain, the table uses `Native`.

## Computational mathematics

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Python](https://docs.python.org/3.12/) | 3.12.16 | cry: `bin/python3.12` | C/Python | OpenSSL, libffi, SQLite, zlib | Interpreter and standard library | Python-2.0 | Installed |
| [SageMath](https://doc.sagemath.org/) | 10.9 (`sage`, `sagelib`) | cry: `bin/sage`, Python `sage` | Python/Cython + native | `sagelib`, NumPy, SciPy, SymPy, PARI, GAP, Singular, GMP, FLINT | Primary exact and symbolic mathematics environment | GPL-2.0-or-later | Installed |
| [NumPy](https://numpy.org/doc/) | 2.5.4 | cry Python: `numpy` | Python + native | BLAS, LAPACK | Numerical arrays and vectorized operations | BSD-3-Clause | Installed |
| [SciPy](https://docs.scipy.org/doc/scipy/) | 1.18.1 | cry Python: `scipy` | Python + native | NumPy, BLAS, LAPACK | Numerical linear algebra and scientific algorithms | BSD-3-Clause | Installed |
| [SymPy](https://sympy.org/) | 1.14.0 | cry Python: `sympy` | Python | mpmath, gmpy2 (Conda) | Exact symbolic algebra | BSD-3-Clause | Installed |
| [mpmath](http://mpmath.org/doc/current/) | 1.4.1 | cry Python: `mpmath` | Python | Python | Arbitrary-precision numerical arithmetic | BSD-3-Clause | Installed |
| [gmpy2](https://github.com/gmpy2/gmpy2) | 2.3.2 | cry Python: `gmpy2` | Python + native | GMP, MPFR, MPC | Multiprecision integer, rational, real and complex arithmetic | LGPL-3.0-or-later | Installed |
| [python-flint](https://python-flint.readthedocs.io/en/latest/) | 0.8.0 | cry Python: `flint` | Python + native | FLINT, GMP, MPFR | Exact polynomials, matrices and arithmetic | MIT | Installed |
| [galois](https://github.com/mhostetter/galois) | 0.4.11 | cry Python: `galois` | Python | NumPy, Numba, typing_extensions | Finite-field arrays and polynomial arithmetic | MIT | Installed |
| [Z3](https://github.com/Z3Prover/z3) | 5.1.0.0 Python, 5.1.0 native | cry Python: `z3`, `bin/z3` | Python + native | `libz3` 5.1.0 | Symbolic constraint solving | MIT | Installed |
| [Numba](https://github.com/numba/numba) | 0.68.0 | cry Python: `numba` | Python + native | llvmlite, NumPy | JIT compilation of numerical Python | BSD-2-Clause | Installed |
| [CVXOPT](https://cvxopt.org/userguide) | 1.3.3 | cry Python: `cvxopt` | Python + native | BLAS, LAPACK, GLPK, SuiteSparse | Convex optimization | GPL-3.0-or-later | Installed |

## Native arithmetic and computer algebra backends

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GMP](https://gmplib.org/) | 6.3.0 | cry: `lib/libgmp.so` | Native C API | C/C++ runtime | Multiprecision integer and rational arithmetic | GPL-2.0-or-later OR LGPL-3.0-or-later | Installed |
| [MPFR](https://www.mpfr.org/) | 4.2.2 | cry: `lib/libmpfr.so` | C | GMP | Correctly rounded multiprecision real arithmetic | LGPL-3.0-only | Installed |
| [MPC](https://www.multiprecision.org/) | 1.4.0 | cry: `lib/libmpc.so` | C | GMP, MPFR | Multiprecision complex arithmetic | LGPL-3.0-or-later | Installed |
| [FLINT (`libflint`)](http://flintlib.org) | 3.3.1 | cry: `lib/libflint.so` | Native C API | GMP, MPFR | Exact number-theory algorithms | LGPL-3.0-or-later | Installed |
| [OpenBLAS](https://github.com/OpenMathLib/OpenBLAS) | 0.3.34 | cry: `lib/libopenblas.so` | Native | Fortran runtime, C runtime | Optimized numerical linear algebra | BSD-3-Clause | Installed |
| [BLAS interface (`libblas`)](https://github.com/conda-forge/blas-feedstock) | 3.11.0 | cry: `lib/libblas.so` | Native interface | libopenblas | BLAS implementation selection | BSD-3-Clause | Installed |
| [LAPACK interface (`liblapack`)](https://github.com/conda-forge/blas-feedstock) | 3.11.0 | cry: `lib/liblapack.so` | Native interface | libblas | LAPACK implementation selection | BSD-3-Clause | Installed |
| [Eigen](https://libeigen.gitlab.io/) | 5.0.1 | cry: `include/eigen3` | C++ | None declared | Template linear algebra library | MPL-2.0 | Installed |
| [NTL](https://libntl.org/doc/tour.html) | 11.6.0 | cry: `lib/libntl.so` | C++ | GMP, gf2x | Number theory and polynomial arithmetic | LGPL-2.1-or-later | Installed |
| [GNU Scientific Library](http://www.gnu.org/software/gsl/) | 2.7 | cry: `lib/libgsl.so` | Native | BLAS | Numerical mathematical algorithms | GPL-3.0-or-later | Installed |
| [M4RI](https://github.com/malb/m4ri) | 20250128 | cry: `lib/libm4ri.so` | Native | libpng, C runtime | Dense binary-field matrix arithmetic | GPL-2.0-or-later | Installed |
| [M4RIE](https://github.com/malb/m4rie) | 20250128 | cry: `lib/libm4rie.so` | Native | M4RI, libpng, zlib | Dense characteristic-two extension-field matrices | GPL-2.0-or-later | Installed |
| [LinBox](https://github.com/linbox-team/linbox) | 1.7.1 | cry: `lib/liblinbox.so` | C++ | Givaro, GMP, FLINT, NTL, M4RI/M4RIE, BLAS | Exact linear algebra | LGPL-2.1-or-later | Installed |
| [Givaro](https://github.com/linbox-team/givaro) | 4.2.1 | cry: `lib/libgivaro.so` | C++ | GMP | Algebraic arithmetic | GPL-2.0-or-later | Installed |
| [PARI/GP](https://pari.math.u-bordeaux.fr/dochtml/html-stable/) | 2.17.3 | cry: `bin/gp` | Native + GP | GMP, OpenSSL, readline, PARI data packages | Computational number theory | GPL-2.0-or-later | Installed |
| [CyPari2](https://github.com/sagemath/cypari2) | 2.2.4 | cry Python: `cypari2` | Python/Cython | PARI, GMP, cysignals | Python interface to PARI | GPL-2.0-or-later | Installed |
| [Singular](https://www.singular.uni-kl.de/) | 4.4.1.p5 | cry: `bin/Singular` | Native + Singular language | GMP, FLINT, MPFR, NTL, cddlib | Polynomial algebra and ideal computations | GPL-2.0-or-later | Installed |
| [GAP](https://docs.gap-system.org/doc/ref/chap0_mj.html) | 4.15.1 (`gap-core`, `gap-defaults`) | cry: `bin/gap` | Native + GAP language | GMP, readline, zlib | Computational group theory and discrete algebra | GPL-2.0-or-later | Installed |
| [Maxima](http://maxima.sourceforge.net/documentation.html) | 5.49.0 | cry: `bin/maxima` | Lisp | ECL, GMP, readline | Symbolic and numerical expressions | GPL-2.0-or-later | Installed |
| [Giac](http://www-fourier.ujf-grenoble.fr/~parisse/giac.html) | 1.9.0.21 | cry: `bin/giac` | Native | GMP, MPFR, GSL, PARI, NTL, BLAS/LAPACK | Computer algebra | GPL-3.0-or-later | Installed |

## Lattices and polynomial-system utilities

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [fplll](https://github.com/fplll/fplll) | 5.5.0 | cry: `bin/fplll` | Native | GMP, MPFR, QD | Integer lattice mathematics | LGPL-2.1-or-later | Installed |
| [fpylll](https://github.com/fplll/fpylll) | 0.6.4 | cry Python: `fpylll` | Python + native | fplll, cysignals, GMP, MPFR, NumPy | Python interface to lattice algorithms | GPL-2.0-or-later | Installed |
| [flatter](https://github.com/keeganryan/flatter) | UNKNOWN, historical build commit `d2b8026f29b4` | cry: `bin/flatter` | Native | libflatter, GMP, OpenMP, C++ runtime (ELF metadata) | Integer lattice computation utility | NEEDS CONFIRMATION (historical MIT claim) | Standalone |
| [msolve](https://github.com/algebraic-solving/msolve) | 0.11.0 (historically recorded, current binary hash matches) | cry: `bin/msolve` | Native | libneogb, FLINT, MPFR, GMP, OpenMP (ELF metadata) | Polynomial-system computation utility | GPL v2 text recorded historically, exact grant NEEDS CONFIRMATION | Standalone |

## Cryptography, bit representation, process I/O, and graphs

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [PyCryptodome](https://www.pycryptodome.org) | 3.23.0 | cry Python: `Crypto` | Python + native | GMP, C runtime (Conda) | Cryptographic primitives, keys and hashes | BSD-2-Clause (Conda), Python metadata also says Public Domain | Installed |
| [cryptography](https://cryptography.io/) | 50.0.2 | cry Python: `cryptography` | Python + native | OpenSSL, cffi | Cryptographic interfaces and key serialization | Apache-2.0 AND BSD-3-Clause AND PSF-2.0 AND MIT | Installed |
| [python-ecdsa](http://github.com/tlsfuzzer/python-ecdsa) | 0.19.2 | cry Python: `ecdsa` | Python | six, gmpy2 (Conda) | Elliptic-curve signature APIs | MIT | Installed |
| [bitarray](https://github.com/ilanschnell/bitarray) | 3.12.3 | cry Python: `bitarray` | Python + native | Python, C runtime | Compact bit sequences | PSF-2.0 | Installed |
| [Pwntools](https://pwntools.com) | 4.15.0 | cry Python: `pwn`, `pwnlib` | Python | requests, psutil, pyelftools, pyserial (selected) | Binary representation and local process interaction | MIT (Conda), distribution metadata notes mixed GPL/BSD | Installed |
| [cysignals](https://github.com/sagemath/cysignals) | 1.12.6 | cry Python: `cysignals` | Python + native | Python, C/C++ runtime | Signal handling for native extensions | LGPL-3.0-or-later | Installed |
| [OpenSSL](https://docs.openssl.org/master/) | 3.6.5 | cry: `bin/openssl` | Native | CA certificates, C runtime | Cryptography and TLS library | Apache-2.0 | Installed |
| [NetworkX](https://networkx.org/documentation/stable/) | 3.7 | cry Python: `networkx` | Python | Python | Graph models and algorithms | BSD-3-Clause | Installed |
| [igraph](https://python.igraph.org) | 1.0.0 Python, 0.10.17 Conda native record | cry Python: `igraph`, native Conda package | Python + native | texttable (Python), GMP, ARPACK, GLPK, BLAS (native record) | Graph computation | GPL-2.0-or-later (native), Python metadata says GPL (scope UNKNOWN) | Installed |

## Working environment and supporting libraries

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [texttable](https://github.com/foutaise/texttable/) | 1.7.2 | cry Python: `texttable` | Python | None declared | Text table rendering | MIT | Installed |
| [tqdm](https://tqdm.github.io) | 4.70.1 | cry Python: `tqdm` | Python | Python, platform-specific optional dependencies | Progress display | MPL-2.0 and MIT | Installed |
| [pytest](https://docs.pytest.org/en/latest/) | 9.2.0 | cry Python: `pytest` | Python | pluggy, packaging, iniconfig, Pygments | Test runner | MIT | Installed |
| [pip](https://pip.pypa.io/en/stable/) | 26.2.2 | cry Python: `pip` | Python | setuptools, wheel (Conda) | Python package installer | MIT | Installed |
| [Requests](https://requests.readthedocs.io) | 2.34.2 | cry Python: `requests` | Python | urllib3, certifi, charset-normalizer, idna | HTTP client | Apache-2.0 | Installed |
| [IPython](https://ipython.readthedocs.io/) | 9.18.0 | cry Python: `IPython` | Python | traitlets, prompt-toolkit, jedi, Pygments | Interactive Python shell | BSD-3-Clause | Installed |
| [JupyterLab](https://jupyterlab.readthedocs.io) | 4.6.5 | cry Python: `jupyterlab` | Python + JavaScript | jupyter-server, ipykernel, tornado, traitlets | Notebook and interactive workspace interface | BSD-3-Clause | Installed |
| [Matplotlib](https://matplotlib.org) | 3.11.2 | cry Python: `matplotlib` | Python + native | NumPy, contourpy, Pillow, kiwisolver, fonttools | Scientific plotting | PSF-2.0 | Installed |
| [pyzbar](https://github.com/NaturalHistoryMuseum/pyzbar/) | 0.1.9 | cry Python: `pyzbar` | Python + native binding | ZBar runtime (availability UNKNOWN), no unconditional Python 3.12 requirements | Barcode and QR-code decoding | MIT | Installed |

## Native build tools

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GNU Make](https://www.gnu.org/software/make/manual/) | 4.4.1 | cry: `bin/make` | Native | C runtime | Build automation | GPL-3.0-or-later | Installed |
| [CMake](https://cmake.org/documentation) | 4.4.5 | cry: `bin/cmake` | Native | libcurl, libuv, zlib, zstd | Build configuration and generation | BSD-3-Clause | Installed |
| [Ninja](https://ninja-build.org/) | 1.13.2 | cry: `bin/ninja` | Native | C/C++ runtime | Build execution | Apache-2.0 | Installed |
| [pkg-config](http://www.freedesktop.org/wiki/Software/pkg-config/) | 0.29.2 | cry: `bin/pkg-config` | Native | C runtime | Library build metadata discovery | GPL-2.0-or-later | Installed |
| [GNU Autoconf](https://www.gnu.org/software/autoconf/manual/autoconf.html) | 2.72 | cry: `bin/autoconf` | M4/shell | M4, Perl | Portable configure-script generation | GPL-3.0-or-later | Installed |
| [GNU Automake](https://www.gnu.org/software/automake/manual/automake.html) | 1.19 | cry: `bin/automake` | Build scripts | M4, Autoconf, Perl | Portable Makefile generation | GPL-3.0-or-later | Installed |
| GNU Libtool (upstream UNKNOWN) | 2.5.4 | cry: `bin/libtool` | Native/build scripts | libltdl, C runtime | Portable library build tooling | GPL-2.0-or-later | Installed |
| [GNU compiler toolchain](https://gcc.gnu.org/) | 16.2.0 (GCC, G++, GFortran implementation packages) | cry: `bin/` compiler executables | C/C++/Fortran toolchain | binutils, sysroot, GCC runtimes | Compile native dependencies | GPL-3.0-only WITH GCC-exception-3.1 | Installed |

## Ji4x repositories

| Project / upstream | Version / revision | Location / namespace | Language | Main dependencies | Purpose | License metadata | Availability |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ji4x (upstream UNKNOWN) | 0.1.0 (declared and registered editable metadata) | `.`, declared namespace `ji4x` | Python project metadata | No project dependencies declared, setuptools build requirement | Local research workspace and packaging scaffold | UNKNOWN | Editable metadata only, import namespace NEEDS CONFIRMATION |
| [cuso](https://github.com/keeganryan/cuso) | 0.4.0, checkout `fb2747d2105a` | `vendor/cuso`, cry Python `cuso` | Python | fpylll, igraph (manifest), SageMath integration documented | Specialized polynomial mathematics research utilities | LGPL-3.0-or-later | Installed + checkout |
| [gf2bv](https://github.com/maple3142/gf2bv) | 0.1.0, checkout `4357db5cae0d` | `vendor/gf2bv`, cry Python `gf2bv` | Python/C | M4RI, setuptools (build) | Binary-field linear system representation | GPL v2 LICENSE text, exact grant NEEDS CONFIRMATION | Installed + checkout |
| [lll_cvp](https://github.com/maple3142/lll_cvp) | 0.0.1, checkout `b9b4f474307c` | `vendor/lll_cvp`, cry Python `lll_cvp` | Python/Sage | No declared project dependencies, README references SageMath and flatter | Integer lattice mathematics utilities | UNKNOWN | Installed editable + checkout |
| [lattice-based-cryptanalysis](https://github.com/josephsurin/lattice-based-cryptanalysis) | 0.1.0, `v0.1.0`, checkout `5b0541dcfd47` | `vendor/lattice-based-cryptanalysis`, declared `lbc_toolkit` | Python/Sage | `sagemath-standard >= 9.8` (manifest) | Lattice-oriented research reference collection | MIT | Source checkout |
| [crypto-attacks](https://github.com/jvdsn/crypto-attacks) | Declared version UNKNOWN, checkout `d42a3df980bf` | `vendor/crypto-attacks/`, source collection | Python/Sage | SageMath with Python 3.9 and PyCryptodome (README) | Cryptographic research source archive | MIT | Source checkout |
| [Inequality Solving with CVP](https://github.com/rkm0959/Inequality_Solving_with_CVP) | Declared version UNKNOWN, checkout `81a5f77671ab` | `vendor/Inequality_Solving_with_CVP/`, namespace UNKNOWN | Sage | SageMath (README/source format), formal dependency manifest UNKNOWN | Mathematical research collection involving integer lattices | UNKNOWN, no LICENSE/COPYING found | Source checkout |

## Metadata notes

- `ji4x` has editable distribution metadata, but the declared import package could not be found in the expected source layouts.
- The registered `gf2bv` distribution references a different local source location. Its version matches the Ji4x checkout's declared version, the source equivalence requires confirmation.
- `flatter` and `msolve` are present in the Conda environment's binary directory. Their SHA-256 hashes match the recorded native-tools snapshot. The listed build revision or version comes from that local record.
- `pyzbar` has installed distribution files. Availability of its required native ZBar library is UNKNOWN.
- The Python `igraph` distribution and the native Conda `igraph` record have separate versions. Their runtime relationship is UNKNOWN.
- Exact license grants for several local projects and standalone binaries remain unconfirmed. The GNU GPL version 2 text alone is insufficient to establish an "or later" grant.
- Historical attribution records mention an additional Coppersmith research project. Current checkout or installed distribution availability is UNKNOWN. It is excluded from the project count.

## Overlapping mathematical functionality

| Area | Available tools | Practical distinction |
| --- | --- | --- |
| Exact arithmetic | SageMath, Python integers, SymPy, gmpy2, FLINT, PARI/GP | Sage supplies integrated exact domains. The other libraries expose standalone arithmetic or specialized backends. |
| Symbolic and polynomial algebra | SageMath, SymPy, Singular, Maxima, Giac, python-flint, msolve | General symbolic interfaces overlap with specialized polynomial computation. |
| Finite fields and exact matrices | SageMath, galois, NTL, Givaro, M4RI/M4RIE, LinBox, gf2bv | Sage provides integrated mathematical domains, specialized libraries expose particular field or matrix representations. |
| Numerical mathematics | NumPy, SciPy, mpmath, OpenBLAS, LAPACK, Eigen, GSL, CVXOPT | Different array interfaces, precision models, optimization routines, and underlying numerical kernels. |
| Integer lattices | SageMath, fplll, fpylll, flatter, lll_cvp | Several interfaces and implementations cover integer lattice mathematics. |
| Graphs | NetworkX, igraph, SageMath | Multiple graph representations and graph algorithms are available. |

SageMath is the primary computational mathematics environment. Check its existing capabilities and underlying libraries before developing a separate implementation.

## Related Topics

- [Python Reference](../reference/python/index.md)
- [SageMath Reference](../reference/sage/index.md)
- [PyCryptodome Reference](../reference/cryptodome/index.md)
- [Pwntools Reference](../reference/pwntools/index.md)
- [Environment](environment.md)
