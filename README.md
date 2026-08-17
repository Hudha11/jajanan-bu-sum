# Jajanan Bu Sum — React + Vite

## Menjalankan project

```bash
npm install
npm run dev
```

Kemudian buka alamat Vite yang tampil di terminal.

## Yang perlu diganti

1. Nomor WhatsApp di `src/main.jsx`
   - Cari `6281234567890`
   - Ganti dengan nomor WhatsApp Bu Sum tanpa tanda `+`.

2. Foto produk
   - Area placeholder sudah dibuat di hero, cerita, dan kartu produk.
   - Ganti dengan `<img src="...">` atau file gambar dari folder `public`.

3. Data lokasi
   - Edit array `locations` di `src/main.jsx`.

4. Domain QR Code
   - QR pada packaging sebaiknya diarahkan ke domain website, misalnya:
     `https://jajananbusum.com`

## Catatan

Template ini sengaja tidak memakai backend/database agar sederhana dan mudah dikembangkan.
