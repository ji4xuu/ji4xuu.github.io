---
title: "Nibbling on Numbers"
description: "Catatan pwn.college tentang bits, bytes, nibbles, signed/unsigned integers, two's complement, binary, dan hexadecimal."
---

## Bits, Bytes, dan Two's Complement

Komputer pada akhirnya hanya menyimpan dan memproses **bits**, yaitu `0` dan `1`; 8 bits membentuk satu **byte**, sedangkan 4 bits membentuk satu **nibble**. Sekumpulan bits tidak memiliki makna bawaan: bit pattern yang sama bisa kita interpretasikan sebagai unsigned integer, signed integer, hexadecimal, karakter, instruction, dan sebagainya. Jadi inti materi ini adalah memahami bagaimana kita **merepresentasikan dan menginterpretasikan angka dari bit pattern yang sama**.

Untuk angka positif, binary bekerja seperti sistem bilangan biasa tetapi berbasis 2: setiap posisi bernilai `1, 2, 4, 8, 16, ...`. Sebuah value dengan `n` bits memiliki `2^n` kemungkinan bit pattern, sehingga 8-bit unsigned bisa merepresentasikan `0` sampai `2^8 - 1 = 255`, 16-bit sampai `65535`, dan 32-bit sampai `2^32 - 1`. Notasi biasanya dibedakan dengan prefix: `0b` untuk binary, `0x` untuk hexadecimal, dan tanpa prefix untuk decimal.

Masalahnya muncul ketika kita ingin menyimpan angka negatif. Komputer modern umumnya menggunakan **two's complement**, sehingga bit pattern yang sama dapat diinterpretasikan sebagai signed atau unsigned tanpa mengubah cara dasar CPU melakukan arithmetic. Untuk signed `n`-bit, bit paling kiri (**MSB**) menjadi penanda: jika `0`, nilainya non-negative; jika `1`, interpretasi signed-nya adalah `unsigned_value - 2^n`. Karena itu `11111111` sebagai unsigned adalah `255`, tetapi sebagai signed 8-bit adalah `255 - 256 = -1`; secara umum signed `n`-bit memiliki range `-2^(n-1)` sampai `2^(n-1)-1`.

Kebalikannya, jika kita ingin **encode angka negatif menjadi two's complement**, kita bisa menghitung `value + 2^n` lalu mengubah hasilnya ke binary sepanjang `n` bits; misalnya `-5` pada 8-bit menjadi `-5 + 256 = 251 = 11111011`. Cara lain yang ekuivalen adalah mengambil binary dari nilai positifnya, **flip semua bit lalu tambah 1**. Konsep yang sama berlaku di semua ukuran: 8, 16, 32, sampai register 64-bit seperti `rax`.

Binary nyaman untuk CPU tetapi terlalu panjang untuk manusia, sehingga kita sering memakai **hexadecimal (base 16)**. Karena `16 = 2^4`, tepat **1 digit hex = 4 bits = 1 nibble**, sehingga **2 digit hex = 8 bits = 1 byte**; misalnya `1110 0011` dapat langsung dipetakan menjadi `e3` atau `0xe3`. Hubungan ini membuat binary ke hex jauh lebih mudah daripada binary ke decimal, dan untuk data lebih panjang kita cukup mengubah setiap kelompok 4 bits secara berurutan.

## Challenge Notes

**C1** -> **Decode two's complement 8-bit**: sebuah byte memiliki 256 bit pattern (`0..255` unsigned), tetapi sebagai signed range-nya `-128..127`; jika MSB `0`, baca seperti unsigned biasa, sedangkan jika MSB `1`, hitung `unsigned_value - 2^8`, misalnya `11111111 = 255 - 256 = -1`.

**C2** -> Konsep two's complement tidak khusus 8-bit dan berlaku sama pada **16-bit**; unsigned range-nya `0..65535`, signed range-nya `-32768..32767`, dan jika MSB `1` kita decode dengan `unsigned_value - 2^16`, misalnya binary dapat dikonversi dulu lewat Python (`0b...`) lalu dikurangi `65536`.

**C3** -> Prinsip yang sama diperluas ke **32-bit**: unsigned range `0..2^32-1`, signed range `-2^31..2^31-1`, dan bit pattern dengan MSB `1` diinterpretasikan sebagai `unsigned_value - 2^32`; ukuran berubah, tetapi aturan two's complement tetap sama.

**C4** -> Sekarang arahnya dibalik: untuk **encode signed integer ke two's complement n-bit**, angka non-negative tinggal diubah ke binary dan di-pad sampai `n` bits, sedangkan angka negatif dihitung sebagai `value + 2^n` atau ekuivalen dengan **flip bits + 1**, misalnya `-5 + 256 = 251 = 11111011` pada 8-bit.

**C5** -> **Binary ke hex** mudah karena `1 hex digit = 4 bits`; untuk mengubah satu byte binary menjadi hex, bagi menjadi dua nibble lalu convert masing-masing, misalnya `1110 0011` -> `e 3` -> `0xe3`, sehingga satu byte selalu dapat ditulis sebagai dua digit hex.

**C6** -> Untuk data multi-byte, prinsipnya tinggal dilanjutkan dari kiri ke kanan: **setiap 4 bits menjadi satu digit hex dan setiap 8 bits menjadi dua digit hex**, misalnya `1110 0011 0101 1010 1001 0000` -> `e3 5a 90` -> `0xe35a90`.

**C7** -> **Hex ke binary** adalah mapping yang sama tetapi dibalik: setiap satu digit hex harus dikembangkan menjadi tepat 4 bits, termasuk leading zero; misalnya `0x0a` -> `0000 1010` -> `00001010`, sehingga setiap dua digit hex selalu menghasilkan satu byte penuh.

**C8** -> **Mixed conversions** menggabungkan semuanya: satu bit pattern yang sama dapat dibaca sebagai unsigned decimal, signed decimal, hexadecimal, atau two's-complement binary; kuncinya bukan menganggap representasinya berbeda data, tetapi memahami bahwa **bits-nya sama dan yang berubah hanyalah cara kita menginterpretasikannya**.

Maturity: `Seed`.
