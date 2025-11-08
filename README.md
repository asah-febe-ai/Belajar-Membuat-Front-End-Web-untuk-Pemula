.# Bookshelf App

Aplikasi web sederhana untuk mengelola koleksi buku pribadi. Pengguna dapat menambahkan, mengedit, menghapus, dan mencari buku, serta menandai buku sebagai selesai atau belum selesai dibaca. Aplikasi ini menggunakan penyimpanan lokal (localStorage) untuk menyimpan data buku.

Ini adalah starter project untuk siswa yang sedang mengerjakan tugas akhir kelas Belajar Membuat Front-End Web untuk Pemula.

## Fitur

- **Tambah Buku**: Formulir untuk menambahkan buku baru dengan judul, penulis, tahun terbit, dan status selesai dibaca.
- **Edit Buku**: Kemampuan untuk mengedit detail buku yang sudah ada.
- **Hapus Buku**: Menghapus buku dari koleksi.
- **Pencarian Buku**: Cari buku berdasarkan judul.
- **Rak Buku**: Memisahkan buku ke dalam dua rak: "Belum Dibaca" dan "Selesai Dibaca".
- **Dark Mode**: Toggle untuk mengubah tema aplikasi ke mode gelap.
- **Notifikasi Toast**: Pesan feedback untuk setiap aksi (tambah, edit, hapus).
- **Responsif**: Desain yang responsif untuk perangkat mobile dan desktop.
- **Animasi**: Animasi halus untuk elemen-elemen UI.

## Teknologi yang Digunakan

- **HTML5**: Struktur dasar aplikasi.
- **CSS3**: Styling dan animasi, termasuk dark mode.
- **JavaScript (ES6+)**: Logika aplikasi, manipulasi DOM, dan penyimpanan data.
- **localStorage**: Penyimpanan data buku secara lokal di browser.

## Struktur Proyek

```
bookshelf-app-starter-project/
├── index.html          # File HTML utama
├── main.js             # Logika JavaScript aplikasi
├── style.css           # Styling CSS
├── README.md           # Dokumentasi proyek
├── assets/
│   └── images/         # Gambar-gambar (ikon buku, cari, dll.)
└── submission.zip      # File submission (opsional)
```

## Cara Menjalankan Proyek

1. **Clone atau Download**: Unduh atau clone repositori ini ke komputer Anda.
2. **Buka di Browser**: Buka file `index.html` langsung di browser web (Chrome, Firefox, dll.).
   - Tidak diperlukan server lokal karena aplikasi menggunakan localStorage.
3. **Mulai Menggunakan**: Tambahkan buku melalui formulir, cari buku, atau edit/hapus buku yang ada.

### Catatan
- Pastikan browser Anda mendukung localStorage dan ES6+.
- Data buku akan disimpan secara lokal di browser dan tidak hilang kecuali cache dibersihkan.

## Ketentuan Pengerjaan Tugas

Untuk mempermudah penilaian submission yang dikirim, Anda perlu memahami ketentuan-ketentuan berikut dalam mengerjakan tugas ini.

- Anda dilarang mengedit atau menghapus atribut `data-testid` pada elemen-elemen HTML.
- Ini masih berkaitan dengan poin sebelumnya. Jika Anda memiliki kebutuhan seperti styling elemen dan perlu menambahkan atribut seperti class, itu tidak dilarang selama atribut `data-testid` beserta nilainya tidak diubah atau dihapus.
- Dalam menampilkan data-data buku, Anda wajib memberikan beberapa atribut pada setiap elemennya.

  - `data-bookid`: menampung nilai ID masing-masing buku.
  - `data-testid`: penanda jenis data buku yang ditampilkan. Berikut daftarnya.
    - `bookItem`: elemen kontainer yang menampung data-data buku.
    - `bookItemTitle`: judul buku
    - `bookItemAuthor`: penulis buku
    - `bookItemYear`: tahun rilis buku
    - `bookItemIsCompleteButton`: tombol untuk mengubah kondisi buku dari "Belum selesai dibaca" menjadi "Selesai dibaca" atau sebaliknya.
    - `bookItemDeleteButton`: tombol untuk menghapus buku.
    - `bookItemEditButton`: tombol untuk mengubah data buku.

  Agar pengerjaan tugas lebih mudah, Anda dapat mengikuti templat buku berikut.

```html
<div data-bookid="{{ ID_buku }}" data-testid="bookItem">
  <h3 data-testid="bookItemTitle">{{ judul_buku }}</h3>
  <p data-testid="bookItemAuthor">Penulis: {{ penulis_buku }}</p>
  <p data-testid="bookItemYear">Tahun: {{ tahun_rilis_buku }}</p>
  <div>
    <button data-testid="bookItemIsCompleteButton">{{ tombol_untuk_ubah_kondisi }}</button>
    <button data-testid="bookItemDeleteButton">{{ tombol_untuk_hapus }}</button>
    <button data-testid="bookItemEditButton">{{ tombol_untuk_edit }}</button>
  </div>
</div>
```

Selamat mengerjakan dan sukses selalu!
