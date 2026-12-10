# ClickDone

ClickDone adalah situs statis HTML, CSS, dan JavaScript. Buka index.html untuk beranda atau harga.html untuk katalog. Gunakan server lokal agar penyimpanan keranjang dapat digunakan di kedua halaman.

## Katalog dan pemesanan

script.js berisi katalog lama, paket hemat, biaya ekspres, dan alur checkout. service-options.js berisi formulir, tarif, dan pilihan untuk enam layanan baru. Estimasi mengikuti pilihan pelanggan. Scopus menunggu penawaran admin. Keranjang dan kode pesanan disimpan di browser. Checkout membuat satu pesan WhatsApp per nomor admin. Pelanggan menekan Kirim di WhatsApp dan melampirkan materi sendiri.

## Cloudflare Workers

Jalankan `node build.mjs` untuk membuat dist dengan file publik yang terdaftar secara eksplisit. Untuk mencoba Worker secara lokal, jalankan `npx wrangler dev` setelah build.

Di Cloudflare Dashboard, buka Workers & Pages, pilih Worker **clickdone**, lalu buka **Settings → Builds**. Hubungkan repositori GitHub **zilanejustitia/clickdone** ke Worker tersebut jika belum terhubung.

| Pengaturan | Nilai |
| --- | --- |
| Production branch | master |
| Root directory | / |
| Build command | Kosong |
| Deploy command | npx wrangler deploy |
| Preview builds | Nonaktif |
| Production URL | https://clickdone.clickdone-in.workers.dev |

Saat deploy, perintah build di wrangler.jsonc menjalankan node build.mjs sebelum Wrangler memvalidasi dan mengunggah aset dari dist. Biarkan Build command di dashboard kosong agar build dijalankan sekali. Setelah push, periksa build dan deployment pada Worker existing, lalu buka beranda dan harga.html untuk verifikasi.
