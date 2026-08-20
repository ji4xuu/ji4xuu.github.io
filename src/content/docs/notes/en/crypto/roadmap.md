---
title: "Cryptography Roadmap"
description: "English notes on applied cryptography, mathematics, engineering, and CTF."
---

This roadmap keeps the learning direction sharp without locking a specialization too early.

I do not need to make a final choice between BUILD crypto and BREAK crypto yet. The first priority is a common applied cryptography core.

## Common Core

BUILD crypto means understanding design, implementation, correctness, optimization, and research engineering.

BREAK crypto means understanding failed assumptions, protocol flaws, implementation bugs, cryptanalysis, audits, and exploits.

Both require the same base: mathematics, primitives, engineering, and adversarial reasoning.

## Phase 1: Foundations

- Number theory and modular arithmetic.
- Groups, rings, fields, and finite fields.
- Linear algebra for coding theory, lattice intuition, and ZK-related systems.
- Probability, randomness, and security games.
- Python or SageMath for quick experiments.

## Phase 2: Core Applied Crypto

- RSA.
- Diffie-Hellman and discrete logarithms.
- Elliptic curve cryptography.
- Symmetric cryptography and modes of operation.
- PRNGs and entropy failures.
- Signatures, commitments, and secret sharing.
- Security notions and attack models.

## Phase 3: Modern Crypto

- Sigma protocols and Fiat-Shamir.
- Polynomial commitments.
- SNARKs, STARKs, and Bulletproofs.
- MPC.
- FHE.
- PQC and lattice-based cryptography.

## Output

Each mature topic should end as:

```text
notes + implementation + attack/failure mode + references
```
