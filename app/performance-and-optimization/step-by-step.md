# Step-by-Step: Modul 11 — Performance & Query Optimization (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Membaca rencana eksekusi query dengan `explain("executionStats")` (`nReturned`, `totalDocsExamined`, `totalKeysExamined`, `executionTimeMillis`).
- Memantau efektivitas index di collection menggunakan `$indexStats`.
- Mengoptimalkan query menjadi **Covered Query** (`totalDocsExamined === 0`) menggunakan compound index ESR.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — `explain("executionStats")` dan `$indexStats` didukung penuh.
- Untuk monitoring query lambat otomatis, Atlas menyediakan **Performance Advisor** & **Query Profiler** di UI (lengkap di M10+).

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [performance-and-optimization.ts](./performance-and-optimization.ts) lalu jalankan:

```bash
bun run learn:performance
```

Script ini menjalankan `explain("executionStats")` pada query filter + sort `products`, lalu menampilkan statistik penggunaan seluruh index melalui `$indexStats`.

## Langkah 2: Bandingkan Sebelum & Sesudah Index ESR

1. Pastikan kamu sudah menjalankan `bun run learn:indexes` agar index `{ category: 1, stock: -1, price: 1 }` terbentuk.
2. Jalankan `bun run learn:performance` dan perhatikan nilai `totalKeysExamined` vs `totalDocsExamined`.

## Latihan Mandiri

Modifikasi query di [performance-and-optimization.ts](./performance-and-optimization.ts) dengan menambahkan `projection: { _id: 0, category: 1, stock: 1, price: 1 }` agar menjadi **Covered Query**, lalu pastikan `totalDocsExamined` turun menjadi `0`!
