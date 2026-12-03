# Step-by-Step: Modul 06 — Data Modeling & ACID Transactions (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Memahami relasi dokumen (`orders` mereferensikan `customers` & `products`, sedangkan `items` di-embed di dalam `orders`).
- Menjalankan **Multi-Document ACID Transactions** menggunakan `client.startSession()` dan `session.withTransaction(...)`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — Multi-Document ACID Transactions langsung berjalan tanpa konfigurasi tambahan karena semua cluster Atlas otomatis berupa 3-node Replica Set.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [data-modeling.ts](./data-modeling.ts) lalu jalankan:

```bash
bun run learn:data-modeling
```

Script ini secara atomik mengurangi stok produk `_id: 1` dan memasukkan order baru ke collection `orders` di dalam satu transaksi. Jika salah satu gagal, keduanya otomatis di-rollback.

## Langkah 2: Cek Schema & Data di MongoDB Atlas UI

1. Buka **Browse Collections -> `test.orders`** untuk melihat dokumen transaksi yang baru dibuat.
2. Buka tab **Schema** pada `test.orders` untuk melihat distribusi tipe field secara visual.

## Latihan Mandiri

Tambahkan `throw new Error("Simulasi gagal bayar");` di [data-modeling.ts](./data-modeling.ts) tepat setelah `products.updateOne(...)`, jalankan ulang `bun run learn:data-modeling`, lalu pastikan stok produk `_id: 1` di Atlas **tidak berkurang** (rollback otomatis berhasil).
