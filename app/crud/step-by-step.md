# Step-by-Step: Modul 01 — Collections & Core CRUD (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Menulis dan menghapus dokumen di MongoDB Atlas dengan TypeScript (`updateOne` + `upsert`, `insertOne`, `deleteOne`).
- Menggabungkan beberapa operasi tulis secara efisien menggunakan `bulkWrite`.
- Menggunakan tipe BSON modern (`Long`, `Int32`) melalui driver resmi `mongodb`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — didukung penuh.
- Pastikan [app/setup/step-by-step.md](../setup/step-by-step.md) sudah selesai dan `bun run db:verify` berhasil.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [crud.ts](./crud.ts) lalu jalankan:

```bash
bun run learn:crud
```

Script ini akan melakukan:
1. Upsert customer `ts-learner` ke collection `customers`.
2. `bulkWrite` dua produk baru (`_id: 101`, `_id: 102`) dengan tipe `Long` (harga) dan `Int32` (stok).
3. Insert lalu `deleteOne` dokumen sementara `temp-spammer`.

## Langkah 2: Verifikasi di MongoDB Atlas UI

1. Buka **Atlas -> Clusters -> Browse Collections**.
2. Pilih database `test` -> buka `customers` dan `products`.
3. Perhatikan tipe data `price` (Int64) dan `stock` (Int32) pada dokumen produk baru.

## Latihan Mandiri

Tambahkan 1 produk baru di [crud.ts](./crud.ts) dengan `_id: 103`, kategori `"books"`, lalu jalankan ulang `bun run learn:crud` dan cek hasilnya di Atlas UI.
