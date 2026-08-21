---
title: "Fondasi Kriptografi"
description: "Fondasi cryptography: assumptions, primitives, security notions, dan failure modes."
---

Fondasi Kriptografi adalah tempat untuk menata ulang dasar-dasar cryptography sebelum masuk ke primitive yang lebih modern.

## Yang Harus Kuat

- Modular arithmetic.
- Group, ring, dan field.
- Finite field.
- Probability dasar.
- Randomness.
- Computational hardness.
- Security notions.
- Perbedaan antara proof model dan implementation behavior.

## Cara Mempelajari Primitive

Saat membaca sebuah primitive, saya ingin selalu bertanya:

- problem matematikanya apa;
- asumsi security-nya apa;
- input dan output-nya apa;
- bagian mana yang rawan bug;
- attack umum apa yang relevan;
- bagaimana implementasi kecilnya diuji.

## Artifact Minimal

- Satu halaman catatan.
- Satu implementasi kecil.
- Satu contoh failure mode jika relevan.
- Referensi yang bisa dilacak ulang.

Maturity: `Seed`.
