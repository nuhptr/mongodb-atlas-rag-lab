# Step-by-Step: Modul 03 — Updating Documents (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Mengubah field secara atomik menggunakan `$inc` (tambah angka), `$addToSet` (tambah elemen array unik), dan `$currentDate` (catat timestamp server).
- Memverifikasi perubahan dokumen langsung dengan `findOne` dan projection.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — didukung penuh.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [updates.ts](./updates.ts) lalu jalankan:

```bash
bun run learn:updates
```

Script ini menaikkan stok produk `_id: 1` sebesar `5`, menambahkan tag `"best-seller"` tanpa duplikasi, dan memperbarui field `lastModified`.

## Langkah 2: Verifikasi di MongoDB Atlas UI

1. Buka **Browse Collections -> `test.products`**.
2. Cari dokumen `_id: 1` dan perhatikan perubahan pada field `stock`, `tags`, dan `lastModified`.

## Latihan Mandiri

Tambahkan operasi `$pull` di [updates.ts](./updates.ts) untuk menghapus tag `"best-seller"` dari produk `_id: 1`, lalu jalankan ulang `bun run learn:updates` dan amati hasilnya.
