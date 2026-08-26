## Your First Program 

C1 -> `mov dest, source` untuk menyalin nilai dari `source` ke `dest`, misalnya `mov rax, 60`.

C2 -> **System call** adalah mekanisme program untuk meminta layanan dari kernel/OS seperti `read`, `write`, atau `exit`; pada Linux x86-64, **ABI menetapkan `rax` untuk menyimpan nomor syscall** agar kernel tahu operasi mana yang diminta, lalu instruction `syscall` digunakan untuk menyerahkan kontrol ke kernel dan menjalankan request tersebut, misalnya `rax = 60` berarti syscall `exit`.

C3 -> Selain nomor syscall di `rax`, system call juga bisa membutuhkan **argumen** yang diletakkan di register sesuai Linux x86-64 ABI; untuk `exit`, argumen pertama berupa **exit code** disimpan di `rdi`, sehingga `mov rdi, 42; mov rax, 60; syscall` berarti meminta kernel menjalankan `exit(42)`.

C4 -> Source assembly belum bisa langsung dijalankan; alurnya adalah tulis kode di `program.s` dengan entry point `_start` → **assemble** memakai `as -o program.o program.s` untuk mengubahnya menjadi object file `.o` berisi machine code → **link** memakai `ld -o program program.o` untuk menghasilkan executable ELF `program` → jalankan dengan `./program`.

C5 -> Nilai tidak harus berasal dari immediate value; kita juga bisa **menyalin nilai antar-register** dengan `mov dest, source`, misalnya jika challenge memberikan suatu nilai di `rsi` dan kita ingin menjadikannya exit code, gunakan `mov rdi, rsi` → `mov rax, 60` → `syscall`, sehingga nilai dari `rsi` diteruskan ke `rdi` sebagai argumen pertama syscall `exit`.