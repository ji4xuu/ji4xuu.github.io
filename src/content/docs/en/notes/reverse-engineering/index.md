---
title: "Reverse Engineering"
description: "Reverse engineering notes for binaries, assembly, compiler behavior, and program reconstruction."
---

Reverse Engineering is the pillar for understanding programs from the reader's side: binaries, assembly, compiler output, control flow, data flow, and behavior that must be reconstructed.

Notes in this section focus on machine models, observation, reconstruction, and verification.

## Focus

- machine-level models;
- assembly and calling conventions;
- static analysis;
- dynamic analysis;
- compiler patterns;
- algorithm reconstruction;
- connections between RE, cryptography, pwn, and implementation review.

## Note Principle

```text
concept -> machine model -> inspect -> reconstruct -> verify
```

Maturity: `Seed`.
