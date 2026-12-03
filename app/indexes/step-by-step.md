# Step-by-Step: Modul 05 — Indexing & Geospatial Queries (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Membuat compound index mengikuti aturan **ESR (Equality, Sort, Range)** lewat `createIndex`.
- Menyimpan koordinat GeoJSON (`[longitude, latitude]`), membuat index `2dsphere`, dan mencari lokasi terdekat dengan `$near`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — didukung penuh (maksimal 64 index per collection).

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [indexes.ts](./indexes.ts) lalu jalankan:

```bash
bun run learn:indexes
```

Script ini membuat compound index `{ category: 1, stock: -1, price: 1 }` pada `products`, memasukkan lokasi toko di Jakarta (Monas & Sudirman) ke `stores`, membuat index `2dsphere`, dan mencari toko dalam radius 10 km dari Monas.

## Langkah 2: Inspeksi Index di MongoDB Atlas UI

1. Buka **Browse Collections -> `test.products` -> tab Indexes** untuk melihat `idx_category_stock_price` beserta ukuran dan jumlah penggunaannya.
2. Buka **`test.stores` -> tab Indexes** untuk melihat index `location_2dsphere`.

## Latihan Mandiri

Tambahkan lokasi toko ke-3 di Bandung (`[107.619123, -6.917464]`) ke [indexes.ts](./indexes.ts), lalu bandingkan hasil `$maxDistance: 10_000` (10 km) vs `$maxDistance: 200_000` (200 km).
