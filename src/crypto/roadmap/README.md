# Cryptography Roadmap

This roadmap is a working structure for the next 12-18 months. It is not a final specialization decision.

## Common Core

The common core is designed to keep both directions open:

- **BUILD crypto**: implementation, correctness, optimization, protocol engineering, research engineering.
- **BREAK crypto**: cryptanalysis, audits, protocol flaws, CTF crypto, adversarial review.

## Phase 1: Foundations

- Number theory and modular arithmetic.
- Groups, rings, fields, and finite fields.
- Linear algebra for coding theory, lattices, and ZK-related systems.
- Probability, randomness, and security games.
- Python and SageMath for exploration.

## Phase 2: Core Applied Cryptography

- RSA and common implementation mistakes.
- Diffie-Hellman and discrete logarithm problems.
- Elliptic curve cryptography.
- Symmetric cryptography and modes of operation.
- PRNGs and entropy failures.
- Signatures, commitments, and secret sharing.
- Security notions and attack models.

## Phase 3: Modern Crypto Exploration

- Sigma protocols and Fiat-Shamir.
- Polynomial commitments.
- SNARKs, STARKs, and Bulletproofs.
- MPC.
- FHE.
- PQC and lattices.

## Output Standard

For each mature topic, the target output is:

```text
notes + implementation + attack/failure mode + references
```

If a topic only has reading notes, it is not mature yet.
