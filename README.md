# 🍽️ KateringKita — Backend REST API

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-22.x%20|%2024.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.2-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL / TiDB](https://img.shields.io/badge/TiDB%20Cloud-MySQL%208-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
[![ci](https://github.com/stanlevv/kateringkita-backend/actions/workflows/ci.yml/badge.svg)](https://github.com/stanlevv/kateringkita-backend/actions/workflows/ci.yml)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**RESTful API tangguh dan berkinerja tinggi untuk KateringKita — platform marketplace katering kampus terpercaya.**

[Live Production API](https://ketring-45f82aef1ca0.herokuapp.com/api/v1/health) • [Dashboard Frontend](https://github.com/stanlevv/kateringkita-frontend) • [Dokumentasi API](#-koleksi-endpoint-api-v1)

</div>

---

## 📖 Gambaran Umum

**KateringKita Backend** melayani ekosistem lengkap marketplace katering dalam satu arsitektur terpadu:

1. **Web Dashboard Merchant & Admin** ([kateringkita-frontend](https://github.com/stanlevv/kateringkita-frontend)) — manajemen katalog, kuota atomik, pemrosesan pesanan real-time, verifikasi toko, dan laporan penjualan.
2. **Aplikasi Mobile Pembeli** — pemesanan instan mahasiswa, penahanan porsi otomatis 5 menit, pelacakan pesanan, dan integrasi WhatsApp.
3. **Internal Background Cron / Worker** — pembatalan otomatis pesanan kedaluwarsa (_holding expired_) dan pelepasan porsi tertahan secara aman dan konsisten.

| Lingkungan              | Alamat / Endpoint                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| **Production API Base** | `https://ketring-45f82aef1ca0.herokuapp.com/api/v1`                                               |
| **Health Check**        | `https://ketring-45f82aef1ca0.herokuapp.com/api/v1/health` → `{"data":{"status":"ok","db":"ok"}}` |
| **Merchant Dashboard**  | `https://ketringkita.edufin.app`                                                                  |

---

## 🚀 Status Implementasi Fitur

| Fitur                                                                                                                                                                                     | Status   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Fondasi: konfigurasi, migrasi, format galat, CORS                                                                                                                                         | Selesai  |
| Daftar, masuk, keluar, sesi (JWT + daftar sesi di DB)                                                                                                                                     | Selesai  |
| Profil pengguna, ganti kata sandi, foto profil                                                                                                                                            | Selesai  |
| Toko: profil, buka/tutup, jam operasional, titik ambil, templat WhatsApp                                                                                                                  | Selesai  |
| Menu dan kuota porsi harian                                                                                                                                                               | Selesai  |
| Katalog publik dan favorit                                                                                                                                                                | Selesai  |
| Checkout dengan penahanan porsi 5 menit                                                                                                                                                   | Selesai  |
| Proses pesanan oleh penjual dan pembeli                                                                                                                                                   | Selesai  |
| Kedaluwarsa otomatis pesanan tertahan + notifikasi                                                                                                                                        | Selesai  |
| Admin: verifikasi penjual, data master, promo platform, log                                                                                                                               | Selesai  |
| Laporan penjualan (ringkasan, per jam, transaksi)                                                                                                                                         | Selesai  |
| Pembayaran Virtual Account Midtrans (QRIS toko manual kemudian dihapus)                                                                                                                   | Selesai  |
| Lupa sandi lewat OTP email                                                                                                                                                                | Selesai  |
| Promo toko + kode promo di checkout                                                                                                                                                       | Selesai  |
| Ulasan pembeli dan rating menu/toko                                                                                                                                                       | Selesai  |
| Pesan lagi                                                                                                                                                                                | Selesai  |
| Asisten AI toko (Gemini)                                                                                                                                                                  | Selesai  |
| Moderasi admin: ulasan, menu (suspend toko dari menu verifikasi penjual)                                                                                                                  | Selesai  |
| Rekap keuangan admin                                                                                                                                                                      | Selesai  |
| Pesan dari meja: QR per meja, menu tanpa login, bayar online (Midtrans Snap)                                                                                                              | Selesai  |
| AI gateway: penyedia AI gratis (Gemini, Groq, OpenRouter, NVIDIA NIM) dikelola admin, fallback otomatis                                                                                   | Selesai  |
| Log server: error 5xx & request lambat (> 2 dtk) tercatat, dashboard admin, simpan 30 hari                                                                                                | Selesai  |
| Rekomendasi AI pembeli (RAG dari menu & stok terkini, divalidasi ulang backend, cadangan tanpa AI)                                                                                        | Selesai  |
| Pemakaian AI: token, panggilan, gagal, latensi per penyedia/fitur/hari (simpan 90 hari)                                                                                                   | Selesai  |
| Rubrik AI: Prompt Role + Constraint + Output Schema, keluaran JSON divalidasi zod dan disimpan (`ai_results`), verifikasi manual admin, filter prompt injection, anonimisasi data pribadi | Selesai  |
| Semua non-tunai lewat Midtrans (VA + bayar online Snap untuk pre-order), rekening & pencairan dana toko, daftar refund admin                                                              | Selesai  |
| Broadcast pengumuman, notifikasi promo, kontak CS                                                                                                                                         | Selesai  |
| Tiket bantuan (CS) dua arah pembeli ↔ tim admin, notifikasi balasan                                                                                                                       | Selesai  |
| Chat pesanan pembeli ↔ penjual (teks dan foto, buka saat pesanan diterima sampai selesai), laporan chat ke admin                                                                          | Selesai  |
| Voucher: klaim voucher, Voucher Saya, voucher tersembunyi, maksimal satu voucher toko + satu voucher platform per pesanan                                                                 | Selesai  |
| Banner beranda (diajukan penjual, disetujui admin) dan pop-up promo aplikasi mobile yang diatur admin                                                                                     | Selesai  |
| Perbaikan hasil audit keamanan November 2026 (lihat bagian Keamanan di bawah)                                                                                                             | Sebagian |

Uji otomatis dijalankan terhadap database MySQL lokal (`npm test`).

---

## 🛠️ Arsitektur & Tumpukan Teknologi

```mermaid
flowchart LR
  subgraph Klien
    MB["Aplikasi pembeli<br/>Flutter (Android + web)"]
    WB["Dashboard penjual & admin<br/>Next.js 16 · Vercel"]
    MJ["Pesan dari meja<br/>PWA /meja (QR)"]
  end
  subgraph Heroku
    API["REST API /api/v1<br/>Express 5 · TypeScript"]
    JOB["Job kedaluwarsa<br/>(di proses yang sama)"]
  end
  DB[("TiDB Cloud<br/>MySQL 8")]
  R2[("Cloudflare R2<br/>foto")]
  MT["Midtrans<br/>VA · Snap · QRIS"]
  AI["AI gateway<br/>Gemini · Groq · OpenRouter · NIM"]
  EM["SMTP<br/>OTP email"]

  MB -- "Bearer JWT" --> API
  WB -- "server-side, cookie httpOnly" --> API
  MJ -- "token tamu" --> API
  API --> DB
  JOB --> DB
  API -- "presigned URL" --> R2
  MB -. "unggah/unduh foto" .-> R2
  WB -. "unggah/unduh foto" .-> R2
  API -- "charge + Get Status" --> MT
  MT -- "notifikasi bertanda tangan" --> API
  API -- "prompt aman + skema JSON" --> AI
  API --> EM
```

Semua aturan bisnis ada di backend: aplikasi pembeli dan dashboard tidak pernah menyentuh database, Midtrans, atau penyedia AI secara langsung.

- **Bahasa & Runtime:** TypeScript 5.8 & Node.js ≥ 22.12 (Production di Heroku dengan Node 24).
- **Web Framework:** Express 5.2.
- **Basis Data:** MySQL lewat driver `mysql2/promise` dengan pooling tangguh, diuji pada **TiDB Cloud** (MySQL 8 compatible, SSL aktif).
- **Validasi Data:** Zod 4 (_runtime schema validation_).
- **Keamanan:** JWT (`jsonwebtoken`), hash kata sandi `bcryptjs`, in-memory rate limiting, CORS terisolasi.
- **Penyimpanan Media:** Integrasi Cloudflare R2 dengan URL bertanda tangan (AWS Signature V4, zero external heavy SDK).
- **Pengujian:** Vitest 5 + Supertest dengan pengujian end-to-end terintegrasi database nyata.
- **Kueri SQL:** Murni SQL terparameterisasi (`?`) tanpa ORM overhead demi performa maksimal dan kendali transaksi penuh.

---

## 📁 Struktur Direktori

```text
src/
├── server.ts          Membuka port lalu menyalakan job kedaluwarsa
├── app.ts             Express, CORS, urutan pemasangan router, penanganan galat
├── config/            env.ts (validasi .env dengan zod), db.ts (pool mysql2 + SSL TiDB)
├── routes/            <fitur>.ts: path, middleware, dan handler per route
├── handlers/          <fitur>.handler.ts: baca request, panggil service, kirim respons
├── services/          <fitur>[-bagian].service.ts: aturan bisnis dan kueri SQL
├── dto/               <fitur>[-bagian].dto.ts: skema zod untuk body/query dan tipe inputnya
├── middleware/        auth.ts (sesi & peran), admin-access.ts (tingkat admin), maintenance.ts (mode pemeliharaan), rate-limiter.ts, validate.ts, error-handler.ts, request-logger.ts
├── utils/             errors.ts (AppError), r2.ts (URL Cloudflare R2), mail.ts (SMTP), midtrans.ts, crypto.ts (enkripsi key AI), safe-prompt.ts (filter injeksi & anonimisasi)
└── scripts/           migrate.ts, seed-demo.ts, create-admin.ts, sql.ts (dijalankan lewat npm run)
database/
└── migrations/        001_init.sql … 017_foto_toko_menu.sql (berurutan, satu kali jalan per database)
test/                  Uji integrasi per fitur (satu DB uji, berjalan berurutan)
```

Alur satu request: `routes/` → `handlers/` → `services/` → database. Nama fitur yang dipakai antara lain `auth`, `admin`, `merchant`, `catalog`, `order`, `table`, `notification`, `ticket`, `meta`, dan `upload`. Fitur yang logikanya besar dipecah per bagian, misalnya `order-status.service.ts` untuk mesin status pesanan dan `merchant-menu.service.ts` untuk menu toko.

---

## 🧭 Cara Membaca Kode Ini

Setiap request melewati lapisan yang sama, dari atas ke bawah:

1. **`src/routes/`** menentukan path, middleware yang dipasang (login, peran, validasi), dan handler yang dipanggil.
2. **`src/handlers/`** membaca request (body, parameter, header), memanggil service, lalu mengirim respons JSON.
3. **`src/services/`** berisi aturan bisnis dan hampir semua kueri SQL. Pengecualiannya cek sesi login (`src/middleware/auth.ts`), health check (`src/handlers/health.handler.ts`), dan skrip di `src/scripts/` (migrasi, seed, buat admin).
4. **Database** (MySQL/TiDB) diakses lewat pool di `src/config/db.ts`.

Contoh menelusuri checkout `POST /orders`:

- `src/routes/order.ts`: `order.post("/orders", ...customerOnly, createOrderHandler)`; `customerOnly` memastikan yang memanggil sudah login sebagai pembeli.
- `src/handlers/order.handler.ts`: `createOrderHandler` memeriksa body dengan `orderSchema` (`src/dto/order.dto.ts`) dan header `Idempotency-Key`, lalu memanggil `createOrder`.
- `src/services/order.service.ts`: `createOrder` menghitung harga di server, menahan porsi, dan menyimpan pesanan dalam satu transaksi database.

Aturan nama, aturan keterangan (komentar), dan glosarium Indonesia → Inggris ada di [`CONTRIBUTING.md`](CONTRIBUTING.md). Sebelum mengirim perubahan, jalankan `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm test` (urutan yang sama dengan CI).

---

## ⚡ Aturan Bisnis & Mekanisme Kunci

- **Kuota porsi harian.** Setiap menu punya `daily_quota`. Penghitung `sold_today` dan `held_today` direset otomatis saat tanggal WIB berganti, saat menu pertama kali dibaca hari itu.
- **Penahanan 5 menit.** Checkout langsung mengunci porsi (`held_today`). Penjual punya waktu menurut `hold_minutes` toko (bawaan 5 menit) untuk mengonfirmasi. Dua checkout bersamaan untuk sisa 1 porsi hanya menghasilkan satu pesanan.
- **Status pesanan:** `holding → confirmed → cooking → ready → completed`, dengan cabang `cancelled` dan `expired`. Transisi yang tidak sah dijawab `409`. Setiap perubahan dicatat di `order_status_logs`.
- **Kedaluwarsa otomatis.** Job di dalam proses server memeriksa pesanan `holding` yang lewat batas waktu. Pesanan itu menjadi `expired`, porsinya kembali, dan pembeli mendapat notifikasi.
- **Harga dan kode pesanan dihitung server.** Nilai total dari aplikasi diabaikan. Kode pesanan berbentuk `KK-YYYYMMDD-XXXX`.
- **HPP tidak pernah keluar ke publik.** Katalog pembeli memakai pemetaan sendiri tanpa `hpp`.
- **Toko harus diverifikasi admin** sebelum tampil di katalog dan bisa menerima pesanan.
- **Idempotensi checkout.** Header `Idempotency-Key` yang sama menghasilkan pesanan yang sama, bukan pesanan ganda.
- **Metode bayar.** Checkout `payment_method`: `cod` (tunai, penjual menekan Konfirmasi), `va`, atau `online`. QRIS statis toko dengan verifikasi manual penjual sudah dihapus; `qris` hanya ada di data lama dan ditolak `400` di checkout. Kontrak mobile: [`docs/pembayaran.md`](docs/pembayaran.md).
- **Virtual Account Midtrans.** Checkout `payment_method: "va"`, lalu pembeli memilih bank (BCA, BNI, BRI) lewat `POST /orders/:code/va`; masa berlaku VA tidak melewati batas tahan pesanan. Notifikasi dari Midtrans dicek signature SHA512-nya, lalu statusnya dipastikan ulang lewat Get Status Midtrans (signature tidak mencakup `transaction_status`); `settlement` menandai lunas dan mengonfirmasi pesanan otomatis. Pembayaran yang sudah di-refund tidak bisa kembali lunas. Tanpa `MIDTRANS_SERVER_KEY`, checkout VA/online ditolak `409`.
- **Bayar online pre-order.** Checkout `payment_method: "online"`, lalu `POST /orders/:code/online` membuat halaman Snap (QRIS, GoPay, ShopeePay, VA) dan mengembalikan `payment.payment_url`. Idempoten; halaman bayar tutup sebelum batas tahan. Penjual tidak bisa mengonfirmasi pesanan VA/online yang belum lunas (`409`).
- **Pencairan dana.** Uang VA/online masuk akun Midtrans platform. Bagian toko per pesanan selesai = `subtotal` − diskon promo toko; biaya layanan, promo platform, dan biaya Midtrans milik/ditanggung platform. Tunai tidak ikut. Penjual mengisi rekening (`PUT /merchant/payout-account`, wajib kata sandi). Admin super melihat saldo per toko (`GET /admin/payouts/balances`, berisi `as_of` dan `platform_discount`, yaitu total voucher platform di pesanan saldo itu, untuk diperiksa sebelum transfer), mentransfer lewat bank, lalu mencatat (`POST /admin/payouts` dengan `amount` dan `until` = `as_of`). Saldo yang berubah atau catatan ganda ditolak `409`; pesanan yang tercatat diberi `payout_id`.
- **Pengembalian dana.** Pembayaran Midtrans yang lunas pada pesanan `cancelled`/`expired` (ditolak, dibatalkan, atau lunas setelah batas waktu) tetap lunas dan muncul di `GET /admin/refunds`. Admin mengembalikan dana di luar aplikasi lalu menandai `POST /admin/refunds/:code` dengan nomor referensi; status menjadi `refunded`.
- **Pesan dari meja.** Penjual menyalakan `dine_in_enabled` dan membuat meja; tiap meja punya token QR (`/meja/<token>` di web). Tamu memesan tanpa akun: pesanan tanpa `customer_id` dan titik temu, menyimpan `table_id` dan hash token tamu, maksimal 5 pesanan menunggu per meja. Bayar lewat halaman Snap (QRIS, e-wallet, VA); notifikasi `settlement` mengonfirmasi pesanan otomatis. Menu pre-order tidak dijual di meja.
- **Keamanan & jejak AI (rubrik UAS).** Sebelum teks pengguna masuk prompt: pola prompt injection (mis. "abaikan instruksi", "ignore previous instructions", tag `<system>`, berpura-pura jadi bagian `DATA_TOKO:`/`KANDIDAT:`) ditolak `400` dengan `fields.question`, lalu email, nomor HP, NIK, dan nama yang diketahui (penjual, pelanggan tokonya, pembeli sendiri) diganti `[email]`/`[nomor]`/`[nik]`/`[nama]` (`src/utils/safe-prompt.ts`). Prompt asisten toko dan rekomendasi memuat Role, Constraint, dan Output Schema JSON; jawaban AI divalidasi zod (asisten: `{jawaban, poin[], asumsi}`; rekomendasi: id kandidat + qty dijepit ulang). Keluaran yang lolos disimpan di `ai_results` (masukan tersamarkan + output JSON, status `menunggu`) dan diverifikasi manual admin di web (setujui / tolak dengan alasan, diaudit `ai_result.verify`). Jawaban non-JSON → `502`, tidak disimpan; cadangan tanpa AI tidak disimpan.
- **AI gateway.** Semua fitur AI lewat satu pintu (`ai.ask`). Admin mengatur penyedia di `/admin/ai-providers`: jenis penyedia dari daftar tetap (alamat API dikunci di kode), model, prioritas, aktif. API key disimpan terenkripsi AES-256-GCM (kunci turunan `JWT_SECRET`) dan hanya `key_hint` (4 karakter terakhir) yang keluar. Penyedia dicoba urut prioritas; 429 (pakai Retry-After), key ditolak, error, atau timeout → penyedia diistirahatkan lalu yang berikutnya dicoba. `GEMINI_API_KEY` env = cadangan terakhir.
- **Promo.** Promo platform berlaku di semua toko, promo toko hanya di tokonya. Diperiksa: aktif, periode, kuota (diklaim atomik), minimal belanja, batas per pembeli. Kuota kembali saat pesanan batal atau kedaluwarsa.
- **Ulasan.** Satu ulasan per menu per pesanan selesai. Rating menu dan toko dihitung ulang setiap ulasan masuk atau dimoderasi.
- **Moderasi.** Ulasan yang disembunyikan admin tidak tampil dan tidak dihitung. Menu yang diturunkan admin nonaktif dan tidak bisa diaktifkan penjual sampai dipulihkan.
- **Lupa sandi.** OTP 6 digit lewat email, berlaku 10 menit, maksimal 5 percobaan, sekali pakai. Jawaban permintaan kode selalu sama agar keberadaan email tidak bocor.
- **Tiket bantuan (CS).** Pembeli membuat tiket (kategori, judul, pesan, pesanan opsional miliknya) berkode `TK-YYYYMMDD-XXXX`; maksimal 3 tiket belum ditutup dan 10 tiket baru per jam. Status `open` (menunggu admin) → `answered` (admin membalas) → `closed`; balasan pembeli mengembalikan ke `open`. Semua tingkat admin boleh membaca, membalas, dan menutup; balasan dan penutupan admin dicatat di audit dan dikirim sebagai notifikasi `info` berisi `data.ticket_code`. Pembeli melihat balasan atas nama "Tim KateringKita". Urusan pesanan tetap langsung ke penjual lewat WhatsApp.

---

## 🛡️ Keamanan

Pada November 2026 tim mengaudit kode sendiri dengan [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill). Setiap perbaikan diawali tes yang membuktikan celahnya (gagal di kode lama), lalu kode diperbaiki sampai tes itu lolos.

| Perbaikan        | Isi                                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Webhook Midtrans | Status, nominal, dan `transaction_id` diambil dari Get Status Midtrans, bukan dari body notifikasi; pembayaran `refunded` tidak bisa kembali lunas dan tidak masuk antrian refund lagi |
| Data rekening    | Detail penjual untuk admin ops/support tidak membawa rekening pencairan (hanya admin super lewat `/admin/payouts`)                                                                     |
| Notifikasi promo | Voucher tersembunyi dan promo dari toko yang tidak tampil (mis. di-suspend) tidak disiarkan                                                                                            |
| Limiter OTP      | Batas per email memakai pola rute, sehingga variasi huruf besar-kecil atau garis miring akhir pada path tidak membuat jatah baru                                                       |
| Sesi             | Login yang berpacu dengan ganti/reset sandi tidak mendapat sesi                                                                                                                        |
| Voucher platform | Saldo pencairan per toko menampilkan porsi voucher platform agar admin bisa memeriksa sebelum mentransfer                                                                              |
| Pencairan dana   | Pencatatan pencairan terikat ke versi rekening yang dilihat admin saat mentransfer; rekening yang diganti sesudahnya ditolak `409`                                                     |
| Batas porsi      | Maksimal 20 porsi menunggu per pembeli dan 30 per meja QR, agar satu akun atau satu meja tidak memborong sisa stok toko                                                                |
| Banner           | Pengajuan banner penjual baru bisa disetujui setelah URL unggah gambarnya kedaluwarsa, sehingga gambar tidak bisa ditukar setelah ditinjau                                             |
| Pendaftaran      | Maksimal 60 pendaftaran berhasil per sumber per jam; nomor atau email yang sudah terdaftar ditolak sebelum hash kata sandi dihitung                                                    |
| Notifikasi promo | Satu notifikasi per promo per penerima per 24 jam, walau promo dimatikan-dinyalakan berulang                                                                                           |
| Log server       | URL rusak dijawab 400 tanpa dicatat sebagai galat server; pembersihan log lama diulang sampai habis                                                                                    |
| Limiter          | Token meja dicek formatnya sebelum masuk limiter, dan isi tiap limiter dibatasi agar memori tidak tumbuh tanpa batas                                                                   |

Temuan yang belum diperbaiki dicatat dan dilacak di luar repo publik ini.

---

## 📡 Koleksi Endpoint API (v1)

Semua rute ada di bawah `/api/v1`. Respons sukses `{ "data": ... }` (daftar ditambah `meta: { page, limit, total }`); respons galat `{ "error": { "code", "message", "fields"? } }` dengan pesan berbahasa Indonesia.

| Kelompok              | Rute                                                                                                                                                                                                                                                                                                                                                                                                                                               | Akses                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Kesehatan             | `GET /health`                                                                                                                                                                                                                                                                                                                                                                                                                                      | publik                                                   |
| Data referensi        | `GET /meta/merchant-types`, `/meta/categories`, `/meta/pickup-points`, `/meta/settings`                                                                                                                                                                                                                                                                                                                                                            | publik                                                   |
| Akun                  | `POST /auth/customer/register`, `/auth/merchant/register`, `/auth/login`, `/auth/logout`                                                                                                                                                                                                                                                                                                                                                           | publik / masuk                                           |
| Lupa sandi            | `POST /auth/password/forgot`, `/auth/password/verify`, `/auth/password/reset`                                                                                                                                                                                                                                                                                                                                                                      | publik                                                   |
| Profil                | `GET /me`, `PATCH /me`, `PUT /me/password`, `POST /me/avatar`, `POST /me/email/otp`, `POST /me/email/verify`                                                                                                                                                                                                                                                                                                                                       | masuk                                                    |
| Katalog               | `GET /menus`, `/menus/:id`, `/menus/:id/reviews`, `/merchants/:slug`                                                                                                                                                                                                                                                                                                                                                                               | publik                                                   |
| Favorit               | `GET /me/favorites`, `PUT` dan `DELETE /me/favorites/:menuId`                                                                                                                                                                                                                                                                                                                                                                                      | pembeli                                                  |
| Toko favorit          | `GET /me/favorite-merchants`, `PUT` dan `DELETE /me/favorite-merchants/:merchantId` (kartu = profil `GET /merchants/:slug`)                                                                                                                                                                                                                                                                                                                        | pembeli                                                  |
| Pesanan pembeli       | `POST /orders/quote`, `POST /orders`, `GET /me/orders`, `GET /orders/:code`, `GET /orders/:code/whatsapp`, `POST /orders/:code/cancel`, `/complete`, `/reviews`, `/reorder`                                                                                                                                                                                                                                                                        | pembeli                                                  |
| Pembayaran Midtrans   | `POST /orders/:code/va`, `POST /orders/:code/online`, `POST /orders/:code/qris` (kontrak: [`docs/pembayaran.md`](docs/pembayaran.md))                                                                                                                                                                                                                                                                                                              | pembeli                                                  |
| Meja (penjual)        | `GET` dan `POST /merchant/tables`, `PATCH /merchant/tables/:id`                                                                                                                                                                                                                                                                                                                                                                                    | penjual                                                  |
| Pesan dari meja       | `GET /tables/:token`, `POST /tables/:token/orders`, `GET /guest/orders/:code`, `POST /guest/orders/:code/pay` (header `X-Guest-Token`)                                                                                                                                                                                                                                                                                                             | publik                                                   |
| Notifikasi Midtrans   | `POST /payments/midtrans` (diverifikasi signature)                                                                                                                                                                                                                                                                                                                                                                                                 | publik                                                   |
| Notifikasi            | `GET /me/notifications?unread=true&type=order_status\|promo\|info&page=&limit=`, `POST /me/notifications/read`                                                                                                                                                                                                                                                                                                                                     | masuk                                                    |
| Tiket bantuan         | `GET` dan `POST /me/tickets`, `GET /me/tickets/:code` (sekaligus tandai dibaca), `POST /me/tickets/:code/messages`, `/close`                                                                                                                                                                                                                                                                                                                       | pembeli                                                  |
| Toko                  | `GET` dan `PATCH /merchant/profile`, `PATCH /merchant/status`                                                                                                                                                                                                                                                                                                                                                                                      | penjual                                                  |
| Menu                  | `GET` dan `POST /merchant/menus`, `GET`, `PATCH`, dan `DELETE /merchant/menus/:id`, `PATCH /merchant/menus/:id/quota`                                                                                                                                                                                                                                                                                                                              | penjual                                                  |
| Pesanan toko          | `GET /merchant/orders`, `/merchant/orders/:code`, `/merchant/orders/:code/whatsapp`, `POST /merchant/orders/:code/{confirm,cook,ready,complete,reject}`                                                                                                                                                                                                                                                                                            | penjual                                                  |
| Laporan toko          | `GET /merchant/reports/summary`, `/hourly`, `/transactions`                                                                                                                                                                                                                                                                                                                                                                                        | penjual                                                  |
| Promo & ulasan toko   | `GET` dan `POST /merchant/promos`, `PATCH` dan `DELETE /merchant/promos/:id`, `GET /merchant/reviews`                                                                                                                                                                                                                                                                                                                                              | penjual                                                  |
| Rekening & pencairan  | `GET /merchant/payouts`, `PUT /merchant/payout-account`                                                                                                                                                                                                                                                                                                                                                                                            | penjual                                                  |
| Asisten AI            | `POST /merchant/assistant`                                                                                                                                                                                                                                                                                                                                                                                                                         | penjual                                                  |
| Rekomendasi AI        | `POST /assistant/recommendations` (kontrak: [`docs/rekomendasi-ai.md`](docs/rekomendasi-ai.md))                                                                                                                                                                                                                                                                                                                                                    | pembeli                                                  |
| Unggah foto           | `POST /merchant/uploads`                                                                                                                                                                                                                                                                                                                                                                                                                           | penjual                                                  |
| Admin                 | `GET /admin/summary`, `/admin/verification-queue`, `/admin/merchants`, `/admin/merchants/:id`, `/admin/master/:kind` (+ `POST`, `PATCH`), `/admin/promos` (+ `POST`, `PATCH`), `/admin/settings`, `PUT /admin/settings/service-fee`, `GET /admin/audit-logs`; kelola penjual (`POST /admin/merchants`, `PATCH /admin/merchants/:id`, `/owner`, `/account/(de)activate`, `/menus`), pembeli (`/admin/customers` + `POST`, `PATCH`, `/(de)activate`) | admin                                                    |
| Voucher               | `GET /vouchers/platform`, `POST /me/vouchers/:id/claim`, `GET /me/vouchers`, voucher toko di `GET /merchants/:slug`; checkout `promo_codes[]` (kontrak: [`docs/voucher.md`](docs/voucher.md))                                                                                                                                                                                                                                                      | publik / pembeli                                         |
| Banner beranda        | `GET /banners`, `/merchant/banners` (ajukan), `/admin/banners` (tinjau & banner platform), `POST /admin/uploads` (kontrak: [`docs/voucher.md`](docs/voucher.md))                                                                                                                                                                                                                                                                                   | publik / penjual / admin                                 |
| Pop-up promo          | `GET /popup`, `/admin/popups` (kontrak: [`docs/voucher.md`](docs/voucher.md))                                                                                                                                                                                                                                                                                                                                                                      | publik / admin                                           |
| Verifikasi hasil AI   | `GET /admin/hasil-ai?status=&fitur=&page=&limit=`, `PATCH /admin/hasil-ai/:id` `{ status: disetujui                                                                                                                                                                                                                                                                                                                                                | ditolak, catatan }` (super & ops; support hanya melihat) | admin |
| AI gateway            | `GET` dan `POST /admin/ai-providers`, `PATCH` dan `DELETE /admin/ai-providers/:id`, `POST /admin/ai-providers/:id/test`, `GET /admin/ai-usage?days=1..90`                                                                                                                                                                                                                                                                                          | admin                                                    |
| Server                | `GET /admin/server-status`, `GET /admin/server-logs?level=&q=&page=&limit=`                                                                                                                                                                                                                                                                                                                                                                        | admin                                                    |
| Pencairan & refund    | `GET /admin/payouts/balances`, `GET` dan `POST /admin/payouts`, `GET /admin/refunds`, `POST /admin/refunds/:code`                                                                                                                                                                                                                                                                                                                                  | admin super                                              |
| Admin (lanjutan)      | `GET /admin/reviews`, `POST /admin/reviews/:id/{hide,unhide}`, `GET /admin/menus`, `POST /admin/menus/:id/{takedown,restore}`, `GET /admin/finance`, `POST /admin/broadcasts`, `PUT /admin/settings/cs-contact`                                                                                                                                                                                                                                    | admin                                                    |
| Tiket bantuan (admin) | `GET /admin/tickets?status=open\|answered\|closed&q=&page=&limit=`, `GET /admin/tickets/:code`, `POST /admin/tickets/:code/{messages,close}`                                                                                                                                                                                                                                                                                                       | admin (semua tingkat)                                    |

Kontrak lengkap (bentuk setiap respons, pesan galat, batasan) ada di dokumen `docs/API.md` pada monorepo tim.

**Polling.** `GET /merchant/orders?updated_since=<ISO>` hanya mengembalikan pesanan yang berubah sejak waktu itu, dipakai dashboard web setiap 5 detik.

---

## 🔐 Variabel Lingkungan

Salin `.env.example` menjadi `.env`. Server menolak menyala bila nilai wajib kosong atau salah format.

| Variabel                                                                                  | Wajib            | Keterangan                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DATABASE_URL`                                                                            | ya               | `mysql://user:sandi@host:port/nama_db`. Untuk TiDB Cloud, SSL aktif otomatis                                                                                                                                                                                                                                                               |
| `JWT_SECRET`                                                                              | ya               | Minimal 32 karakter acak                                                                                                                                                                                                                                                                                                                   |
| `CORS_ORIGIN`                                                                             | ya di production | Daftar origin web, dipisah koma                                                                                                                                                                                                                                                                                                            |
| `PORT`                                                                                    | tidak            | Bawaan 5000 (Heroku mengisinya sendiri)                                                                                                                                                                                                                                                                                                    |
| `NODE_ENV`                                                                                | tidak            | `development`, `test`, atau `production`                                                                                                                                                                                                                                                                                                   |
| `TZ`                                                                                      | disarankan       | `Asia/Jakarta`                                                                                                                                                                                                                                                                                                                             |
| `JWT_TTL_WEB`, `JWT_TTL_MOBILE`                                                           | tidak            | Masa berlaku token, bawaan `1d` dan `30d`                                                                                                                                                                                                                                                                                                  |
| `INTERNAL_API_SECRET`                                                                     | tidak            | Rahasia bersama dengan server web agar pembatas laju menghitung per alamat pengunjung                                                                                                                                                                                                                                                      |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_URL` | tidak            | Isi kelimanya untuk mengaktifkan unggah foto (cara mengisi: bagian Deploy). Bila ada yang kosong, endpoint unggah menjawab `503`                                                                                                                                                                                                           |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`                           | tidak            | Isi kelimanya untuk mengirim OTP lupa sandi lewat email. Kosong: kode ditulis ke log (development), `503` di production                                                                                                                                                                                                                    |
| `GEMINI_API_KEY`, `GEMINI_MODEL`                                                          | tidak            | Cadangan terakhir AI gateway (penyedia utama diatur admin di dashboard); model bawaan `gemini-2.5-flash`. Tanpa penyedia sama sekali: asisten menjawab `503`. Mengganti `JWT_SECRET` membuat API key AI tersimpan harus diisi ulang                                                                                                        |
| `MIDTRANS_SERVER_KEY`                                                                     | tidak            | Server key Midtrans untuk VA dan bayar online Snap (Settings → Access Keys → Server Key, bukan Client Key). Kosong: checkout VA/online menjawab `409`, hanya tunai yang jalan                                                                                                                                                              |
| `MIDTRANS_SIGNATURE_KEY`                                                                  | tidak            | Signature Secret Key Midtrans (Settings → Access Keys → General Credentials) untuk memverifikasi notifikasi pembayaran. Sejak 28 Okt 2026 notifikasi ditandatangani kunci ini, bukan Server Key; tanpa ini notifikasi ditolak `403` dan pesanan tidak pernah lunas bila Server Key sudah dibuat ulang. Kosong: pakai `MIDTRANS_SERVER_KEY` |
| `MIDTRANS_IS_PRODUCTION`                                                                  | tidak            | `true` untuk transaksi sungguhan. Bawaan `false` (sandbox), jadi key production yang salah pasang hanya gagal, tidak menarik uang                                                                                                                                                                                                          |
| `FIREBASE_SERVICE_ACCOUNT`                                                                | tidak            | Kunci service account Firebase (JSON mentah atau JSON yang di-base64) untuk push notifikasi FCM ke pembeli. Kosong: push mati. Kunci rusak: push mati dan peringatan muncul di log                                                                                                                                                         |
| `TEST_DATABASE_URL`                                                                       | untuk uji        | Nama database harus berakhiran `_test`, karena isinya dihapus setiap uji                                                                                                                                                                                                                                                                   |

---

## 💻 Panduan Instalasi Lokal

### Prasyarat

- Node.js ≥ 22.12
- MySQL 8.x (atau TiDB Cloud Serverless)

### Langkah Pemasangan

```bash
# 1. Clone repositori
git clone https://github.com/stanlevv/kateringkita-backend.git
cd kateringkita-backend

# 2. Pasang dependensi
npm install

# 3. Konfigurasi file environment
cp .env.example .env
# Edit file .env: isi DATABASE_URL, TEST_DATABASE_URL, dan JWT_SECRET

# 4. Jalankan migrasi database
npm run migrate

# 5. (Opsional) Jalankan data seeder demo
npm run seed:demo

# 6. Jalankan server mode development
npm run dev
# Server aktif di http://localhost:5000/api/v1/health
```

---

## 🧪 Skrip & Pengujian

| Perintah                         | Fungsi                                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------------------- |
| `npm run dev`                    | Server dengan muat ulang otomatis (`tsx watch`)                                                     |
| `npm run build` lalu `npm start` | Kompilasi ke `dist/` lalu jalankan seperti di production                                            |
| `npm run migrate`                | Menjalankan migrasi yang belum tercatat di tabel `schema_migrations`                                |
| `npm run migrate:prod`           | Sama, dari hasil kompilasi (`dist/`)                                                                |
| `npm run admin:create`           | Membuat akun admin pertama. Sandi diambil dari `ADMIN_INITIAL_PASSWORD`, isi hanya saat menjalankan |
| `npm run seed:demo`              | Mengisi toko dan menu contoh. Hanya untuk database lokal; sandi dari `DEMO_PASSWORD`                |
| `npm test`                       | Seluruh uji (butuh MySQL; memakai `TEST_DATABASE_URL`)                                              |
| `npm run typecheck`              | Pemeriksaan tipe TypeScript                                                                         |

---

## ☁️ Deploy

- **Heroku** (app `ketring`) tersambung ke repo ini. Setiap push ke `main` otomatis di-build (`npm run build`) lalu fase `release` di `Procfile` menjalankan `npm run migrate:prod` sebelum `web: node dist/server.js` dinyalakan.
- **TiDB Cloud** (cluster `pbl-ketring`, database `kateringkita`) menyimpan data production. Migrasi 001–004 sudah diterapkan. TiDB tidak mendukung `FOR SHARE`, trigger, dan `ALTER` yang memakai `AFTER` ke kolom baru di pernyataan yang sama; hindari di kode dan migrasi.
- **Migrasi berjalan otomatis saat deploy** lewat fase `release`. Bila migrasi gagal, Heroku membatalkan rilis dan versi lama tetap jalan; periksa dengan `heroku releases` dan `heroku logs --ps release`.
- **Unggah foto (Cloudflare R2):** backend hanya membuat URL PUT bertanda tangan (`POST /merchant/uploads`, berlaku 300 detik);
  browser mengunggah berkas langsung ke bucket. Siapkan bucket sekali:
  1. **Kunci S3:** R2 → Manage API tokens → Create API token, izin _Object Read & Write_ untuk bucket ini. Salin **Access Key ID**
     (32 karakter) ke `R2_ACCESS_KEY_ID` dan **Secret Access Key** (64 karakter heks) ke `R2_SECRET_ACCESS_KEY`.
     Nilai token `cfat_…` bukan kunci S3. `R2_ACCOUNT_ID` = ID akun Cloudflare pemilik bucket, `R2_BUCKET` = nama bucket.
  2. **Akses publik:** bucket → Settings → aktifkan Public Development URL (`https://pub-….r2.dev`) atau sambungkan domain sendiri
     (disarankan untuk production; r2.dev dibatasi lajunya). Alamat itu diisi ke `R2_PUBLIC_URL`.
  3. **CORS bucket:** bucket → Settings → CORS policy. Tanpa ini browser menolak PUT dan web menampilkan "Foto gagal diunggah".
     ```json
     [
       {
         "AllowedOrigins": ["https://ketringkita.edufin.app", "https://ketringkita-frontend.vercel.app"],
         "AllowedMethods": ["PUT"],
         "AllowedHeaders": ["content-type"],
         "MaxAgeSeconds": 3600
       }
     ]
     ```
     Tambahkan `http://localhost:3000` bila menguji dari lokal.

  Bila sebagian `R2_*` kosong, log release menulis `R2 terisi sebagian (...)` dan unggah menjawab `503`. Mengubah Config Vars
  me-restart app, tidak perlu push.

- **Midtrans:** isi `MIDTRANS_SERVER_KEY` dan `MIDTRANS_SIGNATURE_KEY` di Heroku, lalu di dashboard Midtrans (Settings → Payment → Notification URL) isi `https://ketring-45f82aef1ca0.herokuapp.com/api/v1/payments/midtrans`.

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah lisensi [MIT](LICENSE).

## Panduan Tim

Baca sampai habis sebelum mulai coding. Banyak masalah "di laptop A jalan, di laptop B tidak" sudah dijelaskan penyebabnya di bagian 6.

### 1. Gambaran proyek

| Bagian                                    | Repo                              | Teknologi                                     | Jalan di |
| ----------------------------------------- | --------------------------------- | --------------------------------------------- | -------- |
| Backend (API)                             | `stanlevv/kateringkita-backend`   | Node.js 22+, Express 5, TypeScript, MySQL     | Heroku   |
| Web (pembeli, panel penjual, panel admin) | `stanlevv/kateringkita-frontend`  | Next.js 16, Tailwind v4, shadcn/ui            | Vercel   |
| Mobile (pembeli)                          | `rohanrifqii/kateringkita-mobile` | Flutter 3.47, Dart 3.13, Java 17              | Android  |
| Database produksi                         |                                   | TiDB (kompatibel MySQL, tapi tidak 100% sama) | Cloud    |

Semua klien (web dan mobile) memanggil API yang sama: `https://<backend>/api/v1`.

**Penting:**

- Merge ke `main` di repo frontend langsung deploy ke Vercel (produksi).
- Deploy backend ke Heroku menjalankan migrasi database produksi secara otomatis (`release: npm run migrate:prod`).

### 2. Yang harus dipasang dulu

| Alat                  | Versi                                                         | Cek dengan          |
| --------------------- | ------------------------------------------------------------- | ------------------- |
| Node.js               | **22.12 atau lebih baru** (backend menolak versi di bawahnya) | `node -v`           |
| npm                   | ikut Node                                                     | `npm -v`            |
| Git                   | terbaru                                                       | `git --version`     |
| MySQL                 | 8.4 (hanya untuk test backend)                                | `mysql --version`   |
| Flutter               | 3.47.x stable (hanya untuk mobile)                            | `flutter --version` |
| Java                  | 17 (bawaan Android Studio)                                    | `java -version`     |
| GitHub CLI (opsional) | terbaru                                                       | `gh --version`      |

### 3. Setup langkah demi langkah

#### 3.1 Sekali saja: atur Git agar akhir baris tidak rusak (Windows)

```bash
git config --global core.autocrlf input
```

Tanpa ini, Git di Windows mengubah akhir baris jadi CRLF, lalu `npm run format:check` gagal di semua file. Kalau sudah terlanjur clone, clone ulang setelah perintah di atas.

#### 3.2 Backend

```bash
git clone https://github.com/stanlevv/kateringkita-backend.git
cd kateringkita-backend
npm ci
cp .env.example .env
```

Isi `.env`. Nilai rahasia **minta langsung ke pemegang akun** (lewat chat pribadi, bukan grup, bukan commit):

| Variabel                                                               | Wajib      | Catatan                                                                       |
| ---------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------- |
| `DATABASE_URL`                                                         | ya         | harus diawali `mysql://`                                                      |
| `JWT_SECRET`                                                           | ya         | minimal 32 karakter                                                           |
| `PORT`                                                                 | tidak      | default 5000                                                                  |
| `CORS_ORIGIN`                                                          | tidak      | isi `http://localhost:3000` agar web lokal bisa memanggil API                 |
| `TEST_DATABASE_URL`                                                    | untuk test | nama database **harus berakhiran `_test`**                                    |
| `INTERNAL_API_SECRET`                                                  | tidak      | harus sama dengan nilai di web                                                |
| `R2_*`, `SMTP_*`, `MIDTRANS_*`, `GEMINI_*`, `FIREBASE_SERVICE_ACCOUNT` | tidak      | kosong = fitur terkait (upload foto, email, pembayaran, AI, push) tidak aktif |

Jalankan:

```bash
npm run dev        # server di http://localhost:5000
```

#### 3.3 Database untuk test backend

Test backend **butuh MySQL lokal** dan mengosongkan isi database setiap kali jalan. Jangan pernah arahkan ke database produksi.

```sql
CREATE DATABASE kateringkita_test;
```

```env
TEST_DATABASE_URL=mysql://root:<sandi>@127.0.0.1:3306/kateringkita_test
```

```bash
npm run migrate
npm test           # lama, bisa lebih dari 1 jam
```

Pengaman bawaan: test menolak jalan bila nama database tidak berakhiran `_test`.

Jangan jalankan dua `npm test` bersamaan pada database test yang sama, karena hasilnya akan saling merusak.

Kalau tidak punya MySQL lokal, cukup push ke branch lalu biarkan CI GitHub yang menjalankan test (CI memakai MySQL 8.4 sendiri).

### 4. Alur kerja harian

1. Selalu `git pull` di `main` sebelum mulai.
2. Buat branch: `feat/...`, `fix/...`, `docs/...`, `chore/...`, `refactor/...`. **Jangan commit langsung ke `main`.**
3. Commit gaya Conventional Commits berbahasa Indonesia, misalnya `fix(pesanan): ...`.
4. Sebelum push, jalankan cek yang sama dengan CI:
   - Backend: `npm run format:check && npm run lint && npm run typecheck && npm run build`
   - Web: `npm run format:check && npm run lint && npx tsc --noEmit && npm test && npm run build`
5. Buat pull request, tunggu CI hijau, minta minimal satu orang review.
6. Merge hanya setelah disetujui. Ingat: merge web = deploy produksi.

### 5. Yang TIDAK boleh dilakukan

- **Jangan commit rahasia**: `.env`, `.env.local`, kunci API, sandi, kredensial database, `google-services.json`. Variabel baru cukup ditambahkan namanya ke `.env.example`.
- **Jangan ubah file migrasi lama** di `database/migrations`. Perubahan skema selalu file migrasi baru dengan nomor berikutnya.
- **Jangan pakai SQL yang hanya ada di MySQL** tanpa cek TiDB (produksi). Di lokal jalan, di produksi bisa gagal.
- **Jangan ganti nama** path API, nama field JSON, kode error (`MAINTENANCE`, `UNAUTHENTICATED`, dll.), nama tabel/kolom, atau nama env var. Mobile dan web bergantung pada nama-nama itu. Lihat `CONTRIBUTING.md` di repo backend.
- **Jangan arahkan test backend ke database produksi.**
- **Jangan force push** ke `main` atau ke branch orang lain.
- **Jangan merge PR sendiri** tanpa review.
- **Jangan jalankan alat scan keamanan** (sqlmap, nuclei, ffuf, dll.) ke server produksi.
- **Jangan pakai tanda pisah panjang** di teks UI, komentar, atau dokumen (gaya tim).

### 6. "Di laptop dia jalan, di laptop aku tidak": penyebab umum

| Gejala                                                   | Penyebab                                                   | Solusi                                                                                                         |
| -------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Backend tidak mau start, error env                       | `.env` kosong atau salah format. `.env` tidak ikut di Git  | Salin `.env.example`, minta nilai rahasia; `DATABASE_URL` diawali `mysql://`, `JWT_SECRET` minimal 32 karakter |
| `npm ci` gagal / error engine                            | Node di bawah 22.12                                        | Pasang Node 22 LTS atau lebih baru                                                                             |
| `format:check` gagal di semua file                       | Akhir baris CRLF (Windows)                                 | Bagian 3.1, lalu clone ulang                                                                                   |
| Test backend: "DB uji tidak bisa dihubungi"              | MySQL lokal tidak menyala atau `TEST_DATABASE_URL` kosong  | Nyalakan MySQL, buat `kateringkita_test`, atau andalkan CI                                                     |
| Test menolak jalan: "nama DB uji harus berakhiran _test" | Pengaman bekerja                                           | Pakai database bernama `..._test`                                                                              |
| Web lokal: login/data gagal, error CORS                  | `CORS_ORIGIN` backend tidak memuat `http://localhost:3000` | Tambahkan di `.env` backend                                                                                    |
| Web lokal tidak menampilkan data                         | `BACKEND_API_URL` kosong atau salah                        | Isi di `.env.local`, restart `npm run dev`                                                                     |
| Mobile tidak bisa konek ke backend lokal                 | Memakai `localhost` di HP/emulator                         | Pakai `10.0.2.2` (emulator) atau IP laptop (HP asli)                                                           |
| Flutter error merah semua                                | Versi Flutter/Java beda                                    | Flutter 3.47.x, Java 17; `flutter clean && flutter pub get`                                                    |
| Upload foto, email, bayar, AI tidak jalan di lokal       | Kunci `R2_*`, `SMTP_*`, `MIDTRANS_*`, `GEMINI_*` kosong    | Normal di lokal; minta kunci sandbox bila perlu menguji                                                        |
| Jam pesanan selisih 7 jam                                | Database disimpan UTC, tampilan WIB                        | Normal; jangan ubah zona waktu koneksi database                                                                |

### 7. Yang perlu diketahui

- **Satu database produksi** dipakai web dan mobile. Data uji di produksi terlihat pengguna asli.
- **Pembayaran** lewat Midtrans (VA BCA/BNI/BRI, QRIS, online). Status lunas hanya dari webhook Midtrans yang sudah diverifikasi; jangan mengubah `payment_status` manual di database.
- **Pesanan** yang tidak dibayar/dikonfirmasi tepat waktu dibatalkan otomatis oleh job di backend.
- **Peran akun:** `customer`, `merchant` (penjual), `admin` (beberapa tingkat). Admin hanya boleh login lewat web.
- **Mode pemeliharaan:** saat aktif, backend membalas `503` dengan kode `MAINTENANCE` untuk semua request.
- **Push notification mobile** belum tersambung (lihat issue mobile #13).

### Untuk tim mobile

Aplikasi mobile ada di repo terpisah (`rohanrifqii/kateringkita-mobile`) dan memanggil API dari repo ini.

```bash
git clone https://github.com/rohanrifqii/kateringkita-mobile.git
cd kateringkita-mobile
flutter pub get
flutter run   # default memakai backend produksi
```

Pakai backend lokal (jalankan `npm run dev` di repo ini dulu):

```bash
# Emulator Android: localhost laptop = 10.0.2.2
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:5000/api/v1
# HP asli (satu WiFi dengan laptop): pakai IP laptop
flutter run --dart-define=API_BASE_URL=http://192.168.x.x:5000/api/v1
```

Aturan untuk tim mobile:

- Versi wajib: Flutter 3.47.x stable, Java 17. Error merah semua biasanya beda versi: `flutter clean && flutter pub get`.
- `localhost` di HP atau emulator bukan laptop kamu.
- Kontrak API (path, nama field JSON snake_case, kode error seperti `MAINTENANCE`, `UNAUTHENTICATED`, `RATE_LIMITED`) adalah sumber kebenaran di repo ini. Kalau butuh field atau endpoint baru, buat issue di repo backend dulu, jangan menebak.
- Galat selalu berbentuk `{ error: { code, message, fields } }`; daftar berbentuk `{ data, meta }`.
- Login dari mobile kirim `client: "mobile"`. Token mobile berlaku 30 hari.
- Jangan commit `google-services.json` atau kunci apa pun.
- Warna dan logo mengikuti web: token di `styles/kk-theme.css` dan `app/icon.svg` di repo frontend.

Issue mobile yang terbuka: #13 push notification (prioritas tinggi), #14 akun penjual bisa login, #15 pesan mode pemeliharaan, #16 logo lama, #17 `GET /meta/settings`, #18 verifikasi email OTP, #19 warna teks, #20 paritas fitur, #21 status refund.

### 8. Issue backend yang terbuka

- #18 pembeli tidak diberi tahu saat refund
- #19 laporan chat tidak bisa diselesaikan admin

### 9. Kalau bingung

1. Baca `README.md` dan `CONTRIBUTING.md` di masing-masing repo.
2. Cek tab Actions di GitHub untuk melihat kenapa CI gagal.
3. Tanya di grup tim, sertakan pesan error lengkap (tanpa sandi atau kunci).
