import type { PracticeStudyCase } from "@/types/practiceStudyCase";

// Soal dibagi per bab dengan minimal 2 kasus uji (input & expected output) per soal.
export const javascriptStudyCaseData: PracticeStudyCase[] = [
  {
    "id": "javascript-bab-1",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-1",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-2",
    "moduleLabel": "LATIHAN · BAB 1",
    "title": "Latihan JavaScript — Bab 1 — Berkenalan dengan JavaScript",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-1-1",
        "title": "Soal 1.1",
        "description": "[Bab 1 — Berkenalan dengan JavaScript] Tulis kode JavaScript yang menampilkan isi variabel `pesan` ke console.",
        "expectedOutput": "Halo Dunia",
        "starterCode": "let pesan = \"Halo Dunia\";\n\n// TODO: Tampilkan isi variabel `pesan` menggunakan console.log(...)\n",
        "testCases": [
          {
            "id": "js-1-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "pesan = \"Halo Dunia\"",
            "expectedOutput": "Halo Dunia"
          },
          {
            "id": "js-1-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "pesan = \"Selamat Belajar JavaScript\"",
            "inputOverrides": {
              "pesan": "\"Selamat Belajar JavaScript\""
            },
            "expectedOutput": "Selamat Belajar JavaScript"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-2",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-2",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-3",
    "moduleLabel": "LATIHAN · BAB 2",
    "title": "Latihan JavaScript — Bab 2 — Tipe Data, Variabel, dan Operator",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-2-1",
        "title": "Soal 2.1",
        "description": "[Bab 2 — Tipe Data, Variabel, dan Operator] Sebuah persegi panjang memiliki `panjang` dan `lebar`. Hitung luasnya lalu tampilkan hasilnya dengan `console.log()`.",
        "expectedOutput": "40",
        "starterCode": "let panjang = 8;\nlet lebar = 5;\n\n// TODO: Hitung luas persegi panjang (panjang * lebar) dan tampilkan dengan console.log(...)\n",
        "testCases": [
          {
            "id": "js-2-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "panjang = 8, lebar = 5",
            "expectedOutput": "40"
          },
          {
            "id": "js-2-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "panjang = 12, lebar = 7",
            "inputOverrides": {
              "panjang": "12",
              "lebar": "7"
            },
            "expectedOutput": "84"
          }
        ]
      },
      {
        "id": "js-2-2",
        "title": "Soal 2.2",
        "description": "[Bab 2 — Tipe Data, Variabel, dan Operator] Sebuah barang memiliki `harga` dan mendapat `diskon` (dalam persen). Hitung dan tampilkan harga setelah diskon.",
        "expectedOutput": "45000",
        "starterCode": "let harga = 50000;\nlet diskon = 10;\n\n// TODO: Hitung hargaAkhir = harga - (harga * diskon / 100)\n// TODO: Tampilkan hargaAkhir dengan console.log(...)\n",
        "testCases": [
          {
            "id": "js-2-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "harga = 50000, diskon = 10",
            "expectedOutput": "45000"
          },
          {
            "id": "js-2-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "harga = 80000, diskon = 25",
            "inputOverrides": {
              "harga": "80000",
              "diskon": "25"
            },
            "expectedOutput": "60000"
          }
        ]
      },
      {
        "id": "js-2-3",
        "title": "Soal 2.3",
        "description": "[Bab 2 — Tipe Data, Variabel, dan Operator] Kode di editor menghasilkan error karena variabel `x` memakai `const`, padahal nilainya diubah menjadi `nilaiBaru`. Perbaiki agar tidak error.",
        "expectedOutput": "10",
        "starterCode": "let nilaiBaru = 10;\n\n// Perbaiki baris di bawah ini agar nilai `x` bisa diubah!\nconst x = 5;\nx = nilaiBaru;\nconsole.log(x);\n",
        "testCases": [
          {
            "id": "js-2-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilaiBaru = 10",
            "expectedOutput": "10"
          },
          {
            "id": "js-2-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilaiBaru = 25",
            "inputOverrides": {
              "nilaiBaru": "25"
            },
            "expectedOutput": "25"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-3",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-3",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-4",
    "moduleLabel": "LATIHAN · BAB 3",
    "title": "Latihan JavaScript — Bab 3 — Function",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-3-1",
        "title": "Soal 3.1",
        "description": "[Bab 3 — Function] Buat function sapa yang menerima parameter nama dan menampilkan Halo, diikuti nama dan tanda seru. Panggil dengan argument Budi.",
        "expectedOutput": "Halo, Budi!",
        "starterCode": "function sapa(nama) {\n  // TODO: Tampilkan \"Halo, \" + nama + \"!\" ke console\n  // Contoh: jika nama = \"Budi\", output-nya \"Halo, Budi!\"\n}\n",
        "testCases": [
          {
            "id": "js-3-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "sapa(\"Budi\")",
            "testCode": "sapa(\"Budi\");",
            "expectedOutput": "Halo, Budi!"
          },
          {
            "id": "js-3-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "sapa(\"Ani\")",
            "testCode": "sapa(\"Ani\");",
            "expectedOutput": "Halo, Ani!"
          }
        ]
      },
      {
        "id": "js-3-2",
        "title": "Soal 3.2",
        "description": "[Bab 3 — Function] Buat function luasPersegi yang menerima parameter sisi dan mengembalikan luasnya. Tampilkan hasil untuk sisi 6.",
        "expectedOutput": "36",
        "starterCode": "function luasPersegi(sisi) {\n  // TODO: Kembalikan (return) hasil perkalian sisi * sisi\n}\n",
        "testCases": [
          {
            "id": "js-3-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "luasPersegi(6)",
            "testCode": "console.log(luasPersegi(6));",
            "expectedOutput": "36"
          },
          {
            "id": "js-3-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "luasPersegi(9)",
            "testCode": "console.log(luasPersegi(9));",
            "expectedOutput": "81"
          }
        ]
      },
      {
        "id": "js-3-3",
        "title": "Soal 3.3",
        "description": "[Bab 3 — Function] Ubah function berikut menjadi arrow function dengan nama yang sama.",
        "expectedOutput": "5",
        "starterCode": "// Ubah function biasa di bawah ini menjadi arrow function bernama `tambah`\n// Contoh bentuk arrow function: const nama = (a, b) => a + b;\nfunction tambah(a, b) {\n  return a + b;\n}\n",
        "testCases": [
          {
            "id": "js-3-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "tambah(2, 3)",
            "testCode": "console.log(tambah(2, 3));",
            "expectedOutput": "5"
          },
          {
            "id": "js-3-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "tambah(10, 15)",
            "testCode": "console.log(tambah(10, 15));",
            "expectedOutput": "25"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-4",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-4",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-5",
    "moduleLabel": "LATIHAN · BAB 4",
    "title": "Latihan JavaScript — Bab 4 — Mendeklarasikan Data (Object, Array, Map, Set)",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-4-1",
        "title": "Soal 4.1",
        "description": "[Bab 4 — Mendeklarasikan Data (Object, Array, Map, Set)] Buat object `siswa` dengan properti `nama` (dari `inputNama`) dan `tingkat` (dari `inputTingkat`), lalu tampilkan `siswa.nama` dan `siswa.tingkat`.",
        "expectedOutput": "Ani\nDasar",
        "starterCode": "let inputNama = \"Ani\";\nlet inputTingkat = \"Dasar\";\n\n// TODO: Buat object `siswa` dengan properti `nama` dan `tingkat`\nconst siswa = {\n  // lengkapi properti di sini\n};\n\n// TODO: Tampilkan siswa.nama dan siswa.tingkat dengan console.log(...)\n",
        "testCases": [
          {
            "id": "js-4-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "inputNama = \"Ani\", inputTingkat = \"Dasar\"",
            "expectedOutput": "Ani\nDasar"
          },
          {
            "id": "js-4-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "inputNama = \"Budi\", inputTingkat = \"Lanjut\"",
            "inputOverrides": {
              "inputNama": "\"Budi\"",
              "inputTingkat": "\"Lanjut\""
            },
            "expectedOutput": "Budi\nLanjut"
          }
        ]
      },
      {
        "id": "js-4-2",
        "title": "Soal 4.2",
        "description": "[Bab 4 — Mendeklarasikan Data (Object, Array, Map, Set)] Dari array `nilai`, tampilkan jumlah elemennya (`length`), lalu elemen pertamanya (indeks `0`).",
        "expectedOutput": "3\n80",
        "starterCode": "let nilai = [80, 90, 70];\n\n// TODO: Tampilkan jumlah elemen array (nilai.length)\n// TODO: Tampilkan elemen pertama array (nilai[0])\n",
        "testCases": [
          {
            "id": "js-4-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilai = [80, 90, 70]",
            "expectedOutput": "3\n80"
          },
          {
            "id": "js-4-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilai = [95, 85, 75, 65]",
            "inputOverrides": {
              "nilai": "[95, 85, 75, 65]"
            },
            "expectedOutput": "4\n95"
          }
        ]
      },
      {
        "id": "js-4-3",
        "title": "Soal 4.3",
        "description": "[Bab 4 — Mendeklarasikan Data (Object, Array, Map, Set)] Gunakan `new Set(data)` untuk menghapus data ganda dari array `data`, lalu tampilkan banyak data uniknya (`size`).",
        "expectedOutput": "3",
        "starterCode": "let data = [1, 2, 2, 3, 3];\n\n// TODO: Buat Set dari `data` menggunakan new Set(data)\n// TODO: Tampilkan jumlah data unik menggunakan properti .size\n",
        "testCases": [
          {
            "id": "js-4-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "data = [1, 2, 2, 3, 3]",
            "expectedOutput": "3"
          },
          {
            "id": "js-4-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "data = [10, 10, 20, 30, 30, 40]",
            "inputOverrides": {
              "data": "[10, 10, 20, 30, 30, 40]"
            },
            "expectedOutput": "4"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-5",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-5",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-6",
    "moduleLabel": "LATIHAN · BAB 5",
    "title": "Latihan JavaScript — Bab 5 — Flow Control",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-5-1",
        "title": "Soal 5.1",
        "description": "[Bab 5 — Flow Control] Gunakan perulangan `for` untuk menampilkan angka 1 sampai `batas`, satu angka per baris.",
        "expectedOutput": "1\n2\n3\n4\n5",
        "starterCode": "let batas = 5;\n\n// TODO: Buat perulangan for dari i = 1 sampai i <= batas, lalu cetak i\nfor (let i = 1; i <= batas; i++) {\n  // cetak i di sini\n}\n",
        "testCases": [
          {
            "id": "js-5-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "batas = 5",
            "expectedOutput": "1\n2\n3\n4\n5"
          },
          {
            "id": "js-5-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "batas = 3",
            "inputOverrides": {
              "batas": "3"
            },
            "expectedOutput": "1\n2\n3"
          }
        ]
      },
      {
        "id": "js-5-2",
        "title": "Soal 5.2",
        "description": "[Bab 5 — Flow Control] Tulis kondisi `if/else` yang menampilkan `Lulus` jika `nilai >= 75`, selain itu `Remedial`.",
        "expectedOutput": "Lulus",
        "starterCode": "let nilai = 82;\n\n// TODO: Jika nilai >= 75 tampilkan \"Lulus\", selain itu tampilkan \"Remedial\"\n",
        "testCases": [
          {
            "id": "js-5-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilai = 82",
            "expectedOutput": "Lulus"
          },
          {
            "id": "js-5-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilai = 60",
            "inputOverrides": {
              "nilai": "60"
            },
            "expectedOutput": "Remedial"
          }
        ]
      },
      {
        "id": "js-5-3",
        "title": "Soal 5.3",
        "description": "[Bab 5 — Flow Control] Gunakan perulangan `while` untuk menjumlahkan angka 1 sampai `batas`, lalu tampilkan hasilnya.",
        "expectedOutput": "55",
        "starterCode": "let batas = 10;\nlet i = 1;\nlet total = 0;\n\n// TODO: Gunakan while (i <= batas) untuk menambahkan i ke total, lalu i++\n\n// TODO: Tampilkan total dengan console.log(total)\n",
        "testCases": [
          {
            "id": "js-5-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "batas = 10",
            "expectedOutput": "55"
          },
          {
            "id": "js-5-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "batas = 4",
            "inputOverrides": {
              "batas": "4"
            },
            "expectedOutput": "10"
          }
        ]
      },
      {
        "id": "js-5-4",
        "title": "Soal 5.4",
        "description": "[Bab 5 — Flow Control] Tulis blok `try/catch` yang melempar `new Error(pesanError)`, lalu tampilkan `e.message` di blok `catch`.",
        "expectedOutput": "Terjadi kesalahan",
        "starterCode": "let pesanError = \"Terjadi kesalahan\";\n\ntry {\n  // TODO: Lempar error menggunakan throw new Error(pesanError)\n} catch (e) {\n  // TODO: Tampilkan pesan error (e.message) dengan console.log(...)\n}\n",
        "testCases": [
          {
            "id": "js-5-4-tc-1",
            "label": "Uji 1",
            "inputDisplay": "pesanError = \"Terjadi kesalahan\"",
            "expectedOutput": "Terjadi kesalahan"
          },
          {
            "id": "js-5-4-tc-2",
            "label": "Uji 2",
            "inputDisplay": "pesanError = \"Input tidak valid\"",
            "inputOverrides": {
              "pesanError": "\"Input tidak valid\""
            },
            "expectedOutput": "Input tidak valid"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-6",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-6",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-7",
    "moduleLabel": "LATIHAN · BAB 6",
    "title": "Latihan JavaScript — Bab 6 — Uji Pemahaman (Bab 1 sampai 5)",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-6-1",
        "title": "Soal 6.1",
        "description": "[Bab 6 — Uji Pemahaman (Bab 1 sampai 5)] Buat function cekGenapGanjil yang menerima sebuah angka dan menampilkan Genap atau Ganjil. Panggil dengan angka 7.",
        "expectedOutput": "Genap\nGanjil",
        "starterCode": "function cekGenapGanjil(n) {\n  // TODO: Jika n habis dibagi 2 (n % 2 === 0), tampilkan \"Genap\"\n  // TODO: Selain itu, tampilkan \"Ganjil\"\n}\n",
        "testCases": [
          {
            "id": "js-6-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "cekGenapGanjil(4), cekGenapGanjil(7)",
            "testCode": "cekGenapGanjil(4);\ncekGenapGanjil(7);",
            "expectedOutput": "Genap\nGanjil"
          },
          {
            "id": "js-6-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "cekGenapGanjil(11), cekGenapGanjil(20)",
            "testCode": "cekGenapGanjil(11);\ncekGenapGanjil(20);",
            "expectedOutput": "Ganjil\nGenap"
          }
        ]
      },
      {
        "id": "js-6-2",
        "title": "Soal 6.2",
        "description": "[Bab 6 — Uji Pemahaman (Bab 1 sampai 5)] Dari array `nilai`, gunakan perulangan dan `if` untuk menampilkan angka yang `>= 75` saja.",
        "expectedOutput": "80\n90",
        "starterCode": "let nilai = [60, 80, 90, 70];\n\n// TODO: Loop seluruh isi array `nilai`, lalu tampilkan hanya angka yang >= 75\n",
        "testCases": [
          {
            "id": "js-6-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilai = [60, 80, 90, 70]",
            "expectedOutput": "80\n90"
          },
          {
            "id": "js-6-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilai = [75, 50, 88, 74, 95]",
            "inputOverrides": {
              "nilai": "[75, 50, 88, 74, 95]"
            },
            "expectedOutput": "75\n88\n95"
          }
        ]
      },
      {
        "id": "js-6-3",
        "title": "Soal 6.3",
        "description": "[Bab 6 — Uji Pemahaman (Bab 1 sampai 5)] Buat function bagi(a, b) yang melempar error dengan pesan Tidak bisa dibagi nol jika b bernilai 0, selain itu mengembalikan hasil bagi. Panggil bagi(10, 0) di dalam try/catch dan tampilkan pesan error.",
        "expectedOutput": "5\nTidak bisa dibagi nol",
        "starterCode": "function bagi(a, b) {\n  // TODO: Jika b === 0, lempar error: throw new Error(\"Tidak bisa dibagi nol\")\n  // TODO: Selain itu, kembalikan (return) a / b\n}\n",
        "testCases": [
          {
            "id": "js-6-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "bagi(10, 2) & bagi(10, 0)",
            "testCode": "try { console.log(bagi(10, 2)); } catch (e) { console.log(e.message); }\ntry { console.log(bagi(10, 0)); } catch (e) { console.log(e.message); }",
            "expectedOutput": "5\nTidak bisa dibagi nol"
          },
          {
            "id": "js-6-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "bagi(24, 4) & bagi(5, 0)",
            "testCode": "try { console.log(bagi(24, 4)); } catch (e) { console.log(e.message); }\ntry { console.log(bagi(5, 0)); } catch (e) { console.log(e.message); }",
            "expectedOutput": "6\nTidak bisa dibagi nol"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-7",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-7",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-8",
    "moduleLabel": "LATIHAN · BAB 7",
    "title": "Latihan JavaScript — Bab 7 — OOP (Object-Oriented Programming)",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-7-1",
        "title": "Soal 7.1",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat object literal lampu dengan atribut menyala (awalnya false), method nyalakan() yang mengubahnya menjadi true, dan method status() yang mengembalikan \"Lampu menyala\" atau \"Lampu mati\". Tampilkan status sebelum dan sesudah dinyalakan.",
        "expectedOutput": "Lampu mati\nLampu menyala",
        "starterCode": "const lampu = {\n  menyala: false,\n  nyalakan() {\n    // TODO: Ubah this.menyala menjadi true\n  },\n  status() {\n    // TODO: Kembalikan \"Lampu menyala\" jika this.menyala true, selain itu \"Lampu mati\"\n  },\n};\n",
        "testCases": [
          {
            "id": "js-7-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "lampu.status() -> lampu.nyalakan() -> lampu.status()",
            "testCode": "console.log(lampu.status());\nlampu.nyalakan();\nconsole.log(lampu.status());",
            "expectedOutput": "Lampu mati\nLampu menyala"
          },
          {
            "id": "js-7-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "lampu.menyala awal = false, setelah nyalakan() = true",
            "testCode": "console.log(lampu.menyala);\nlampu.nyalakan();\nconsole.log(lampu.menyala);",
            "expectedOutput": "false\ntrue"
          }
        ]
      },
      {
        "id": "js-7-2",
        "title": "Soal 7.2",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Mobil dengan constructor (merek, warna) dan method info() yang mengembalikan teks \"merek warna\". Buat dua objek, yaitu Toyota merah dan Honda biru, lalu cetak info() keduanya.",
        "expectedOutput": "Toyota merah\nHonda biru",
        "starterCode": "class Mobil {\n  constructor(merek, warna) {\n    // TODO: Simpan merek dan warna ke this.merek dan this.warna\n  }\n\n  info() {\n    // TODO: Kembalikan teks \"<merek> <warna>\"\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Mobil(\"Toyota\", \"merah\"), Mobil(\"Honda\", \"biru\")",
            "testCode": "console.log(new Mobil(\"Toyota\", \"merah\").info());\nconsole.log(new Mobil(\"Honda\", \"biru\").info());",
            "expectedOutput": "Toyota merah\nHonda biru"
          },
          {
            "id": "js-7-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Mobil(\"Suzuki\", \"putih\")",
            "testCode": "console.log(new Mobil(\"Suzuki\", \"putih\").info());",
            "expectedOutput": "Suzuki putih"
          }
        ]
      },
      {
        "id": "js-7-3",
        "title": "Soal 7.3",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat constructor function Buku dengan parameter (judul, penulis). Tambahkan method info() lewat prototype yang mengembalikan \"judul - penulis\". Buat objek \"Laskar Pelangi\" oleh \"Andrea Hirata\" lalu cetak info()-nya.",
        "expectedOutput": "Laskar Pelangi - Andrea Hirata",
        "starterCode": "function Buku(judul, penulis) {\n  // TODO: Simpan this.judul dan this.penulis\n}\n\nBuku.prototype.info = function () {\n  // TODO: Kembalikan \"<judul> - <penulis>\"\n};\n",
        "testCases": [
          {
            "id": "js-7-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Buku(\"Laskar Pelangi\", \"Andrea Hirata\")",
            "testCode": "console.log(new Buku(\"Laskar Pelangi\", \"Andrea Hirata\").info());",
            "expectedOutput": "Laskar Pelangi - Andrea Hirata"
          },
          {
            "id": "js-7-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Buku(\"Bumi\", \"Tere Liye\")",
            "testCode": "console.log(new Buku(\"Bumi\", \"Tere Liye\").info());",
            "expectedOutput": "Bumi - Tere Liye"
          }
        ]
      },
      {
        "id": "js-7-4",
        "title": "Soal 7.4",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Ubah constructor function berikut menjadi class dengan nama dan hasil yang sama.",
        "expectedOutput": "Ani tingkat Lanjut",
        "starterCode": "// Ubah constructor function di bawah ini menjadi class `Siswa`\nfunction Siswa(nama, tingkat) {\n  this.nama = nama;\n  this.tingkat = tingkat;\n}\nSiswa.prototype.info = function () {\n  return this.nama + \" tingkat \" + this.tingkat;\n};\n",
        "testCases": [
          {
            "id": "js-7-4-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Siswa(\"Ani\", \"Lanjut\").info()",
            "testCode": "console.log(new Siswa(\"Ani\", \"Lanjut\").info());",
            "expectedOutput": "Ani tingkat Lanjut"
          },
          {
            "id": "js-7-4-tc-2",
            "label": "Uji 2",
            "inputDisplay": "new Siswa(\"Budi\", \"Dasar\").info()",
            "testCode": "console.log(new Siswa(\"Budi\", \"Dasar\").info());",
            "expectedOutput": "Budi tingkat Dasar"
          }
        ]
      },
      {
        "id": "js-7-5",
        "title": "Soal 7.5",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Siswa dengan constructor (nama), atribut _nilai bernilai 0, getter nilai, dan setter nilai yang hanya menyimpan jika 0 sampai 100; jika tidak, cetak \"Nilai tidak valid\". Buat siswa \"Budi\", isi nilai 85 lalu cetak, kemudian isi 150 dan cetak lagi.",
        "expectedOutput": "85\nNilai tidak valid\n85",
        "starterCode": "class Siswa {\n  constructor(nama) {\n    this.nama = nama;\n    this._nilai = 0;\n  }\n\n  get nilai() {\n    // TODO: Kembalikan this._nilai\n  }\n\n  set nilai(n) {\n    // TODO: Jika n >= 0 dan n <= 100, simpan ke this._nilai\n    // TODO: Jika tidak, tampilkan \"Nilai tidak valid\"\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-5-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Siswa(\"Budi\"): set 85, set 150",
            "testCode": "const s = new Siswa(\"Budi\");\ns.nilai = 85;\nconsole.log(s.nilai);\ns.nilai = 150;\nconsole.log(s.nilai);",
            "expectedOutput": "85\nNilai tidak valid\n85"
          },
          {
            "id": "js-7-5-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Siswa(\"Ani\"): set 92, set -5",
            "testCode": "const s = new Siswa(\"Ani\");\ns.nilai = 92;\nconsole.log(s.nilai);\ns.nilai = -5;\nconsole.log(s.nilai);",
            "expectedOutput": "92\nNilai tidak valid\n92"
          }
        ]
      },
      {
        "id": "js-7-6",
        "title": "Soal 7.6",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Persegi dengan constructor (sisi), method luas() dan keliling(). Buat instance dengan sisi 5, lalu tampilkan luas dan kelilingnya.",
        "expectedOutput": "25\n20",
        "starterCode": "class Persegi {\n  constructor(sisi) {\n    this.sisi = sisi;\n  }\n\n  luas() {\n    // TODO: Kembalikan luas persegi\n  }\n\n  keliling() {\n    // TODO: Kembalikan keliling persegi\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-6-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Persegi(5)",
            "testCode": "const p = new Persegi(5);\nconsole.log(p.luas());\nconsole.log(p.keliling());",
            "expectedOutput": "25\n20"
          },
          {
            "id": "js-7-6-tc-2",
            "label": "Uji 2",
            "inputDisplay": "new Persegi(7)",
            "testCode": "const p = new Persegi(7);\nconsole.log(p.luas());\nconsole.log(p.keliling());",
            "expectedOutput": "49\n28"
          }
        ]
      },
      {
        "id": "js-7-7",
        "title": "Soal 7.7",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Lengkapi program berikut: buat class Kucing (suara \"Meong\") dan Anjing (suara \"Guk\") yang extends Hewan. Buat array berisi kucing \"Mimi\" dan anjing \"Doggo\", lalu cetak nama dan suaranya dengan forEach.",
        "expectedOutput": "Meong\nGuk",
        "starterCode": "class Hewan {\n  constructor(nama) {\n    this.nama = nama;\n  }\n  suara() {\n    return \"...\";\n  }\n}\n\n// TODO: Buat class Kucing extends Hewan (suara() mengembalikan \"Meong\")\n// TODO: Buat class Anjing extends Hewan (suara() mengembalikan \"Guk\")\n",
        "testCases": [
          {
            "id": "js-7-7-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Kucing(\"Milo\"), Anjing(\"Bobi\")",
            "testCode": "console.log(new Kucing(\"Milo\").suara());\nconsole.log(new Anjing(\"Bobi\").suara());",
            "expectedOutput": "Meong\nGuk"
          },
          {
            "id": "js-7-7-tc-2",
            "label": "Uji 2",
            "inputDisplay": "new Kucing(\"Tom\").nama, new Anjing(\"Rex\").nama",
            "testCode": "console.log(new Kucing(\"Tom\").nama);\nconsole.log(new Anjing(\"Rex\").nama);",
            "expectedOutput": "Tom\nRex"
          }
        ]
      },
      {
        "id": "js-7-8",
        "title": "Soal 7.8",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Karyawan dengan constructor (nama, gajiPokok) dan method gaji(). Buat class Manajer yang extends Karyawan dengan tambahan tunjangan, dan override gaji() memakai super.gaji(). Buat array berisi Karyawan \"Sari\" (5000000) dan Manajer \"Andi\" (5000000, tunjangan 2000000), lalu cetak nama dan gaji dengan forEach.",
        "expectedOutput": "6500000",
        "starterCode": "class Karyawan {\n  constructor(nama, gajiPokok) {\n    this.nama = nama;\n    this.gajiPokok = gajiPokok;\n  }\n\n  gaji() {\n    return this.gajiPokok;\n  }\n}\n\nclass Manajer extends Karyawan {\n  constructor(nama, gajiPokok, tunjangan) {\n    // TODO: Panggil super(nama, gajiPokok) dan simpan this.tunjangan\n  }\n\n  gaji() {\n    // TODO: Kembalikan super.gaji() + this.tunjangan\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-8-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Manajer(\"Sari\", 5000000, 1500000)",
            "testCode": "console.log(new Manajer(\"Sari\", 5000000, 1500000).gaji());",
            "expectedOutput": "6500000"
          },
          {
            "id": "js-7-8-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Karyawan(\"Budi\", 4000000), Manajer(\"Andi\", 6000000, 2000000)",
            "testCode": "console.log(new Karyawan(\"Budi\", 4000000).gaji());\nconsole.log(new Manajer(\"Andi\", 6000000, 2000000).gaji());",
            "expectedOutput": "4000000\n8000000"
          }
        ]
      },
      {
        "id": "js-7-9",
        "title": "Soal 7.9",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Rekening dengan field privat #saldo (awal 0), method setor(jumlah) yang hanya menambah saldo jika jumlah > 0, dan method getSaldo(). Setor 150000, lalu setor -500, lalu cetak saldo.",
        "expectedOutput": "50000",
        "starterCode": "class Rekening {\n  #saldo = 0;\n\n  setor(jumlah) {\n    // TODO: Tambahkan jumlah ke #saldo hanya jika jumlah > 0\n  }\n\n  getSaldo() {\n    // TODO: Kembalikan this.#saldo\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-9-tc-1",
            "label": "Uji 1",
            "inputDisplay": "setor(50000), setor(-10000)",
            "testCode": "const r = new Rekening();\nr.setor(50000);\nr.setor(-10000);\nconsole.log(r.getSaldo());",
            "expectedOutput": "50000"
          },
          {
            "id": "js-7-9-tc-2",
            "label": "Uji 2",
            "inputDisplay": "setor(25000), setor(75000), setor(0)",
            "testCode": "const r = new Rekening();\nr.setor(25000);\nr.setor(75000);\nr.setor(0);\nconsole.log(r.getSaldo());",
            "expectedOutput": "100000"
          }
        ]
      },
      {
        "id": "js-7-10",
        "title": "Soal 7.10",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Counter dengan field privat #nilai (awal 0), method tambah(), kurang(), dan getter nilai. Panggil tambah() tiga kali dan kurang() satu kali, lalu tampilkan nilainya.",
        "expectedOutput": "1",
        "starterCode": "class Counter {\n  #nilai = 0;\n\n  tambah() {\n    // TODO: Tambah #nilai sebanyak 1\n  }\n\n  kurang() {\n    // TODO: Kurangi #nilai sebanyak 1\n  }\n\n  getNilai() {\n    // TODO: Kembalikan this.#nilai\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-10-tc-1",
            "label": "Uji 1",
            "inputDisplay": "tambah() x2, kurang() x1",
            "testCode": "const c = new Counter();\nc.tambah();\nc.tambah();\nc.kurang();\nconsole.log(c.getNilai());",
            "expectedOutput": "1"
          },
          {
            "id": "js-7-10-tc-2",
            "label": "Uji 2",
            "inputDisplay": "tambah() x3, kurang() x1",
            "testCode": "const c = new Counter();\nc.tambah();\nc.tambah();\nc.tambah();\nc.kurang();\nconsole.log(c.getNilai());",
            "expectedOutput": "2"
          }
        ]
      },
      {
        "id": "js-7-11",
        "title": "Soal 7.11",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Kode berikut menimbulkan error karena field privat dibaca dari luar kelas. Tambahkan getter saldo di dalam kelas dan ubah pemanggilannya agar output-nya 100.",
        "expectedOutput": "100",
        "starterCode": "class Rekening {\n  #saldo = 100;\n  // TODO: Tambahkan getter `saldo` yang mengembalikan this.#saldo\n}\n",
        "testCases": [
          {
            "id": "js-7-11-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Rekening().saldo",
            "testCode": "const r = new Rekening();\nconsole.log(r.saldo);",
            "expectedOutput": "100"
          },
          {
            "id": "js-7-11-tc-2",
            "label": "Uji 2",
            "inputDisplay": "typeof new Rekening().saldo",
            "testCode": "const r = new Rekening();\nconsole.log(typeof r.saldo, r.saldo);",
            "expectedOutput": "number 100"
          }
        ]
      },
      {
        "id": "js-7-12",
        "title": "Soal 7.12",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat kelas abstrak Bentuk yang tidak bisa dibuat langsung (gunakan new.target) dan punya method luas() yang melempar Error \"luas() harus di-override\". Buat Persegi (sisi) dengan luas() = sisi * sisi. Cetak luas Persegi sisi 5, lalu coba new Bentuk() di dalam try/catch dan cetak pesan errornya \"Bentuk adalah kelas abstrak\".",
        "expectedOutput": "Bentuk tidak bisa dibuat langsung",
        "starterCode": "class Bentuk {\n  constructor() {\n    // TODO: Jika new.target === Bentuk, lempar Error(\"Bentuk tidak bisa dibuat langsung\")\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-12-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Bentuk()",
            "testCode": "try { new Bentuk(); } catch (e) { console.log(e.message); }",
            "expectedOutput": "Bentuk tidak bisa dibuat langsung"
          },
          {
            "id": "js-7-12-tc-2",
            "label": "Uji 2",
            "inputDisplay": "class Sub extends Bentuk {}",
            "testCode": "class Sub extends Bentuk {}\nconst s = new Sub();\nconsole.log(s instanceof Bentuk);",
            "expectedOutput": "true"
          }
        ]
      },
      {
        "id": "js-7-13",
        "title": "Soal 7.13",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Bentuk dengan constructor (nama) dan method luas(). Buat Persegi (sisi) dan PersegiPanjang (p, l) yang extends Bentuk dan meng-override luas(). Simpan Persegi(4) dan PersegiPanjang(6, 3) dalam satu array, lalu cetak nama dan luas tiap bentuk dengan forEach.",
        "expectedOutput": "Persegi: 16\nPersegi Panjang: 15",
        "starterCode": "class Bentuk {\n  constructor(nama) {\n    this.nama = nama;\n  }\n  luas() {\n    return 0;\n  }\n}\n\nclass Persegi extends Bentuk {\n  constructor(sisi) {\n    // TODO: Panggil super(\"Persegi\") dan simpan this.sisi\n  }\n  luas() {\n    // TODO: Kembalikan luas persegi\n  }\n}\n\nclass PersegiPanjang extends Bentuk {\n  constructor(panjang, lebar) {\n    // TODO: Panggil super(\"Persegi Panjang\") dan simpan this.panjang, this.lebar\n  }\n  luas() {\n    // TODO: Kembalikan luas persegi panjang\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-13-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Persegi(4), PersegiPanjang(3, 5)",
            "testCode": "for (const b of [new Persegi(4), new PersegiPanjang(3, 5)]) {\n  console.log(b.nama + \": \" + b.luas());\n}",
            "expectedOutput": "Persegi: 16\nPersegi Panjang: 15"
          },
          {
            "id": "js-7-13-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Persegi(6), PersegiPanjang(4, 7)",
            "testCode": "for (const b of [new Persegi(6), new PersegiPanjang(4, 7)]) {\n  console.log(b.nama + \": \" + b.luas());\n}",
            "expectedOutput": "Persegi: 36\nPersegi Panjang: 28"
          }
        ]
      },
      {
        "id": "js-7-14",
        "title": "Soal 7.14",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat kelas abstrak Hewan (constructor (nama), tidak bisa dibuat langsung dengan new.target, method suara() melempar error). Buat Ayam (suara \"Kukuruyuk\") dan Sapi (suara \"Moo\"). Cetak nama dan suara keduanya lewat array dan forEach, lalu coba new Hewan(\"X\") dalam try/catch dan cetak pesan errornya \"Hewan adalah kelas abstrak\".",
        "expectedOutput": "Abstrak\nDonal: Kwek",
        "starterCode": "class Hewan {\n  constructor(nama) {\n    // TODO: Jika new.target === Hewan, lempar Error(\"Abstrak\")\n    this.nama = nama;\n  }\n  suara() {\n    throw new Error(\"Harus di-override\");\n  }\n}\n\nclass Bebek extends Hewan {\n  suara() {\n    // TODO: Kembalikan this.nama + \": Kwek\"\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-14-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Hewan(\"X\") & new Bebek(\"Donal\")",
            "testCode": "try { new Hewan(\"X\"); } catch (e) { console.log(e.message); }\nconsole.log(new Bebek(\"Donal\").suara());",
            "expectedOutput": "Abstrak\nDonal: Kwek"
          },
          {
            "id": "js-7-14-tc-2",
            "label": "Uji 2",
            "inputDisplay": "new Bebek(\"Kiki\").suara()",
            "testCode": "console.log(new Bebek(\"Kiki\").suara());",
            "expectedOutput": "Kiki: Kwek"
          }
        ]
      },
      {
        "id": "js-7-15",
        "title": "Soal 7.15",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Sebuah toko memiliki class Produk dengan constructor (nama, harga), harga disimpan di field privat #harga, dan method hargaAkhir() yang mengembalikan harga. Buat class ProdukDiskon yang extends Produk dengan tambahan parameter diskon (persen), dan override hargaAkhir() agar mengembalikan harga setelah diskon. Buat \"Pensil\" Rp2000 dan \"Buku\" Rp10000 diskon 20%, lalu cetak nama dan harga akhirnya dengan forEach.",
        "expectedOutput": "Pensil: 2000\nBuku: 8000",
        "starterCode": "class Produk {\n  #harga;\n  constructor(nama, harga) {\n    this.nama = nama;\n    this.#harga = harga;\n  }\n  hargaAkhir() {\n    return this.#harga;\n  }\n}\n\nclass ProdukDiskon extends Produk {\n  constructor(nama, harga, diskon) {\n    // TODO: Panggil super(nama, harga) dan simpan this.diskon\n  }\n  hargaAkhir() {\n    // TODO: Ambil harga dari super.hargaAkhir() lalu kurangi diskon%\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-15-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Produk(\"Pensil\", 2000), ProdukDiskon(\"Buku\", 10000, 20)",
            "testCode": "for (const p of [new Produk(\"Pensil\", 2000), new ProdukDiskon(\"Buku\", 10000, 20)]) {\n  console.log(p.nama + \": \" + p.hargaAkhir());\n}",
            "expectedOutput": "Pensil: 2000\nBuku: 8000"
          },
          {
            "id": "js-7-15-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Produk(\"Pulpen\", 5000), ProdukDiskon(\"Tas\", 100000, 15)",
            "testCode": "for (const p of [new Produk(\"Pulpen\", 5000), new ProdukDiskon(\"Tas\", 100000, 15)]) {\n  console.log(p.nama + \": \" + p.hargaAkhir());\n}",
            "expectedOutput": "Pulpen: 5000\nTas: 85000"
          }
        ]
      },
      {
        "id": "js-7-16",
        "title": "Soal 7.16",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Buat class Akun dengan field privat #saldo (awal 0), method setor(jumlah) (hanya jika jumlah > 0), tarik(jumlah) (jika saldo tidak cukup cetak \"Saldo tidak cukup\"), dan getSaldo(). Setor 100000, tarik 30000, tarik 200000, lalu cetak saldo.",
        "expectedOutput": "Saldo tidak cukup\n60000",
        "starterCode": "class Akun {\n  #saldo = 0;\n\n  setor(jumlah) {\n    // TODO: Tambah ke #saldo jika jumlah > 0\n  }\n\n  tarik(jumlah) {\n    // TODO: Jika jumlah > this.#saldo, tampilkan \"Saldo tidak cukup\"\n    // TODO: Selain itu kurangi #saldo jika jumlah > 0\n  }\n\n  getSaldo() {\n    return this.#saldo;\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-16-tc-1",
            "label": "Uji 1",
            "inputDisplay": "setor(100000), tarik(40000), tarik(80000)",
            "testCode": "const a = new Akun();\na.setor(100000);\na.tarik(40000);\na.tarik(80000);\nconsole.log(a.getSaldo());",
            "expectedOutput": "Saldo tidak cukup\n60000"
          },
          {
            "id": "js-7-16-tc-2",
            "label": "Uji 2",
            "inputDisplay": "setor(50000), tarik(20000), tarik(50000)",
            "testCode": "const a = new Akun();\na.setor(50000);\na.tarik(20000);\na.tarik(50000);\nconsole.log(a.getSaldo());",
            "expectedOutput": "Saldo tidak cukup\n30000"
          }
        ]
      },
      {
        "id": "js-7-17",
        "title": "Soal 7.17",
        "description": "[Bab 7 — OOP (Object-Oriented Programming)] Perpustakaan sederhana: buat class Buku dengan constructor (judul, stok), stok disimpan di field privat #stok, getter stok, dan method pinjam(). Jika stok lebih dari 0, kurangi stok dan kembalikan \"judul dipinjam\", jika tidak kembalikan \"judul habis\". Buat buku \"Bumi\" stok 1, panggil pinjam() dua kali, lalu cetak stok.",
        "expectedOutput": "Stok habis\n0",
        "starterCode": "class Buku {\n  #stok;\n  constructor(judul, stok) {\n    this.judul = judul;\n    this.#stok = stok;\n  }\n\n  pinjam() {\n    // TODO: Jika #stok > 0 kurangi #stok 1, selain itu tampilkan \"Stok habis\"\n  }\n\n  getStok() {\n    return this.#stok;\n  }\n}\n",
        "testCases": [
          {
            "id": "js-7-17-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Buku(\"Algoritma\", 1): pinjam() x2",
            "testCode": "const b = new Buku(\"Algoritma\", 1);\nb.pinjam();\nb.pinjam();\nconsole.log(b.getStok());",
            "expectedOutput": "Stok habis\n0"
          },
          {
            "id": "js-7-17-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Buku(\"JS\", 2): pinjam() x2",
            "testCode": "const b = new Buku(\"JS\", 2);\nb.pinjam();\nb.pinjam();\nconsole.log(b.getStok());",
            "expectedOutput": "0"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-8",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-8",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-9",
    "moduleLabel": "LATIHAN · BAB 8",
    "title": "Latihan JavaScript — Bab 8 — Functional Programming",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-8-1",
        "title": "Soal 8.1",
        "description": "[Bab 8 — Functional Programming] Buat pure function luasPersegi(sisi) yang mengembalikan luas persegi. Tampilkan hasilnya untuk sisi 6 dan sisi 9.",
        "expectedOutput": "49",
        "starterCode": "function luasPersegi(sisi) {\n  // TODO: Kembalikan sisi * sisi (tanpa mengubah variabel luar)\n}\n",
        "testCases": [
          {
            "id": "js-8-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "luasPersegi(7)",
            "testCode": "console.log(luasPersegi(7));",
            "expectedOutput": "49"
          },
          {
            "id": "js-8-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "luasPersegi(11)",
            "testCode": "console.log(luasPersegi(11));",
            "expectedOutput": "121"
          }
        ]
      },
      {
        "id": "js-8-2",
        "title": "Soal 8.2",
        "description": "[Bab 8 — Functional Programming] Function berikut bergantung pada variabel di luar dirinya (impure). Ubah agar pajak menjadi parameter sehingga function menjadi pure, lalu panggil dengan harga 50000 dan pajak 10.",
        "expectedOutput": "55000",
        "starterCode": "// Ubah function berikut agar menjadi pure function hargaAkhir(harga, pajak)\nlet pajak = 10;\nfunction hargaAkhir(harga) {\n  return harga + (harga * pajak / 100);\n}\n",
        "testCases": [
          {
            "id": "js-8-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "hargaAkhir(50000, 10)",
            "testCode": "console.log(hargaAkhir(50000, 10));",
            "expectedOutput": "55000"
          },
          {
            "id": "js-8-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "hargaAkhir(100000, 11)",
            "testCode": "console.log(hargaAkhir(100000, 11));",
            "expectedOutput": "111000"
          }
        ]
      },
      {
        "id": "js-8-3",
        "title": "Soal 8.3",
        "description": "[Bab 8 — Functional Programming] Buat pure function tambahItem(arr, item) yang mengembalikan array baru berisi isi arr ditambah item, tanpa mengubah arr asli. Uji dengan [1, 2] dan item 3, lalu cetak isi array asli dan array baru (masing-masing dipisahkan koma dan spasi).",
        "expectedOutput": "1, 2\n1, 2, 3",
        "starterCode": "function tambahItem(arr, item) {\n  // TODO: Kembalikan array baru berisi isi arr ditambah item (tanpa mengubah arr asli)\n  // Petunjuk: gunakan spread operator [...arr, item]\n}\n",
        "testCases": [
          {
            "id": "js-8-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "tambahItem([1, 2], 3)",
            "testCode": "const asli = [1, 2];\nconst baru = tambahItem(asli, 3);\nconsole.log(asli.join(\", \"));\nconsole.log(baru.join(\", \"));",
            "expectedOutput": "1, 2\n1, 2, 3"
          },
          {
            "id": "js-8-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "tambahItem([10, 20], 30)",
            "testCode": "const asli = [10, 20];\nconst baru = tambahItem(asli, 30);\nconsole.log(asli.join(\", \"));\nconsole.log(baru.join(\", \"));",
            "expectedOutput": "10, 20\n10, 20, 30"
          }
        ]
      },
      {
        "id": "js-8-4",
        "title": "Soal 8.4",
        "description": "[Bab 8 — Functional Programming] Gunakan method `map` pada array `angka` untuk membuat array baru berisi kuadrat setiap angka, lalu cetak isinya dipisahkan koma dan spasi.",
        "expectedOutput": "1, 4, 9, 16",
        "starterCode": "let angka = [1, 2, 3, 4];\n\n// TODO: Gunakan angka.map(...) untuk mengkuadratkan setiap elemen\n// TODO: Cetak hasilnya dengan .join(\", \")\n",
        "testCases": [
          {
            "id": "js-8-4-tc-1",
            "label": "Uji 1",
            "inputDisplay": "angka = [1, 2, 3, 4]",
            "expectedOutput": "1, 4, 9, 16"
          },
          {
            "id": "js-8-4-tc-2",
            "label": "Uji 2",
            "inputDisplay": "angka = [2, 5, 6]",
            "inputOverrides": {
              "angka": "[2, 5, 6]"
            },
            "expectedOutput": "4, 25, 36"
          }
        ]
      },
      {
        "id": "js-8-5",
        "title": "Soal 8.5",
        "description": "[Bab 8 — Functional Programming] Urutkan array `buah` secara alfabetis tanpa mengubah array asli, lalu cetak hasilnya dipisahkan koma dan spasi.",
        "expectedOutput": "apel, jeruk, mangga, pisang",
        "starterCode": "let buah = [\"pisang\", \"apel\", \"jeruk\", \"mangga\"];\n\n// TODO: Salin array dengan [...buah] lalu panggil .sort()\n// TODO: Cetak hasilnya dengan .join(\", \")\n",
        "testCases": [
          {
            "id": "js-8-5-tc-1",
            "label": "Uji 1",
            "inputDisplay": "buah = [\"pisang\", \"apel\", \"jeruk\", \"mangga\"]",
            "expectedOutput": "apel, jeruk, mangga, pisang"
          },
          {
            "id": "js-8-5-tc-2",
            "label": "Uji 2",
            "inputDisplay": "buah = [\"melon\", \"anggur\", \"duku\"]",
            "inputOverrides": {
              "buah": "[\"melon\", \"anggur\", \"duku\"]"
            },
            "expectedOutput": "anggur, duku, melon"
          }
        ]
      },
      {
        "id": "js-8-6",
        "title": "Soal 8.6",
        "description": "[Bab 8 — Functional Programming] Urutkan array `angka` dari terbesar ke terkecil, lalu cetak hasilnya dipisahkan koma dan spasi.",
        "expectedOutput": "10, 5, 3, 1",
        "starterCode": "let angka = [5, 1, 10, 3];\n\n// TODO: Urutkan descending dengan (a, b) => b - a, lalu cetak dengan .join(\", \")\n",
        "testCases": [
          {
            "id": "js-8-6-tc-1",
            "label": "Uji 1",
            "inputDisplay": "angka = [5, 1, 10, 3]",
            "expectedOutput": "10, 5, 3, 1"
          },
          {
            "id": "js-8-6-tc-2",
            "label": "Uji 2",
            "inputDisplay": "angka = [12, 4, 25, 8]",
            "inputOverrides": {
              "angka": "[12, 4, 25, 8]"
            },
            "expectedOutput": "25, 12, 8, 4"
          }
        ]
      },
      {
        "id": "js-8-7",
        "title": "Soal 8.7",
        "description": "[Bab 8 — Functional Programming] Gunakan `reduce` pada array `nilai` untuk menghitung jumlah totalnya, lalu tampilkan hasilnya.",
        "expectedOutput": "240",
        "starterCode": "let nilai = [80, 70, 90];\n\n// TODO: Hitung total dengan nilai.reduce((total, n) => total + n, 0) dan tampilkan\n",
        "testCases": [
          {
            "id": "js-8-7-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilai = [80, 70, 90]",
            "expectedOutput": "240"
          },
          {
            "id": "js-8-7-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilai = [10, 20, 30, 40]",
            "inputOverrides": {
              "nilai": "[10, 20, 30, 40]"
            },
            "expectedOutput": "100"
          }
        ]
      },
      {
        "id": "js-8-8",
        "title": "Soal 8.8",
        "description": "[Bab 8 — Functional Programming] Buat higher-order function ulangi(n, aksi) yang memanggil function aksi sebanyak n kali dengan nomor 1 sampai n sebagai argument. Panggil ulangi(3, ...) agar mencetak \"Ke-1\", \"Ke-2\", \"Ke-3\".",
        "expectedOutput": "Langkah 1\nLangkah 2\nLangkah 3",
        "starterCode": "function ulangi(n, aksi) {\n  // TODO: Jalankan loop i = 1 sampai n, dan panggil aksi(i) di setiap iterasi\n}\n",
        "testCases": [
          {
            "id": "js-8-8-tc-1",
            "label": "Uji 1",
            "inputDisplay": "ulangi(3, (i) => console.log(\"Langkah \" + i))",
            "testCode": "ulangi(3, (i) => console.log(\"Langkah \" + i));",
            "expectedOutput": "Langkah 1\nLangkah 2\nLangkah 3"
          },
          {
            "id": "js-8-8-tc-2",
            "label": "Uji 2",
            "inputDisplay": "ulangi(2, (i) => console.log(\"Langkah \" + i))",
            "testCode": "ulangi(2, (i) => console.log(\"Langkah \" + i));",
            "expectedOutput": "Langkah 1\nLangkah 2"
          }
        ]
      },
      {
        "id": "js-8-9",
        "title": "Soal 8.9",
        "description": "[Bab 8 — Functional Programming] Buat function rekursif jumlahDeret(n) yang menjumlahkan angka 1 sampai n. Tampilkan jumlahDeret(5).",
        "expectedOutput": "15",
        "starterCode": "function jumlahDeret(n) {\n  // TODO: Base case: jika n <= 1 kembalikan n\n  // TODO: Recursive case: kembalikan n + jumlahDeret(n - 1)\n}\n",
        "testCases": [
          {
            "id": "js-8-9-tc-1",
            "label": "Uji 1",
            "inputDisplay": "jumlahDeret(5)",
            "testCode": "console.log(jumlahDeret(5));",
            "expectedOutput": "15"
          },
          {
            "id": "js-8-9-tc-2",
            "label": "Uji 2",
            "inputDisplay": "jumlahDeret(10)",
            "testCode": "console.log(jumlahDeret(10));",
            "expectedOutput": "55"
          }
        ]
      },
      {
        "id": "js-8-10",
        "title": "Soal 8.10",
        "description": "[Bab 8 — Functional Programming] Buat function rekursif fibonacci(n) dengan fibonacci(0) = 0 dan fibonacci(1) = 1. Tampilkan fibonacci(7).",
        "expectedOutput": "8",
        "starterCode": "function fibonacci(n) {\n  // TODO: Base case: jika n <= 1 kembalikan n\n  // TODO: Recursive case: kembalikan fibonacci(n - 1) + fibonacci(n - 2)\n}\n",
        "testCases": [
          {
            "id": "js-8-10-tc-1",
            "label": "Uji 1",
            "inputDisplay": "fibonacci(6)",
            "testCode": "console.log(fibonacci(6));",
            "expectedOutput": "8"
          },
          {
            "id": "js-8-10-tc-2",
            "label": "Uji 2",
            "inputDisplay": "fibonacci(7)",
            "testCode": "console.log(fibonacci(7));",
            "expectedOutput": "13"
          }
        ]
      },
      {
        "id": "js-8-11",
        "title": "Soal 8.11",
        "description": "[Bab 8 — Functional Programming] Buat function rekursif pangkat(a, b) yang menghitung a pangkat b (b bilangan bulat >= 0) tanpa memakai ** atau Math.pow. Tampilkan pangkat(2, 5).",
        "expectedOutput": "32",
        "starterCode": "function pangkat(a, b) {\n  // TODO: Base case: jika b === 0 kembalikan 1\n  // TODO: Recursive case: kembalikan a * pangkat(a, b - 1)\n}\n",
        "testCases": [
          {
            "id": "js-8-11-tc-1",
            "label": "Uji 1",
            "inputDisplay": "pangkat(2, 5)",
            "testCode": "console.log(pangkat(2, 5));",
            "expectedOutput": "32"
          },
          {
            "id": "js-8-11-tc-2",
            "label": "Uji 2",
            "inputDisplay": "pangkat(3, 4)",
            "testCode": "console.log(pangkat(3, 4));",
            "expectedOutput": "81"
          }
        ]
      },
      {
        "id": "js-8-12",
        "title": "Soal 8.12",
        "description": "[Bab 8 — Functional Programming] Buat function rekursif balik(teks) yang membalik urutan huruf sebuah string. Tampilkan balik(\"kucing\").",
        "expectedOutput": "olah",
        "starterCode": "function balik(teks) {\n  // TODO: Base case: jika teks === \"\" kembalikan \"\"\n  // TODO: Recursive case: balik(teks.slice(1)) + teks[0]\n}\n",
        "testCases": [
          {
            "id": "js-8-12-tc-1",
            "label": "Uji 1",
            "inputDisplay": "balik(\"halo\")",
            "testCode": "console.log(balik(\"halo\"));",
            "expectedOutput": "olah"
          },
          {
            "id": "js-8-12-tc-2",
            "label": "Uji 2",
            "inputDisplay": "balik(\"kabiru\")",
            "testCode": "console.log(balik(\"kabiru\"));",
            "expectedOutput": "uribak"
          }
        ]
      },
      {
        "id": "js-8-13",
        "title": "Soal 8.13",
        "description": "[Bab 8 — Functional Programming] Buat function compose(f, g) yang mengembalikan function baru x => f(g(x)). Buat tambahSatu dan kaliDua, lalu tampilkan hasil compose(kaliDua, tambahSatu)(5).",
        "expectedOutput": "10",
        "starterCode": "const compose = (f, g) => (x) => f(g(x));\nconst tambahSatu = (x) => x + 1;\n// TODO: Buat arrow function kaliDua = (x) => x * 2\n",
        "testCases": [
          {
            "id": "js-8-13-tc-1",
            "label": "Uji 1",
            "inputDisplay": "compose(kaliDua, tambahSatu)(4)",
            "testCode": "console.log(compose(kaliDua, tambahSatu)(4));",
            "expectedOutput": "10"
          },
          {
            "id": "js-8-13-tc-2",
            "label": "Uji 2",
            "inputDisplay": "compose(kaliDua, tambahSatu)(9)",
            "testCode": "console.log(compose(kaliDua, tambahSatu)(9));",
            "expectedOutput": "20"
          }
        ]
      },
      {
        "id": "js-8-14",
        "title": "Soal 8.14",
        "description": "[Bab 8 — Functional Programming] Dari array `belanja`, gunakan `filter`, `map`, dan `reduce` untuk menghitung total harga barang yang `qty > 0`.",
        "expectedOutput": "30000",
        "starterCode": "let belanja = [{nama: \"Pensil\", harga: 2000, qty: 5}, {nama: \"Buku\", harga: 10000, qty: 2}, {nama: \"Penghapus\", harga: 1000, qty: 0}];\n\n// TODO: Filter qty > 0, map menjadi harga * qty, lalu reduce untuk menjumlahkannya\n// TODO: Tampilkan total dengan console.log(...)\n",
        "testCases": [
          {
            "id": "js-8-14-tc-1",
            "label": "Uji 1",
            "inputDisplay": "belanja (Pensil 2000x5, Buku 10000x2, Penghapus 1000x0)",
            "expectedOutput": "30000"
          },
          {
            "id": "js-8-14-tc-2",
            "label": "Uji 2",
            "inputDisplay": "belanja (Penggaris 3000x3, Spidol 5000x0, Kertas 500x10)",
            "inputOverrides": {
              "belanja": "[{nama: \"Penggaris\", harga: 3000, qty: 3}, {nama: \"Spidol\", harga: 5000, qty: 0}, {nama: \"Kertas\", harga: 500, qty: 10}]"
            },
            "expectedOutput": "14000"
          }
        ]
      },
      {
        "id": "js-8-15",
        "title": "Soal 8.15",
        "description": "[Bab 8 — Functional Programming] Dari array `siswa`, ambil nama siswa yang nilainya `>= 75`, lalu cetak dipisahkan koma dan spasi.",
        "expectedOutput": "Ani, Cici",
        "starterCode": "let siswa = [{nama: \"Ani\", nilai: 80}, {nama: \"Budi\", nilai: 55}, {nama: \"Cici\", nilai: 90}];\n\n// TODO: Filter nilai >= 75, map ambil nama, lalu cetak dengan .join(\", \")\n",
        "testCases": [
          {
            "id": "js-8-15-tc-1",
            "label": "Uji 1",
            "inputDisplay": "siswa (Ani 80, Budi 55, Cici 90)",
            "expectedOutput": "Ani, Cici"
          },
          {
            "id": "js-8-15-tc-2",
            "label": "Uji 2",
            "inputDisplay": "siswa (Dedi 75, Eka 60, Fajar 85)",
            "inputOverrides": {
              "siswa": "[{nama: \"Dedi\", nilai: 75}, {nama: \"Eka\", nilai: 60}, {nama: \"Fajar\", nilai: 85}]"
            },
            "expectedOutput": "Dedi, Fajar"
          }
        ]
      },
      {
        "id": "js-8-16",
        "title": "Soal 8.16",
        "description": "[Bab 8 — Functional Programming] Dari array `nilai`, tampilkan jumlah yang lulus (`>= 70`), rata-rata seluruh nilai, dan nilai tertinggi, masing-masing pada baris tersendiri.",
        "expectedOutput": "3\n70\n90",
        "starterCode": "let nilai = [75, 60, 90, 85, 40];\n\n// TODO: Hitung jumlah lulus (filter n >= 70), rata-rata (reduce / length), dan nilai tertinggi (Math.max(...nilai))\n// TODO: Cetak ketiganya secara berurutan dengan console.log(...)\n",
        "testCases": [
          {
            "id": "js-8-16-tc-1",
            "label": "Uji 1",
            "inputDisplay": "nilai = [75, 60, 90, 85, 40]",
            "expectedOutput": "3\n70\n90"
          },
          {
            "id": "js-8-16-tc-2",
            "label": "Uji 2",
            "inputDisplay": "nilai = [80, 90, 70, 100]",
            "inputOverrides": {
              "nilai": "[80, 90, 70, 100]"
            },
            "expectedOutput": "4\n85\n100"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-9",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-9",
    "nextMaterialHref": "/practice/pemrograman/javascript#bab-10",
    "moduleLabel": "LATIHAN · BAB 9",
    "title": "Latihan JavaScript — Bab 9 — Asynchronous Process",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-9-1",
        "title": "Soal 9.1",
        "description": "[Bab 9 — Asynchronous Process] Cetak `\"Mulai\"`, lalu setelah 100 milidetik cetak isi `pesanAkhir` memakai `setTimeout`.",
        "expectedOutput": "Mulai\nHalo dari setTimeout",
        "starterCode": "let pesanAkhir = \"Halo dari setTimeout\";\n\nconsole.log(\"Mulai\");\nsetTimeout(() => {\n  // TODO: Tampilkan pesanAkhir di sini\n}, 100);\n",
        "testCases": [
          {
            "id": "js-9-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "pesanAkhir = \"Halo dari setTimeout\"",
            "expectedOutput": "Mulai\nHalo dari setTimeout"
          },
          {
            "id": "js-9-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "pesanAkhir = \"Selesai menunggu\"",
            "inputOverrides": {
              "pesanAkhir": "\"Selesai menunggu\""
            },
            "expectedOutput": "Mulai\nSelesai menunggu"
          }
        ]
      },
      {
        "id": "js-9-2",
        "title": "Soal 9.2",
        "description": "[Bab 9 — Asynchronous Process] Buat function ambilData(callback) yang setelah 100 milidetik memanggil callback dengan objek { nama: \"Ani\" }. Panggil function tersebut dan cetak nama dari data yang diterima.",
        "expectedOutput": "Ani",
        "starterCode": "function ambilData(callback) {\n  setTimeout(() => {\n    // TODO: Panggil callback({ nama: \"Ani\" })\n  }, 100);\n}\n",
        "testCases": [
          {
            "id": "js-9-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "ambilData((d) => console.log(d.nama))",
            "testCode": "ambilData((d) => console.log(d.nama));",
            "expectedOutput": "Ani"
          },
          {
            "id": "js-9-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "ambilData((d) => console.log(typeof d, d.nama))",
            "testCode": "ambilData((d) => console.log(typeof d, d.nama));",
            "expectedOutput": "object Ani"
          }
        ]
      },
      {
        "id": "js-9-3",
        "title": "Soal 9.3",
        "description": "[Bab 9 — Asynchronous Process] Gunakan `setTimeout` bersarang agar tercetak `\"Langkah 1\"`, lalu setelah `jeda` ms `\"Langkah 2\"`, lalu setelah `jeda` ms `\"Langkah 3\"`.",
        "expectedOutput": "Langkah 1\nLangkah 2\nLangkah 3",
        "starterCode": "let jeda = 50;\n\nsetTimeout(() => {\n  console.log(\"Langkah 1\");\n  // TODO: Tambahkan setTimeout kedua untuk \"Langkah 2\" dan ketiga untuk \"Langkah 3\"\n}, jeda);\n",
        "testCases": [
          {
            "id": "js-9-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "jeda = 50",
            "expectedOutput": "Langkah 1\nLangkah 2\nLangkah 3"
          },
          {
            "id": "js-9-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "jeda = 80",
            "inputOverrides": {
              "jeda": "80"
            },
            "expectedOutput": "Langkah 1\nLangkah 2\nLangkah 3"
          }
        ]
      },
      {
        "id": "js-9-4",
        "title": "Soal 9.4",
        "description": "[Bab 9 — Asynchronous Process] Buat function tunggu(ms) yang mengembalikan Promise yang selesai (resolve) setelah ms milidetik. Panggil tunggu(100) lalu cetak \"Selesai\" memakai then.",
        "expectedOutput": "Selesai",
        "starterCode": "const tunggu = (ms) => new Promise((resolve) => {\n  // TODO: Panggil setTimeout(resolve, ms)\n});\n",
        "testCases": [
          {
            "id": "js-9-4-tc-1",
            "label": "Uji 1",
            "inputDisplay": "tunggu(50).then(() => console.log(\"Selesai\"))",
            "testCode": "await tunggu(50).then(() => console.log(\"Selesai\"));",
            "expectedOutput": "Selesai"
          },
          {
            "id": "js-9-4-tc-2",
            "label": "Uji 2",
            "inputDisplay": "tunggu(80).then(() => console.log(\"Lanjut\"))",
            "testCode": "await tunggu(80).then(() => console.log(\"Lanjut\"));",
            "expectedOutput": "Lanjut"
          }
        ]
      },
      {
        "id": "js-9-5",
        "title": "Soal 9.5",
        "description": "[Bab 9 — Asynchronous Process] Buat function cekStok(jumlah) yang mengembalikan Promise: resolve \"Stok tersedia\" jika jumlah > 0, selain itu reject \"Stok habis\". Panggil dengan 5 (pakai then), lalu dengan 0 (pakai catch), dan cetak hasilnya.",
        "expectedOutput": "Stok tersedia\nStok habis",
        "starterCode": "const cekStok = (jumlah) => new Promise((resolve, reject) => {\n  // TODO: Jika jumlah > 0 panggil resolve(\"Stok tersedia\")\n  // TODO: Selain itu panggil reject(\"Stok habis\")\n});\n",
        "testCases": [
          {
            "id": "js-9-5-tc-1",
            "label": "Uji 1",
            "inputDisplay": "cekStok(5) & cekStok(0)",
            "testCode": "await cekStok(5).then((p) => console.log(p));\nawait cekStok(0).catch((p) => console.log(p));",
            "expectedOutput": "Stok tersedia\nStok habis"
          },
          {
            "id": "js-9-5-tc-2",
            "label": "Uji 2",
            "inputDisplay": "cekStok(-2) & cekStok(10)",
            "testCode": "await cekStok(-2).catch((p) => console.log(p));\nawait cekStok(10).then((p) => console.log(p));",
            "expectedOutput": "Stok habis\nStok tersedia"
          }
        ]
      },
      {
        "id": "js-9-6",
        "title": "Soal 9.6",
        "description": "[Bab 9 — Asynchronous Process] Buat function ambil(id) yang mengembalikan Promise yang resolve \"Data id\" setelah id * 50 milidetik. Gunakan Promise.all untuk mengambil id 1 dan 2, lalu cetak hasilnya dipisahkan koma dan spasi.",
        "expectedOutput": "Data 1, Data 2",
        "starterCode": "const ambil = (id) => new Promise((resolve) => {\n  // TODO: Setelah id * 50 ms, panggil resolve(\"Data \" + id)\n});\n",
        "testCases": [
          {
            "id": "js-9-6-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Promise.all([ambil(1), ambil(2)])",
            "testCode": "await Promise.all([ambil(1), ambil(2)]).then((h) => console.log(h.join(\", \")));",
            "expectedOutput": "Data 1, Data 2"
          },
          {
            "id": "js-9-6-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Promise.all([ambil(3), ambil(4)])",
            "testCode": "await Promise.all([ambil(3), ambil(4)]).then((h) => console.log(h.join(\", \")));",
            "expectedOutput": "Data 3, Data 4"
          }
        ]
      },
      {
        "id": "js-9-7",
        "title": "Soal 9.7",
        "description": "[Bab 9 — Asynchronous Process] Buat function async bernama tampil yang mencetak \"Mulai\", menunggu 100 milidetik memakai await, lalu mencetak \"Selesai\". Panggil tampil().",
        "expectedOutput": "Mulai\nSelesai",
        "starterCode": "const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function tampil() {\n  // TODO: Cetak \"Mulai\", tunggu(100) dengan await, lalu cetak \"Selesai\"\n}\n",
        "testCases": [
          {
            "id": "js-9-7-tc-1",
            "label": "Uji 1",
            "inputDisplay": "await tampil()",
            "testCode": "await tampil();",
            "expectedOutput": "Mulai\nSelesai"
          },
          {
            "id": "js-9-7-tc-2",
            "label": "Uji 2",
            "inputDisplay": "tampil() mengembalikan Promise",
            "testCode": "const p = tampil();\nconsole.log(p instanceof Promise);\nawait p;",
            "expectedOutput": "true\nMulai\nSelesai"
          }
        ]
      },
      {
        "id": "js-9-8",
        "title": "Soal 9.8",
        "description": "[Bab 9 — Asynchronous Process] Buat function ambilUser(id) yang mengembalikan Promise berisi nama pengguna setelah 100 milidetik (\"Ani\" untuk id 1, \"Budi\" untuk id 2). Di dalam function async bernama main, ambil user 1 lalu user 2 secara berurutan dengan await, dan cetak namanya.",
        "expectedOutput": "Pesanan milik Ani",
        "starterCode": "const ambilUser = (id) => new Promise((resolve) => {\n  setTimeout(() => resolve(id === 1 ? \"Ani\" : \"Budi\"), 50);\n});\n\nconst ambilPesanan = (nama) => new Promise((resolve) => {\n  // TODO: Setelah 50 ms, resolve \"Pesanan milik \" + nama\n});\n",
        "testCases": [
          {
            "id": "js-9-8-tc-1",
            "label": "Uji 1",
            "inputDisplay": "ambilUser(1) -> ambilPesanan(nama)",
            "testCode": "const nama = await ambilUser(1);\nconsole.log(await ambilPesanan(nama));",
            "expectedOutput": "Pesanan milik Ani"
          },
          {
            "id": "js-9-8-tc-2",
            "label": "Uji 2",
            "inputDisplay": "ambilUser(2) -> ambilPesanan(nama)",
            "testCode": "const nama = await ambilUser(2);\nconsole.log(await ambilPesanan(nama));",
            "expectedOutput": "Pesanan milik Budi"
          }
        ]
      },
      {
        "id": "js-9-9",
        "title": "Soal 9.9",
        "description": "[Bab 9 — Asynchronous Process] Buat function ambil(id) yang mengembalikan Promise: jika id <= 0 reject dengan new Error(\"ID tidak valid\"), selain itu resolve \"OK\". Panggil ambil(0) di dalam function async memakai await dan try/catch, lalu cetak pesan errornya.",
        "expectedOutput": "ID tidak valid",
        "starterCode": "const ambil = (id) => new Promise((resolve, reject) => {\n  // TODO: Jika id <= 0 reject(new Error(\"ID tidak valid\"))\n  // TODO: Selain itu resolve(\"Data \" + id)\n});\n",
        "testCases": [
          {
            "id": "js-9-9-tc-1",
            "label": "Uji 1",
            "inputDisplay": "ambil(0)",
            "testCode": "try { await ambil(0); } catch (e) { console.log(e.message); }",
            "expectedOutput": "ID tidak valid"
          },
          {
            "id": "js-9-9-tc-2",
            "label": "Uji 2",
            "inputDisplay": "ambil(5) & ambil(-1)",
            "testCode": "try { console.log(await ambil(5)); } catch (e) { console.log(e.message); }\ntry { await ambil(-1); } catch (e) { console.log(e.message); }",
            "expectedOutput": "Data 5\nID tidak valid"
          }
        ]
      },
      {
        "id": "js-9-10",
        "title": "Soal 9.10",
        "description": "[Bab 9 — Asynchronous Process] Gunakan `await Promise.all([hargaPensil, hargaBuku])` untuk menjumlahkan keduanya lalu cetak totalnya.",
        "expectedOutput": "12000",
        "starterCode": "let hargaPensil = Promise.resolve(2000);\nlet hargaBuku = Promise.resolve(10000);\n\nasync function main() {\n  // TODO: Gunakan await Promise.all([hargaPensil, hargaBuku])\n  // TODO: Jumlahkan kedua harga dan tampilkan hasilnya dengan console.log(...)\n}\nawait main();\n",
        "testCases": [
          {
            "id": "js-9-10-tc-1",
            "label": "Uji 1",
            "inputDisplay": "hargaPensil = 2000, hargaBuku = 10000",
            "expectedOutput": "12000"
          },
          {
            "id": "js-9-10-tc-2",
            "label": "Uji 2",
            "inputDisplay": "hargaPensil = 3500, hargaBuku = 15000",
            "inputOverrides": {
              "hargaPensil": "Promise.resolve(3500)",
              "hargaBuku": "Promise.resolve(15000)"
            },
            "expectedOutput": "18500"
          }
        ]
      },
      {
        "id": "js-9-11",
        "title": "Soal 9.11",
        "description": "[Bab 9 — Asynchronous Process] Simulasi pemesanan kopi: function pesanKopi() mengembalikan Promise yang resolve \"Kopi siap\" setelah 100 milidetik. Di dalam function async bernama main, cetak \"Pesanan diterima\", tunggu pesanKopi(), cetak hasilnya, lalu cetak \"Selesai\".",
        "expectedOutput": "Pesanan diterima\nKopi siap\nSelesai",
        "starterCode": "const pesanKopi = () => new Promise((resolve) => {\n  // TODO: Setelah 50 ms, panggil resolve(\"Kopi siap\")\n});\n",
        "testCases": [
          {
            "id": "js-9-11-tc-1",
            "label": "Uji 1",
            "inputDisplay": "pesanKopi()",
            "testCode": "console.log(\"Pesanan diterima\");\nconsole.log(await pesanKopi());\nconsole.log(\"Selesai\");",
            "expectedOutput": "Pesanan diterima\nKopi siap\nSelesai"
          },
          {
            "id": "js-9-11-tc-2",
            "label": "Uji 2",
            "inputDisplay": "typeof pesanKopi()",
            "testCode": "const p = pesanKopi();\nconsole.log(p instanceof Promise);\nconsole.log(await p);",
            "expectedOutput": "true\nKopi siap"
          }
        ]
      },
      {
        "id": "js-9-12",
        "title": "Soal 9.12",
        "description": "[Bab 9 — Asynchronous Process] Ubah function berbasis callback berikut menjadi function yang mengembalikan Promise, lalu panggil dengan await di dalam function async dan cetak hasilnya.",
        "expectedOutput": "Ani",
        "starterCode": "// Ubah ambilNama agar mengembalikan Promise (tanpa parameter callback)\nfunction ambilNama(callback) {\n  setTimeout(() => callback(\"Ani\"), 100);\n}\n",
        "testCases": [
          {
            "id": "js-9-12-tc-1",
            "label": "Uji 1",
            "inputDisplay": "await ambilNama()",
            "testCode": "console.log(await ambilNama());",
            "expectedOutput": "Ani"
          },
          {
            "id": "js-9-12-tc-2",
            "label": "Uji 2",
            "inputDisplay": "ambilNama() instanceof Promise",
            "testCode": "const p = ambilNama();\nconsole.log(p instanceof Promise);\nconsole.log(await p);",
            "expectedOutput": "true\nAni"
          }
        ]
      },
      {
        "id": "js-9-13",
        "title": "Soal 9.13",
        "description": "[Bab 9 — Asynchronous Process] Kode berikut mencetak Promise, bukan data. Perbaiki agar mencetak \"Data\".",
        "expectedOutput": "Data",
        "starterCode": "const ambil = () => new Promise((resolve) => setTimeout(() => resolve(\"Data\"), 50));\n\n// Perbaiki baris di bawah agar mencetak \"Data\", bukan Promise\nasync function main() {\n  const hasil = ambil();\n  console.log(hasil);\n}\n",
        "testCases": [
          {
            "id": "js-9-13-tc-1",
            "label": "Uji 1",
            "inputDisplay": "await main()",
            "testCode": "await main();",
            "expectedOutput": "Data"
          },
          {
            "id": "js-9-13-tc-2",
            "label": "Uji 2",
            "inputDisplay": "main() mengembalikan Promise",
            "testCode": "await main();",
            "expectedOutput": "Data"
          }
        ]
      },
      {
        "id": "js-9-14",
        "title": "Soal 9.14",
        "description": "[Bab 9 — Asynchronous Process] Buat function async bernama hitungMundur(n) yang mencetak angka dari n sampai 1 dengan jeda 50 milidetik di setiap angka (gunakan await), lalu mencetak \"Selesai!\". Panggil hitungMundur(3).",
        "expectedOutput": "3\n2\n1",
        "starterCode": "const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function hitungMundur(n) {\n  // TODO: Loop dari i = n turun ke 1, cetak i lalu await tunggu(50)\n}\n",
        "testCases": [
          {
            "id": "js-9-14-tc-1",
            "label": "Uji 1",
            "inputDisplay": "await hitungMundur(3)",
            "testCode": "await hitungMundur(3);",
            "expectedOutput": "3\n2\n1"
          },
          {
            "id": "js-9-14-tc-2",
            "label": "Uji 2",
            "inputDisplay": "await hitungMundur(4)",
            "testCode": "await hitungMundur(4);",
            "expectedOutput": "4\n3\n2\n1"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript-bab-10",
    "category": "pemrograman",
    "itemId": "javascript",
    "studySet": "bab-10",
    "nextMaterialHref": "/practice/pemrograman/javascript",
    "moduleLabel": "LATIHAN · BAB 10",
    "title": "Latihan JavaScript — Bab 10 — Uji Pemahaman Lanjutan",
    "description": "Kerjakan setiap soal lalu klik Uji Coba untuk memeriksa beberapa kasus uji. Gunakan Lanjut Soal untuk menyimpan jawaban & skor, lalu Submit setelah semua soal selesai.",
    "language": "javascript",
    "filename": "main.js",
    "questions": [
      {
        "id": "js-10-1",
        "title": "Soal 10.1",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat function cekPalindrom(teks) yang mengembalikan true jika teks sama dengan kebalikannya. Uji dengan \"katak\" dan \"buku\".",
        "expectedOutput": "true\nfalse",
        "starterCode": "function cekPalindrom(teks) {\n  // TODO: Kembalikan true jika teks sama dengan kebalikannya, selain itu false\n}\n",
        "testCases": [
          {
            "id": "js-10-1-tc-1",
            "label": "Uji 1",
            "inputDisplay": "cekPalindrom(\"katak\") & cekPalindrom(\"kucing\")",
            "testCode": "console.log(cekPalindrom(\"katak\"));\nconsole.log(cekPalindrom(\"kucing\"));",
            "expectedOutput": "true\nfalse"
          },
          {
            "id": "js-10-1-tc-2",
            "label": "Uji 2",
            "inputDisplay": "cekPalindrom(\"malam\") & cekPalindrom(\"pagi\")",
            "testCode": "console.log(cekPalindrom(\"malam\"));\nconsole.log(cekPalindrom(\"pagi\"));",
            "expectedOutput": "true\nfalse"
          }
        ]
      },
      {
        "id": "js-10-2",
        "title": "Soal 10.2",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Urutkan huruf-huruf pada string `kata` berdasarkan abjad, lalu tampilkan hasilnya sebagai string baru.",
        "expectedOutput": "aacijprstv",
        "starterCode": "let kata = \"javascript\";\n\n// TODO: Gunakan split(\"\"), sort(), dan join(\"\"), lalu tampilkan hasilnya\n",
        "testCases": [
          {
            "id": "js-10-2-tc-1",
            "label": "Uji 1",
            "inputDisplay": "kata = \"javascript\"",
            "expectedOutput": "aacijprstv"
          },
          {
            "id": "js-10-2-tc-2",
            "label": "Uji 2",
            "inputDisplay": "kata = \"kabiru\"",
            "inputOverrides": {
              "kata": "\"kabiru\""
            },
            "expectedOutput": "abikru"
          }
        ]
      },
      {
        "id": "js-10-3",
        "title": "Soal 10.3",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Hitung jumlah huruf vokal (`a, i, u, e, o`) pada `kata` memakai `filter`, lalu tampilkan jumlahnya.",
        "expectedOutput": "4",
        "starterCode": "let kata = \"pemrograman\";\n\n// TODO: Pecah dengan split(\"\"), filter huruf vokal (\"aiueo\".includes(h)), lalu tampilkan .length\n",
        "testCases": [
          {
            "id": "js-10-3-tc-1",
            "label": "Uji 1",
            "inputDisplay": "kata = \"pemrograman\"",
            "expectedOutput": "4"
          },
          {
            "id": "js-10-3-tc-2",
            "label": "Uji 2",
            "inputDisplay": "kata = \"pendidikan\"",
            "inputOverrides": {
              "kata": "\"pendidikan\""
            },
            "expectedOutput": "4"
          }
        ]
      },
      {
        "id": "js-10-4",
        "title": "Soal 10.4",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Tampilkan angka 1 sampai `batas` dengan aturan Fizz (habis dibagi 3), Buzz (habis dibagi 5), FizzBuzz (habis dibagi 3 dan 5).",
        "expectedOutput": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
        "starterCode": "let batas = 15;\n\nfor (let i = 1; i <= batas; i++) {\n  // TODO: Terapkan aturan FizzBuzz di sini\n}\n",
        "testCases": [
          {
            "id": "js-10-4-tc-1",
            "label": "Uji 1",
            "inputDisplay": "batas = 15",
            "expectedOutput": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz"
          },
          {
            "id": "js-10-4-tc-2",
            "label": "Uji 2",
            "inputDisplay": "batas = 6",
            "inputOverrides": {
              "batas": "6"
            },
            "expectedOutput": "1\n2\nFizz\n4\nBuzz\nFizz"
          }
        ]
      },
      {
        "id": "js-10-5",
        "title": "Soal 10.5",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Ubah huruf pertama setiap kata pada `kalimat` menjadi huruf kapital, lalu cetak hasilnya.",
        "expectedOutput": "Belajar Javascript Itu Seru",
        "starterCode": "let kalimat = \"belajar javascript itu seru\";\n\n// TODO: Pecah per kata dengan split(\" \"), kapitalkan huruf pertama tiap kata, lalu gabung dengan join(\" \")\n",
        "testCases": [
          {
            "id": "js-10-5-tc-1",
            "label": "Uji 1",
            "inputDisplay": "kalimat = \"belajar javascript itu seru\"",
            "expectedOutput": "Belajar Javascript Itu Seru"
          },
          {
            "id": "js-10-5-tc-2",
            "label": "Uji 2",
            "inputDisplay": "kalimat = \"kode bersih mudah dibaca\"",
            "inputOverrides": {
              "kalimat": "\"kode bersih mudah dibaca\""
            },
            "expectedOutput": "Kode Bersih Mudah Dibaca"
          }
        ]
      },
      {
        "id": "js-10-6",
        "title": "Soal 10.6",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat deret fibonacci 8 suku pertama (0, 1, 1, 2, ...) memakai function rekursif fibonacci(n), lalu tampilkan dipisahkan koma dan spasi.",
        "expectedOutput": "0, 1, 1, 2, 3, 5, 8, 13",
        "starterCode": "function fibonacci(n) {\n  // TODO: Kembalikan suku fibonacci ke-n secara rekursif (fibonacci(0)=0, fibonacci(1)=1)\n}\n",
        "testCases": [
          {
            "id": "js-10-6-tc-1",
            "label": "Uji 1",
            "inputDisplay": "8 suku pertama (n = 0..7)",
            "testCode": "const h = [];\nfor (let i = 0; i < 8; i++) h.push(fibonacci(i));\nconsole.log(h.join(\", \"));",
            "expectedOutput": "0, 1, 1, 2, 3, 5, 8, 13"
          },
          {
            "id": "js-10-6-tc-2",
            "label": "Uji 2",
            "inputDisplay": "5 suku pertama (n = 0..4)",
            "testCode": "const h = [];\nfor (let i = 0; i < 5; i++) h.push(fibonacci(i));\nconsole.log(h.join(\", \"));",
            "expectedOutput": "0, 1, 1, 2, 3"
          }
        ]
      },
      {
        "id": "js-10-7",
        "title": "Soal 10.7",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat class Siswa dengan constructor (nama, nilai). Dari data Ani (80), Budi (55), dan Cici (90), tampilkan nama siswa yang lulus (nilai >= 70) memakai filter dan map, dipisahkan koma dan spasi.",
        "expectedOutput": "Ani, Cici",
        "starterCode": "class Siswa {\n  constructor(nama, nilai) {\n    this.nama = nama;\n    this.nilai = nilai;\n  }\n\n  lulus() {\n    // TODO: Kembalikan true jika this.nilai >= 75, selain itu false\n  }\n}\n",
        "testCases": [
          {
            "id": "js-10-7-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Ani(80), Budi(55), Cici(90)",
            "testCode": "const daftar = [new Siswa(\"Ani\", 80), new Siswa(\"Budi\", 55), new Siswa(\"Cici\", 90)];\nconsole.log(daftar.filter((s) => s.lulus()).map((s) => s.nama).join(\", \"));",
            "expectedOutput": "Ani, Cici"
          },
          {
            "id": "js-10-7-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Dedi(75), Eka(70), Fajar(88)",
            "testCode": "const daftar = [new Siswa(\"Dedi\", 75), new Siswa(\"Eka\", 70), new Siswa(\"Fajar\", 88)];\nconsole.log(daftar.filter((s) => s.lulus()).map((s) => s.nama).join(\", \"));",
            "expectedOutput": "Dedi, Fajar"
          }
        ]
      },
      {
        "id": "js-10-8",
        "title": "Soal 10.8",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat class Bentuk dengan method luas(), lalu Persegi (sisi) dan PersegiPanjang (p, l) yang meng-override luas(). Simpan Persegi(4) dan PersegiPanjang(6, 3) dalam array, hitung total luasnya memakai reduce, dan tampilkan dengan label seperti pada output.",
        "expectedOutput": "34",
        "starterCode": "class Bentuk {\n  luas() { return 0; }\n}\n\nclass Persegi extends Bentuk {\n  constructor(sisi) {\n    super();\n    this.sisi = sisi;\n  }\n  // TODO: Override luas()\n}\n\nclass PersegiPanjang extends Bentuk {\n  constructor(p, l) {\n    super();\n    this.p = p;\n    this.l = l;\n  }\n  // TODO: Override luas()\n}\n",
        "testCases": [
          {
            "id": "js-10-8-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Persegi(4) & PersegiPanjang(3, 6)",
            "testCode": "const total = [new Persegi(4), new PersegiPanjang(3, 6)].map((b) => b.luas()).reduce((a, b) => a + b, 0);\nconsole.log(total);",
            "expectedOutput": "34"
          },
          {
            "id": "js-10-8-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Persegi(5) & PersegiPanjang(2, 8)",
            "testCode": "const total = [new Persegi(5), new PersegiPanjang(2, 8)].map((b) => b.luas()).reduce((a, b) => a + b, 0);\nconsole.log(total);",
            "expectedOutput": "41"
          }
        ]
      },
      {
        "id": "js-10-9",
        "title": "Soal 10.9",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat class Produk dengan constructor (nama, harga) dan harga disimpan di field privat #harga (sediakan getter harga). Dari Pensil (2000), Buku (10000), dan Tas (50000), tampilkan nama produk dengan harga >= 5000 dipisahkan koma dan spasi, lalu tampilkan total harga seluruh produk.",
        "expectedOutput": "22000",
        "starterCode": "class Produk {\n  #harga;\n  constructor(nama, harga) {\n    this.nama = nama;\n    this.#harga = harga;\n  }\n\n  hargaDenganPajak(persen) {\n    // TODO: Kembalikan this.#harga + (this.#harga * persen / 100)\n  }\n}\n",
        "testCases": [
          {
            "id": "js-10-9-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Produk(\"Buku\", 20000), pajak 10%",
            "testCode": "const p = new Produk(\"Buku\", 20000);\nconsole.log(p.hargaDenganPajak(10));",
            "expectedOutput": "22000"
          },
          {
            "id": "js-10-9-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Produk(\"Tas\", 50000), pajak 20%",
            "testCode": "const p = new Produk(\"Tas\", 50000);\nconsole.log(p.hargaDenganPajak(20));",
            "expectedOutput": "60000"
          }
        ]
      },
      {
        "id": "js-10-10",
        "title": "Soal 10.10",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat function ambil(id) yang mengembalikan Promise berisi \"Data id\" setelah 50 milidetik. Ambil id 1, 2, dan 3 sekaligus dengan Promise.all dan map, lalu cetak hasilnya dipisahkan koma dan spasi.",
        "expectedOutput": "Data 1, Data 2, Data 3",
        "starterCode": "const ambil = (id) => new Promise((resolve) => {\n  // TODO: Setelah 50 ms, resolve(\"Data \" + id)\n});\n",
        "testCases": [
          {
            "id": "js-10-10-tc-1",
            "label": "Uji 1",
            "inputDisplay": "Promise.all([ambil(1), ambil(2), ambil(3)])",
            "testCode": "const hasil = await Promise.all([ambil(1), ambil(2), ambil(3)]);\nconsole.log(hasil.join(\", \"));",
            "expectedOutput": "Data 1, Data 2, Data 3"
          },
          {
            "id": "js-10-10-tc-2",
            "label": "Uji 2",
            "inputDisplay": "Promise.all([ambil(4), ambil(5)])",
            "testCode": "const hasil = await Promise.all([ambil(4), ambil(5)]);\nconsole.log(hasil.join(\", \"));",
            "expectedOutput": "Data 4, Data 5"
          }
        ]
      },
      {
        "id": "js-10-11",
        "title": "Soal 10.11",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat class Akun dengan field privat #saldo (awal 0), method async setor(jumlah) yang menunggu 100 milidetik lalu menambah saldo, dan method getSaldo(). Di dalam function async, setor 50000 lalu 25000 dengan await, kemudian cetak saldo.",
        "expectedOutput": "75000",
        "starterCode": "const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nclass Akun {\n  #saldo = 0;\n\n  async setor(jumlah) {\n    await tunggu(50);\n    // TODO: Tambahkan jumlah ke this.#saldo jika jumlah > 0\n  }\n\n  getSaldo() {\n    return this.#saldo;\n  }\n}\n",
        "testCases": [
          {
            "id": "js-10-11-tc-1",
            "label": "Uji 1",
            "inputDisplay": "setor(50000), setor(25000)",
            "testCode": "const a = new Akun();\nawait a.setor(50000);\nawait a.setor(25000);\nconsole.log(a.getSaldo());",
            "expectedOutput": "75000"
          },
          {
            "id": "js-10-11-tc-2",
            "label": "Uji 2",
            "inputDisplay": "setor(100000), setor(15000)",
            "testCode": "const a = new Akun();\nawait a.setor(100000);\nawait a.setor(15000);\nconsole.log(a.getSaldo());",
            "expectedOutput": "115000"
          }
        ]
      },
      {
        "id": "js-10-12",
        "title": "Soal 10.12",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Function berikut mengubah array aslinya (impure). Perbaiki agar array asli tidak berubah dengan mengurutkan salinannya.",
        "expectedOutput": "b, a, c\na, b, c",
        "starterCode": "// Perbaiki function `urut` agar mengembalikan array terurut tanpa mengubah array asli\nfunction urut(arr) {\n  return arr.sort();\n}\n",
        "testCases": [
          {
            "id": "js-10-12-tc-1",
            "label": "Uji 1",
            "inputDisplay": "[\"b\", \"a\", \"c\"]",
            "testCode": "const asli = [\"b\", \"a\", \"c\"];\nconst hasil = urut(asli);\nconsole.log(asli.join(\", \"));\nconsole.log(hasil.join(\", \"));",
            "expectedOutput": "b, a, c\na, b, c"
          },
          {
            "id": "js-10-12-tc-2",
            "label": "Uji 2",
            "inputDisplay": "[\"z\", \"m\", \"a\"]",
            "testCode": "const asli = [\"z\", \"m\", \"a\"];\nconst hasil = urut(asli);\nconsole.log(asli.join(\", \"));\nconsole.log(hasil.join(\", \"));",
            "expectedOutput": "z, m, a\na, m, z"
          }
        ]
      },
      {
        "id": "js-10-13",
        "title": "Soal 10.13",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Buat class Unduhan dengan constructor (nama) dan method async mulai() yang mencetak \"Mulai nama\", menunggu 100 milidetik, lalu mencetak \"Selesai nama\". Jalankan unduhan \"file1\" dan \"file2\" secara berurutan dengan await.",
        "expectedOutput": "Mulai unduh materi.pdf\nSelesai unduh materi.pdf",
        "starterCode": "const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nclass Unduhan {\n  constructor(nama) {\n    this.nama = nama;\n  }\n\n  async mulai() {\n    // TODO: Cetak \"Mulai unduh \" + this.nama, await tunggu(50), lalu cetak \"Selesai unduh \" + this.nama\n  }\n}\n",
        "testCases": [
          {
            "id": "js-10-13-tc-1",
            "label": "Uji 1",
            "inputDisplay": "new Unduhan(\"materi.pdf\").mulai()",
            "testCode": "await new Unduhan(\"materi.pdf\").mulai();",
            "expectedOutput": "Mulai unduh materi.pdf\nSelesai unduh materi.pdf"
          },
          {
            "id": "js-10-13-tc-2",
            "label": "Uji 2",
            "inputDisplay": "new Unduhan(\"latihan.js\").mulai()",
            "testCode": "await new Unduhan(\"latihan.js\").mulai();",
            "expectedOutput": "Mulai unduh latihan.js\nSelesai unduh latihan.js"
          }
        ]
      },
      {
        "id": "js-10-14",
        "title": "Soal 10.14",
        "description": "[Bab 10 — Uji Pemahaman Lanjutan] Kode berikut mencetak Promise, bukan angka. Perbaiki agar mencetak 20.",
        "expectedOutput": "20",
        "starterCode": "const kaliDua = (n) => new Promise((resolve) => setTimeout(() => resolve(n * 2), 50));\n\n// Perbaiki baris di bawah agar mencetak angka hasil kaliDua(n), bukan Promise\nasync function main(n) {\n  const hasil = kaliDua(n);\n  console.log(hasil);\n}\n",
        "testCases": [
          {
            "id": "js-10-14-tc-1",
            "label": "Uji 1",
            "inputDisplay": "main(10)",
            "testCode": "await main(10);",
            "expectedOutput": "20"
          },
          {
            "id": "js-10-14-tc-2",
            "label": "Uji 2",
            "inputDisplay": "main(7)",
            "testCode": "await main(7);",
            "expectedOutput": "14"
          }
        ]
      }
    ]
  }
];
