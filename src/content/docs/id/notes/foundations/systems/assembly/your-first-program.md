---
title: "Your First Program"
description: "Catatan awal pwn.college tentang register x86-64, mov, syscall Linux, ABI, assemble, link, dan executable."
---

## Assembly, Register, dan Syscall

Sebelum masuk ke challenge, kita perlu memahami dulu apa yang sebenarnya dijalankan oleh komputer. CPU tidak memahami C, Python, atau bahasa tingkat tinggi secara langsung; pada akhirnya program harus direpresentasikan sebagai **machine instructions**. Karena machine code berupa byte dan sulit dibaca manusia, kita menggunakan **assembly** sebagai representasi tekstual yang sangat dekat dengan instruction yang benar-benar dieksekusi CPU.

Pada materi ini kita memakai arsitektur **x86-64**, yang punya sekumpulan **general-purpose registers** seperti `rax`, `rbx`, `rcx`, `rdx`, `rsi`, `rdi`, `rbp`, `rsp`, dan `r8` sampai `r15`. Register adalah storage kecil dan sangat cepat di dalam CPU yang digunakan untuk menyimpan nilai yang sedang diproses. Saat membaca assembly nanti, salah satu kebiasaan terpenting adalah terus mengikuti **nilai sedang berada di register mana, berasal dari mana, dan akan digunakan untuk apa**.

Karena x86-64 adalah arsitektur 64-bit, register seperti `rax` berukuran 64 bit atau 8 byte, tetapi kita juga bisa mengakses bagian yang lebih kecil dari register yang sama: `rax` = 64 bit, `eax` = 32 bit, `ax` = 16 bit, sedangkan `al` dan `ah` masing-masing 8 bit. Jadi `rax`, `eax`, `ax`, dan `al` bukan empat register yang benar-benar terpisah, melainkan bagian dari register yang sama. Satu perilaku penting x86-64 adalah ketika kita menulis ke register 32-bit seperti `eax`, bagian atas `rax` otomatis menjadi nol.

CPU bekerja dengan menjalankan **instruction** yang memanipulasi nilai tersebut. Pwn.college menggunakan **Intel syntax**, sehingga bentuk umumnya adalah `instruction destination, source`; misalnya `mov rax, 60` berarti menyalin nilai `60` ke `rax`, sedangkan `mov rdi, rsi` berarti menyalin nilai dari `rsi` ke `rdi`. `mov` sebenarnya lebih tepat dipahami sebagai **copy**, karena nilai pada source tidak hilang setelah disalin. Dari sini kita mulai membangun cara berpikir data-flow: `source -> destination -> digunakan oleh instruction berikutnya`.

Program juga perlu berinteraksi dengan operating system untuk melakukan hal seperti membaca file, menulis output, membuat process, atau keluar dari program. Interaksi ini dilakukan melalui **system call**, sementara **ABI** menentukan register mana yang harus berisi nomor syscall dan argumennya; pada Linux x86-64, `rax` menyimpan nomor syscall dan `rdi` menyimpan argumen pertama. Assembly yang kita tulis sendiri masih berupa source code, sehingga nantinya perlu di-**assemble** menjadi object file lalu di-**link** menjadi executable ELF yang dapat dijalankan Linux.

## Challenge Notes

**C1** -> `mov dest, source` untuk menyalin nilai dari `source` ke `dest`, misalnya `mov rax, 60`.

**C2** -> **System call** adalah mekanisme program untuk meminta layanan dari kernel/OS seperti `read`, `write`, atau `exit`; pada Linux x86-64, **ABI menetapkan `rax` untuk menyimpan nomor syscall** agar kernel tahu operasi mana yang diminta, lalu instruction `syscall` digunakan untuk menyerahkan kontrol ke kernel dan menjalankan request tersebut, misalnya `rax = 60` berarti syscall `exit`.

**C3** -> Selain nomor syscall di `rax`, system call juga bisa membutuhkan **argumen** yang diletakkan di register sesuai Linux x86-64 ABI; untuk `exit`, argumen pertama berupa **exit code** disimpan di `rdi`, sehingga `mov rdi, 42; mov rax, 60; syscall` berarti meminta kernel menjalankan `exit(42)`.

**C4** -> Source assembly belum bisa langsung dijalankan; alurnya adalah tulis kode di `program.s` dengan entry point `_start` -> **assemble** memakai `as -o program.o program.s` untuk mengubahnya menjadi object file `.o` berisi machine code -> **link** memakai `ld -o program program.o` untuk menghasilkan executable ELF `program` -> jalankan dengan `./program`.

**C5** -> Nilai tidak harus berasal dari immediate value; kita juga bisa **menyalin nilai antar-register** dengan `mov dest, source`, misalnya jika challenge memberikan suatu nilai di `rsi` dan kita ingin menjadikannya exit code, gunakan `mov rdi, rsi` -> `mov rax, 60` -> `syscall`, sehingga nilai dari `rsi` diteruskan ke `rdi` sebagai argumen pertama syscall `exit`.

Maturity: `Seed`.
