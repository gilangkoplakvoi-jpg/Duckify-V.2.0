# Situs download Duckify

Situs statis. Tidak perlu build, tidak ada dependensi.

## Struktur

```
index.html            halaman utama
404.html              halaman jika alamat tidak ada
robots.txt
vercel.json           header APK, cache, dan keamanan
assets/
  css/style.css       semua gaya (tema gelap dan krem ada di sini)
  js/main.js          ganti tema, salin SHA-256, deteksi bukan-Android
  img/                logo, ikon, dan sprite bebek (duck-sprite.png)
  scene/              aset pemandangan pixel (bukit, pohon, awan, matahari, bulan)
downloads/
  LURA.apk            berkas yang diunduh pengunjung
```

## Deploy ke Vercel

Buat proyek BARU (jangan timpa proyek aplikasi lama), lalu:

    npx vercel
    npx vercel --prod

## Mengganti versi APK

1. Timpa `downloads/LURA.apk` dengan build baru.
2. Hitung hash baru: `sha256sum downloads/LURA.apk`
3. Di `index.html` ubah: nomor versi, ukuran (MB), dan SHA-256 (cari `id="hash"`).
4. Di `vercel.json` ubah nama berkas pada `Content-Disposition`.
   Di `index.html` ubah juga `download="Duckify-v0.1.apk"`.

## Menambah gambar pratinjau saat dibagikan

Tambahkan `og:image` dengan alamat lengkap domain Anda, misalnya
`<meta property="og:image" content="https://domain-anda/assets/img/og.png">`.
