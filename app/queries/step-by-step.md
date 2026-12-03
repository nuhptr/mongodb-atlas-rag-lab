# Step-by-Step: Modul 02 — Querying, Projections & Modifiers (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Melakukan query dengan operator comparison (`$in`, `$gte`), logical, dan array (`$all`) secara type-safe di TypeScript.
- Membatasi field yang diambil menggunakan **Projection** untuk menghemat bandwidth MongoDB Atlas.
- Mengurutkan, membatasi hasil, dan menghitung dokumen dengan `sort()`, `limit()`, dan `countDocuments()`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — didukung penuh.
- Jalankan `bun run db:seed` terlebih dahulu agar data `products` tersedia.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [queries.ts](./queries.ts) lalu jalankan:

```bash
bun run learn:queries
```

Script ini memfilter produk kategori `laptop` atau `handphone` dengan harga `>= 5.000.000`, hanya mengambil field `name`, `category`, dan `price`, mengurutkan dari termahal, lalu menghitung jumlah produk bertag `"popular"`.

## Langkah 2: Uji Filter Langsung di MongoDB Atlas UI

1. Buka **Atlas -> Browse Collections -> `test.products`**.
2. Di kolom **Filter**, coba ketik `{ "category": "food", "price": { "$lte": 2500 } }` lalu klik **Apply**.
3. Klik **Options**, isi **Project** `{ "name": 1, "price": 1 }` dan **Sort** `{ "price": -1 }`.

## Latihan Mandiri

Modifikasi [queries.ts](./queries.ts) untuk mencari produk kategori `"food"` dengan `stock >= 50`, urutkan dari stok terbanyak, dan tampilkan hanya `name` dan `stock`.
