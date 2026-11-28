# SIM-PSDM Ormawa (Sistem Penilaian & Insight Evaluasi Anggota)

Aplikasi web modern berbasis data yang dirancang khusus untuk **Divisi HR / PSDM (Pengembangan Sumber Daya Mahasiswa)** organisasi mahasiswa (Ormawa) untuk menilai, memantau, dan menghasilkan rekomendasi tindak lanjut bagi seluruh anggota organisasi.

---

## 📌 Fitur Utama

1. **Dashboard Eksekutif & Visualisasi Data**:
   - Ringkasan metrik: Total anggota, rasio penilaian, rata-rata skor ormawa, jumlah staf *High Performer* vs *At-Risk*.
   - **Grafik Rata-rata Skor per Divisi** (BPH, PSDM, Acara, Humas, Kestari, Danus).
   - **Grafik Distribusi Predikat Kinerja** (S, A, B, C, D).
   - **Executive Summary Otomatis**: Menganalisis divisi paling solid, pilar kompetensi terlemah, dan kesiapan suksesi kepengurusan.
   - Daftar cepat **Bintang Ormawa (Top Talent)** dan **Prioritas Coaching HR (At-Risk)**.

2. **Rubrik 4 Pilar KPI Terstandar**:
   - **Pilar 1: Kedisiplinan & Komitmen (Bobot 25%)**: Kehadiran rapat divisi & pleno, ketepatan waktu hadir, ketaatan deadline.
   - **Pilar 2: Kualitas Kinerja & Eksekusi Proker (Bobot 30%)**: Ketuntasan jobdesk, inisiatif *problem solving*, kerapian output kerja.
   - **Pilar 3: Komunikasi & Kerjasama Tim (Bobot 25%)**: Responsivitas koordinasi grup WA, etika bersikap, solidaritas saling membantu rekan.
   - **Pilar 4: Kepemimpinan & Adaptabilitas (Bobot 20%)**: Keterbukaan terhadap saran/evaluasi, kematangan di bawah tekanan, potensi daya pimpin.

3. **Smart HR Insight & Roadmap Engine**:
   - Menghasilkan diagnosis dan rekomendasi tindakan nyata otomatis untuk setiap individu anggota:
     - **Potensi Burnout / Schedule Conflict**: Jika kinerja tinggi namun presensi rendah akibat jadwal kuliah/praktikum.
     - **Hambatan Kolaborasi**: Jika anggota cenderung pasif/slow-response dalam tim.
     - **Kandidat Suksesi BPH / Koordinator**: Jika menunjukkan skor kepemimpinan tinggi dan predikat S/A.
     - **Intervensi Kritis (Hearing 1-on-1)**: Jika skor berada di bawah 60 (Predikat D).

4. **Pengelolaan Data Anggota**:
   - Pencarian cepat nama anggota, NIM, divisi, dan role.
   - Filter multikriteria berdasarkan Divisi, Status Penilaian, dan Predikat.
   - Form penilaian interaktif dengan slider skor interaktif dan catatan kualitatif (*Strengths, Improvements, HR Notes*).
   - Tambah dan hapus anggota dinamis.
   - Data otomatis tersimpan di peramban (**LocalStorage**) sehingga tidak hilang saat direfresh.
   - Ekspor seluruh rekap penilaian ke format **Excel / CSV**.
   - Cetak langsung lembar raport evaluasi anggota (**Print / PDF Ready**).

---

## 🎯 Standar Skala Predikat

| Predikat | Rentang Nilai | Status | Kebijakan Tindak Lanjut HR |
| :---: | :---: | :---: | :--- |
| **S** | 90 - 100 | *Exceptional Talent* | Kandidat unggulan BPH / Koordinator Divisi periode depan. |
| **A** | 80 - 89.9 | *High Performer* | Layak dipercaya sebagai Ketua Pelaksana proker strategis. |
| **B** | 70 - 79.9 | *Solid Contributor* | Kinerja stabil, butuh pemolesan pada sub-indikator tertentu. |
| **C** | 60 - 69.9 | *Needs Coaching* | Jadwalkan sesi *hearing* 1-on-1 bersama HR untuk mencari akar kendala. |
| **D** | < 60 | *Critical / Warning* | Peringatan resmi / SP1, evaluasi kelanjutan status keanggotaan. |

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dapat langsung dijalankan tanpa perlu instalasi paket berat!

### Cara 1: Buka Langsung di Browser
Cukup klik dua kali (double-click) file `index.html` pada File Explorer Anda, atau seret file `index.html` ke Google Chrome / Edge / Firefox.

### Cara 2: Menjalankan Server Python Lokal (Rekomendasi)
Buka terminal / PowerShell di folder proyek ini, lalu jalankan:
```bash
python server.py
```
Aplikasi akan otomatis terbuka di browser pada alamat:
`http://localhost:8000`
