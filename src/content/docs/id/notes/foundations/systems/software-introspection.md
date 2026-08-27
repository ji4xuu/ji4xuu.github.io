---
title: "Software Introspection"
description: "Catatan pwn.college tentang objdump, strace, GDB, runtime state, register, memory, dan kontrol execution."
---

Berdasarkan urutan 15 challenge pada modul **Software Introspection** pwn.college. ([pwn.college](https://pwn.college/computing-101/introspecting/))

## Disassembly, Tracing, dan Debugging

Sejauh ini kita banyak berada di sisi **membuat program**: menulis assembly, mengubahnya menjadi machine code, lalu menjalankannya. Sekarang arahnya dibalik: kalau kita diberi executable yang tidak kita tulis sendiri, bagaimana kita memahami apa yang sebenarnya dilakukan program tersebut? Proses mengamati dan memahami software seperti ini disebut **introspection**, dan bisa dilakukan secara statis dengan membaca binary maupun secara dinamis dengan mengamati program ketika sedang berjalan.

Untuk melihat program tanpa menjalankannya, kita bisa melakukan **disassembly**, yaitu menerjemahkan machine code dalam executable kembali menjadi assembly. Tool sederhana untuk ini adalah `objdump -d -M intel <binary>`; `-d` melakukan disassembly dan `-M intel` memastikan syntax yang kita lihat sama dengan Intel syntax yang sudah kita pelajari. Output-nya menunjukkan address instruction, raw machine-code bytes dalam hexadecimal, dan assembly instruction-nya, sehingga kita bisa mulai merekonstruksi behavior program hanya dari binary.

Tetapi static disassembly tidak selalu cukup karena beberapa informasi baru muncul saat **runtime**. `strace <program>` memungkinkan kita melihat interaksi program dengan kernel berupa system calls beserta arguments dan return value-nya, sedangkan **GDB (GNU Debugger)** memberi kontrol jauh lebih detail terhadap execution: kita bisa menghentikan program, menjalankan satu instruction, membaca atau mengubah register, serta memeriksa memory. Dengan kata lain, GDB memungkinkan kita melihat **state program pada titik tertentu dalam execution**, bukan hanya membaca instruction yang mungkin akan dijalankan.

Workflow dasar GDB adalah `gdb <binary>` -> `starti` untuk mulai tepat di instruction pertama -> `disassemble` untuk melihat code -> `stepi`/`si` untuk menjalankan satu instruction -> `print $reg` untuk membaca register atau `set $reg = value` untuk memodifikasinya. Untuk memory digunakan command `x` (**examine**), misalnya `x $rsp`; format dapat ditentukan dengan suffix seperti `/d` untuk decimal, `/a` untuk address, atau `/s` untuk string. Ini membuat konsep register, pointer, memory, dan stack dari module sebelumnya menjadi sesuatu yang sekarang bisa kita **lihat langsung ketika program sedang berjalan**.

GDB juga bisa mengontrol bagaimana program dijalankan: `run` membiarkan program berjalan normal sampai berhenti atau mencapai breakpoint, arguments bisa diberikan dengan `run arg1 arg2`, dan stdin bisa diarahkan dengan `run < file`. Program sendiri bahkan dapat sengaja berhenti untuk debugger menggunakan instruction `int3`, yang menghasilkan breakpoint. Jadi inti module ini adalah membangun toolkit awal untuk reverse engineering: **disassemble code -> observe syscalls -> run under debugger -> step execution -> inspect/modify registers and memory -> control program input and execution**.

## Challenge Notes

**C1** -> **Disassembly** mengubah machine code kembali menjadi assembly agar kita bisa memahami binary tanpa source code; gunakan `objdump -d -M intel /challenge/disassemble-me`, lalu baca instruction yang memuat secret ke `rdi` sebelum nilainya ditimpa, sambil memahami bahwa kolom hexadecimal di sebelah assembly adalah raw bytes instruction yang sebenarnya tersimpan di memory.

**C2** -> **`strace`** digunakan untuk mengamati system calls yang benar-benar dilakukan program saat runtime beserta arguments dan hasilnya; jalankan `strace /challenge/trace-me` lalu cari `alarm(value)` untuk mengetahui argument yang diberikan program kepada syscall `alarm`.

**C3** -> **GDB (GNU Debugger)** memungkinkan kita menghentikan dan menginspeksi state program selama execution; cara paling dasar memulainya adalah `gdb /challenge/debug-me`, yang membuka binary tersebut sebagai program yang akan kita debug.

**C4** -> Setelah selesai debugging, keluar dari GDB menggunakan `quit` atau shorthand `q`; ini sederhana tetapi melengkapi lifecycle dasar sesi debugger: `gdb <binary>` -> inspect/debug -> `quit`.

**C5** -> Membuka binary di GDB belum berarti program sudah berjalan; gunakan `starti` untuk **memulai execution dan berhenti pada instruction pertama**, sehingga state runtime sudah tersedia untuk diperiksa sebelum program melangkah lebih jauh.

**C6** -> Setelah program dimulai dengan `starti`, gunakan `disassemble` untuk melihat assembly program langsung dari dalam GDB; berbeda dengan `objdump` yang hanya melakukan static inspection, sekarang kita melihat code sambil memiliki akses ke **runtime state** program yang sedang dihentikan.

**C7** -> `stepi` atau `si` menjalankan **tepat satu machine instruction**, sehingga jika secret tidak terlihat di disassembly tetapi suatu instruction seperti `mov rdi, SECRET` akan memasukkannya ke register, kita bisa step melewati instruction tersebut dan kemudian menginspeksi state yang dihasilkan.

**C8** -> Register pada program yang sedang berhenti bisa dibaca menggunakan `print $register`; workflow-nya `starti` -> `stepi` sampai instruction yang diinginkan selesai -> `print $rdi`, dengan prefix `$` digunakan GDB untuk merujuk register seperti `$rax`, `$rdi`, dan `$rsp`.

**C9** -> GDB tidak hanya membaca state tetapi juga bisa **memodifikasinya** menggunakan `set $register = value`; misalnya `set $rdi = 1337` mengubah nilai `rdi` sebelum instruction berikutnya dijalankan, sehingga kita bisa memengaruhi behavior program tanpa mengubah binary-nya.

**C10** -> Dynamic debugging diperlukan ketika sebuah nilai berasal dari **runtime state** dan tidak dapat diketahui hanya dari disassembly; jika program menjalankan `pop rdi` untuk mengambil `argc` dari stack lalu langsung menimpanya, kita bisa `starti` -> `stepi` melewati `pop` -> `print $rdi` sebelum nilai tersebut hilang.

**C11** -> Kalau data tidak pernah dimuat ke register, kita bisa membaca **memory secara langsung** menggunakan `x <address>`; karena saat program mulai `$rsp` menunjuk `argc`, `x $rsp` membaca value di top of stack dan `x/d $rsp` menampilkannya sebagai decimal.

**C12** -> `x` juga dapat mengikuti pointer dan menampilkan data dengan format berbeda; karena `[rsp+16]` berisi pointer ke `argv[1]`, gunakan `x/a $rsp+16` untuk mendapatkan address argument tersebut lalu `x/s <address>` untuk dereference address itu dan membaca actual string. Secara konseptual: **stack -> pointer -> string**.

**C13** -> Program dapat sengaja menyerahkan kontrol ke debugger dengan instruction **`int3`**, yang memicu breakpoint; buat program yang melakukan `mov rdi, 1337` -> `int3`, assemble dan link menjadi ELF, lalu ketika dijalankan di bawah GDB dengan `run`, execution berhenti pada `int3` sehingga debugger dapat memeriksa `$rdi`.

**C14** -> Berbeda dengan `starti` yang langsung berhenti pada instruction pertama, `run`/`r` menjalankan program secara normal dan juga dapat menerima command-line arguments; `run pwn` membuat string `pwn` menjadi `argv[1]`, sama seperti menjalankan `<program> pwn` dari shell.

**C15** -> Input program melalui **stdin** juga dapat dikontrol dari GDB menggunakan shell-style redirection pada command `run`; misalnya `run < /challenge/secret` menjalankan program dengan isi `/challenge/secret` sebagai stdin, sehingga kita bisa mereproduksi dan menginspeksi execution program dengan input tertentu.

Maturity: `Seed`.
