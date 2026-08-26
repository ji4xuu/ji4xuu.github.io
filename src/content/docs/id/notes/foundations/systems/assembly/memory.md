---
title: "Memory"
description: "Catatan pwn.college tentang address, pointer, dereference, load/store, offset, little-endian, stack, dan double dereference."
---

## Address, Pointer, dan Dereference

Register sangat cepat tetapi jumlahnya sedikit, sehingga program membutuhkan tempat yang jauh lebih besar untuk menyimpan data: **memory**. Dari perspektif sebuah process, memory terlihat seperti ruang alamat linear yang sangat besar; setiap **memory address menunjuk tepat satu byte**, dan address-address tersebut pada dasarnya hanyalah angka seperti `0x12345`. Ruang ini bersifat **virtual**: process tidak benar-benar memiliki RAM sebesar seluruh address space tersebut, dan OS memetakan bagian-bagian yang dibutuhkan untuk program code, libraries, stack, dynamically allocated memory, dan region lainnya.

Berbeda dengan register yang bisa kita sebut langsung seperti `rax`, data di memory diakses menggunakan **address**. Pada Intel syntax, tanda `[]` berarti mengakses data yang berada **di alamat tersebut**: `mov rdi, 31337` memasukkan angka `31337` ke `rdi`, sedangkan `mov rdi, [31337]` membaca data dari memory address `31337` ke `rdi`. Address juga bisa disimpan di register; jika `rax = 133700`, maka `mov rdi, rax` hanya menyalin angka `133700`, sementara `mov rdi, [rax]` menggunakan `133700` sebagai address lalu membaca data di sana. Register yang berisi address seperti ini disebut **pointer**, dan menggunakan `[pointer]` untuk mengambil data yang ditunjuk disebut **dereferencing**.

`mov` dapat bekerja dua arah antara register dan memory: `mov rbx, [rax]` melakukan **load** dari memory ke register, sedangkan `mov [rax], rbx` melakukan **store** dari register ke memory. Ukuran operasi mengikuti ukuran operand register; misalnya `rbx` memindahkan 64 bit/8 byte, `ebx` 32 bit/4 byte, `bx` 16 bit/2 byte, dan `bl` 8 bit/1 byte. Karena satu address merepresentasikan satu byte, membaca 8 byte dari address `0x10000` berarti menggunakan byte pada `0x10000` sampai `0x10007`.

Address yang kita dereference juga bisa dihitung menggunakan **offset**, misalnya `[rdi+8]` berarti memory yang berada 8 byte setelah address dalam `rdi`; bentuk yang lebih umum bahkan bisa berupa `[base + index*scale + offset]`. Konsep ini memungkinkan satu pointer menunjuk awal sebuah kumpulan data lalu kita memilih elemen tertentu berdasarkan posisinya. x86 juga menggunakan **little-endian**, sehingga nilai multi-byte disimpan dari byte paling rendah ke address paling kecil; misalnya `0xc001ca75` akan disimpan sebagai byte `75 ca 01 c0` pada address yang berurutan.

Salah satu region memory yang penting adalah **stack**, yaitu storage sementara yang address teratasnya disimpan di `rsp`. `push` menyimpan nilai ke stack dan menurunkan `rsp`, sedangkan `pop` mengambil nilai dari stack dan menaikkan `rsp`, sehingga stack x86 secara historis tumbuh menuju address yang lebih kecil. Untuk challenge pada bagian ini, fokus utamanya belum stack atau endianness, tetapi membangun mental model bahwa **address juga hanyalah data**: address bisa disimpan di register, disimpan lagi di memory, diberi offset, lalu didereference satu atau bahkan beberapa kali sampai kita mencapai nilai yang sebenarnya dicari.

## Challenge Notes

**C1** -> Untuk membaca data dari memory gunakan `mov dest, [address]`; `[]` berarti **dereference/read memory pada address tersebut**, sehingga jika nilai rahasia berada di address `133700`, `mov rdi, [133700]` mengambil nilai di sana ke `rdi`, lalu nilai tersebut bisa digunakan sebagai exit code.

**C2** -> Konsepnya sama dengan C1 tetapi address berubah menjadi `123400`; ini menegaskan perbedaan antara `mov rdi, 123400` yang memasukkan **angka/address itu sendiri** ke `rdi` dan `mov rdi, [123400]` yang memasukkan **nilai yang tersimpan pada address tersebut**.

**C3** -> Memory address biasanya tidak ditulis langsung di instruction, tetapi disimpan dalam register sebagai **pointer**; jika `rax` berisi address secret, maka `mov rdi, [rax]` melakukan **dereference terhadap pointer `rax`** dan mengambil nilai pada memory yang ditunjuknya, sedangkan `mov rdi, rax` hanya menyalin address-nya tanpa membaca memory.

**C4** -> Register yang menjadi pointer juga boleh langsung ditimpa oleh nilai yang ditunjuknya; jika `rdi` awalnya berisi address secret, `mov rdi, [rdi]` mengubah `rdi` dari **pointer/address** menjadi **data pada address tersebut**, menunjukkan bahwa register tidak punya tipe tetap: maknanya ditentukan oleh bagaimana nilainya digunakan.

**C5** -> Pointer bisa menunjuk awal suatu region sementara data yang kita cari berada beberapa byte setelahnya; gunakan **offset** seperti `mov rdi, [rdi+8]` untuk membaca nilai yang berada 8 byte setelah address dalam `rdi`, dengan konsep `effective address = base address + offset`.

**C6** -> Karena address sendiri hanyalah sebuah nilai, **pointer dapat disimpan di memory**; jika address `567800` menyimpan address secret, kita bisa `mov rdi, [567800]` untuk mengambil pointer tersebut lalu `mov rdi, [rdi]` untuk dereference lagi dan mendapatkan secret value. Alur datanya menjadi `memory -> address/pointer -> memory -> value`.

**C7** -> **Double dereference** menggabungkan konsep sebelumnya: jika `rax` berisi address `A`, memory di `A` berisi address `B`, dan memory di `B` berisi secret, maka kita perlu dua memory read seperti `mov rax, [rax]` -> `mov rdi, [rax]` untuk mengikuti rantai `rax -> A -> B -> secret`, yaitu pola **pointer-to-pointer** yang akan sering muncul saat membaca struktur data dan binary nyata.

Maturity: `Seed`.
