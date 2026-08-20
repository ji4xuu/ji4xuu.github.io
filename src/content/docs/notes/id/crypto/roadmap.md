---
title: "Roadmap Cryptography"
description: "Catatan bahasa Indonesia untuk applied cryptography, matematika, engineering, dan CTF."
---

Roadmap ini menjaga arah belajar tetap tajam tanpa mengunci spesialisasi terlalu cepat.

Saya belum perlu memilih final antara BUILD crypto atau BREAK crypto. Yang perlu dibangun dulu adalah common core applied cryptography.

## Common Core

BUILD crypto berarti memahami desain, implementasi, correctness, optimisasi, dan research engineering.

BREAK crypto berarti memahami asumsi yang gagal, protocol flaw, implementation bug, cryptanalysis, audit, dan exploit.

Keduanya butuh fondasi yang sama: matematika, primitive, engineering, dan adversarial reasoning.

## Fase 1: Fondasi

- Number theory dan modular arithmetic.
- Groups, rings, fields, dan finite fields.
- Linear algebra untuk coding theory, lattice intuition, dan ZK-related systems.
- Probability, randomness, dan security games.
- Python atau SageMath untuk eksperimen cepat.

## Fase 2: Core Applied Crypto

- RSA.
- Diffie-Hellman dan discrete logarithm.
- Elliptic curve cryptography.
- Symmetric cryptography dan modes of operation.
- PRNG dan entropy failure.
- Signatures, commitments, dan secret sharing.
- Security notions dan attack models.

## Fase 3: Modern Crypto

- Sigma protocols dan Fiat-Shamir.
- Polynomial commitments.
- SNARK, STARK, dan Bulletproofs.
- MPC.
- FHE.
- PQC dan lattice-based cryptography.

## Output

Setiap topik matang harus berakhir sebagai:

```text
notes + implementation + attack/failure mode + references
```
