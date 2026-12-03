# Step-by-Step: Modul 04 — Aggregation Pipeline (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Membangun pipeline analitik multi-tahap (`$match`, `$group`, `$sort`) dengan hasil bertipe interface TypeScript (`aggregate<ICategorySummary>`).
- Mengelompokkan data ke dalam rentang harga menggunakan `$bucket`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — didukung penuh.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [aggregation.ts](./aggregation.ts) lalu jalankan:

```bash
bun run learn:aggregation
```

Script ini menghitung ringkasan per kategori (jumlah produk, rata-rata harga, total stok) serta mengelompokkan produk berdasarkan tier harga.

## Langkah 2: Visualisasi Pipeline di MongoDB Atlas UI

1. Buka **Browse Collections -> `test.products` -> tab Aggregations**.
2. Klik **Add Stage** -> pilih `$match` -> `{ category: { $exists: true } }`.
3. Klik **Add Stage** -> pilih `$group` -> `{ _id: "$category", total: { $sum: 1 }, avgPrice: { $avg: "$price" } }`.
4. Lihat preview hasil di sebelah kanan secara real-time, lalu klik **Export to Language -> Node.js** untuk melihat kode driver-nya!

## Latihan Mandiri

Tambahkan stage `$facet` di [aggregation.ts](./aggregation.ts) untuk menghitung 3 produk termahal sekaligus ringkasan per kategori dalam satu kali query.
