# Aturan Desain Website FIXORA (Anti-AI Slop)

## 1. Palet Warna Resmi FIXORA (Enak Dipandang & Kontras Nyaman)
- Gunakan tema terang (light mode) yang bersih, terstruktur, dan modern:
  - Background utama halaman: `#F8FAFC` (Putih lembut agar tidak menyilaukan mata)
  - Permukaan kartu & tabel: `#FFFFFF` dengan garis tepi tipis `1px solid #E2E8F0`
  - Warna dominan / Header & Teks Judul: `#0F172A` dan `#131B4D` (Deep Navy — melambangkan kepercayaan & profesionalisme)
  - Warna aksen utama (Tombol CTA, link aktif, badge kategori): `#0284C7` (Electric Blue — melambangkan inovasi & teknologi), dengan hover `#0369A1`
  - Warna teks paragraf: `#334155` (Abu-abu gelap agar mudah dibaca)
- DILARANG menggunakan latar belakang gelap dengan gradasi ungu/neon berlebihan, efek kaca buram (glassmorphism), atau bayangan (box-shadow) yang tebal. Jika memakai shadow, cukup sangat halus (`0 1px 3px rgba(15, 23, 42, 0.06)`).

## 2. Tipografi & Gaya Penulisan
- Gunakan Google Fonts `Plus Jakarta Sans` untuk seluruh heading/judul dan `Inter` untuk teks paragraf.
- Gunakan `JetBrains Mono` khusus untuk label kode layanan, angka harga/estimasi, serta nomor langkah SOP.
- DILARANG menggunakan emoji di judul, tombol, atau navigasi.
- DILARANG menggunakan kata klise bahasa Inggris atau kata hiperbola ("Revolusioner", "Terbaik di Dunia"). Gunakan Bahasa Indonesia yang lugas, teknis, transparan, dan profesional sesuai karakter FIXORA.

## 3. Tata Letak (Layout) & Komponen
- Gunakan container utama `max-width: 1140px` dengan jarak antar bagian (section padding) yang lega (`72px 0`) agar tampilan tidak sesak.
- Hero Section: Gunakan tata letak 2 kolom rata kiri (left-aligned). Kolom kiri berisi badge kecil, judul utama, subjudul deskripsi, dan 2 tombol aksi. Kolom kanan berisi kartu ringkasan status layanan / keunggulan teknis.
- Gunakan sudut membulat yang rapi dan konsisten (`border-radius: 8px` untuk kartu/kontainer, `6px` untuk tombol dan input form). DILARANG memakai bentuk kapsul penuh (`9999px`) pada tombol utama.
- Tampilkan daftar layanan (Computer Care & Network Support) dalam tab atau dua kelompok grid yang bersih, dan tampilkan bagian Price List dalam format tabel harga yang rapi dengan perataan angka di sebelah kanan.