---
title: "The Stack"
description: "Catatan pwn.college tentang rsp, argc, argv, stack offsets, double dereference, dan pop."
---

## Stack Pointer, argc, argv, dan pop

Setelah memahami memory secara umum, sekarang kita masuk ke satu region memory yang selalu sudah tersedia ketika program berjalan: **the stack**. Stack digunakan sebagai storage sementara selama eksekusi program, dan pada x86-64 register `rsp` (**stack pointer**) menyimpan address yang dianggap sebagai bagian paling atas dari stack saat ini. Karena `rsp` sendiri hanyalah sebuah address, semua konsep memory sebelumnya tetap berlaku: `[rsp]` berarti membaca nilai pada address yang sedang ditunjuk `rsp`, `[rsp+8]` berarti membaca 8 byte setelahnya, dan seterusnya.

Ketika sebuah program baru dijalankan, kernel sudah mengisi stack dengan informasi tentang bagaimana program tersebut dipanggil. Pada entry point program, `[rsp]` berisi **`argc` (argument count)**, yaitu jumlah command-line arguments termasuk nama program itu sendiri; setelahnya terdapat pointer-pointer **`argv`** menuju string masing-masing argument. Secara sederhana layout awalnya adalah `[rsp] = argc`, `[rsp+8] = argv[0]`, `[rsp+16] = argv[1]`, dan seterusnya, sehingga menjalankan `./program hello world` menghasilkan `argc = 3`.

Karena nilai `argv` yang berada di stack adalah **pointer**, bukan isi argument secara langsung, mengambil sebuah argument membutuhkan pemahaman pointer/dereference dari materi Memory. Misalnya `[rsp+16]` memberi kita `argv[1]`, tetapi nilainya masih berupa address menuju string argument pertama; untuk mengambil data sebenarnya kita perlu mengikuti pointer tersebut lagi, misalnya `mov rdi, [rsp+16]` -> `mov rdi, [rdi]`. Jadi stack juga menjadi contoh nyata bagaimana memory dapat berisi address yang menunjuk ke memory lain.

Stack biasanya dipandang sebagai kumpulan nilai 8-byte karena kita bekerja di x86-64, sehingga offset yang sering muncul adalah `+8`, `+16`, `+24`, dan seterusnya, walaupun secara fisik memory tetap hanyalah kumpulan byte yang contiguous. Address juga tetap hanyalah angka: `[rsp+8]` mengakses address yang lebih besar dari `rsp`, sedangkan `[rsp-8]` mengakses address yang lebih kecil. Cara pandang ini lebih aman daripada terlalu bergantung pada diagram stack yang digambar vertikal: cukup bayangkan `rsp` sebagai suatu angka dan offset sebagai arithmetic terhadap address tersebut.

Stack juga memiliki instruction khusus seperti **`pop`**. `pop rdi` pada x86-64 secara konseptual melakukan dua hal sekaligus: membaca `[rsp]` ke `rdi`, lalu menaikkan `rsp` sebesar 8 byte sehingga sekarang menunjuk nilai berikutnya; jadi kira-kira setara dengan `mov rdi, [rsp]` -> `add rsp, 8`. Data lama sebenarnya masih ada di memory, tetapi sudah tidak dianggap berada di top of stack karena `rsp` telah bergerak melewatinya.

## Challenge Notes

**C1** -> `rsp` (**stack pointer**) menunjuk top of the stack, dan saat program baru dijalankan `[rsp]` berisi **`argc`**, yaitu jumlah command-line arguments termasuk nama program; jadi kita bisa membaca argument count dengan `mov rdi, [rsp]` lalu menggunakannya sebagai exit code.

**C2** -> Stack tetap merupakan memory biasa sehingga kita bisa mengakses data relatif terhadap `rsp` menggunakan **offset**; `[rsp+8]` membaca 8 byte setelah top, `[rsp+16]` membaca 16 byte setelahnya, dst., sehingga jika secret disimpan 128 byte setelah `rsp`, cukup gunakan `mov rdi, [rsp+128]`.

**C3** -> Setelah `argc`, stack menyimpan **pointer-pointer `argv`**, bukan isi argument secara langsung; `[rsp+8] = argv[0]` menunjuk nama program dan `[rsp+16] = argv[1]` menunjuk argument pertama, sehingga untuk membaca actual data kita perlu **double dereference**: `mov rdi, [rsp+16]` mengambil pointer `argv[1]` -> `mov rdi, [rdi]` mengikuti pointer tersebut dan mengambil datanya.

**C4** -> `pop dest` adalah instruction khusus stack yang sekaligus mengambil value dari top of stack dan memajukan stack pointer; `pop rdi` secara konseptual sama dengan `mov rdi, [rsp]` -> `add rsp, 8`, sehingga value lama masuk ke `rdi` dan `rsp` sekarang menunjuk value berikutnya.

Maturity: `Seed`.
