# Macbook-Wishlist

**Nabung Dulu** adalah tracker tabungan pribadi untuk MacBook Air 13 inci dengan chip M5, RAM 16 GB, dan SSD 512 GB. Tampilannya memakai gaya brutalist dengan warna kuning dan biru cerah, serta menyesuaikan layar desktop dan HP.

## Cara pakai

1. Buka **Kelola tabungan** dan masukkan harga yang kamu incar. Target awalnya Rp20.000.000 dan bisa diubah.
2. Masukkan nominal setoran dan pilih **Tambah**. Saldo awalnya Rp0.
3. Lihat persentase progres, sisa target, dan pesan motivasi yang berubah seiring tabungan bertambah.

Saldo dan target tersimpan di browser yang digunakan. Membuka situs di browser atau alamat lain akan memulai tabungan baru dari Rp0.

## Jalankan secara lokal

Proyek ini memakai HTML, CSS, dan JavaScript. Jalankan perintah berikut dari root repositori jika Python tersedia:

```sh
python -m http.server 8765
```

Buka [http://localhost:8765/](http://localhost:8765/).

| File | Isi |
| --- | --- |
| `index.html` | Struktur halaman tracker |
| `style.css` | Tata letak dan gaya visual responsif |
| `app.js` | Setoran, target harga, progres, dan penyimpanan lokal |
