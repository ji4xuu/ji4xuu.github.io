---
title: "Abstract Algebra"
description: "Catatan abstract algebra untuk struktur yang muncul di cryptography dan security reasoning."
---

Abstract algebra penting karena banyak primitive cryptography bekerja di atas struktur, bukan angka biasa.

## Kenapa Penting

Contoh koneksinya:

- group untuk Diffie-Hellman dan elliptic curve;
- ring dan field untuk polynomial arithmetic;
- finite field untuk ECC, coding theory, dan ZK;
- quotient ring untuk beberapa skema lattice dan homomorphic encryption.

## Topik Awal

- Sets, functions, dan relations.
- Groups dan subgroups.
- Cyclic groups.
- Homomorphism dan isomorphism.
- Rings dan ideals.
- Fields dan finite fields.
- Polynomial rings.

## Artifact

- Catatan yang menghubungkan struktur algebra ke use case crypto.
- Computation kecil memakai SageMath.
- Contoh attack atau bug jika struktur dipakai secara keliru.

## Status

Maturity: `Seed`.
