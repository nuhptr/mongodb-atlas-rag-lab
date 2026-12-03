# Step-by-Step: Modul 08 — Atlas Search & Vector Search (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Menyimpan dokumen knowledge base beserta vector embedding di MongoDB Atlas.
- Menjalankan pencarian semantik AI/RAG menggunakan `$vectorSearch` (cosine similarity) di TypeScript.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — **Atlas Search & Vector Search didukung GRATIS di M0!** (maksimal 3 Search Index di M0).

## Langkah 1: Seed Data Knowledge Base via TypeScript

Buka [search-and-vector.ts](./search-and-vector.ts) lalu jalankan:

```bash
bun run learn:search
```

Pada run pertama, script akan mengisi collection `kb_articles` dengan dokumen ber-embedding 4-dimensi (dan memberi peringatan jika index `kb_vector_idx` belum dibuat).

## Langkah 2: Buat Vector Search Index di MongoDB Atlas UI

1. Buka cluster-mu di Atlas -> klik tab **Atlas Search** (atau **Search & Vector Search**).
2. Klik **Create Search Index -> JSON Editor -> Atlas Vector Search -> Next**.
3. Pilih database `test`, collection `kb_articles`, beri nama index: `kb_vector_idx`.
4. Tempel definisi JSON berikut:
   ```json
   {
     "fields": [
       {
         "type": "vector",
         "path": "embedding",
         "numDimensions": 4,
         "similarity": "cosine"
       },
       {
         "type": "filter",
         "path": "topic"
       }
     ]
   }
   ```
5. Klik **Next -> Create Search Index** dan tunggu sampai status menjadi **Active**.

## Langkah 3: Jalankan Ulang Vector Search

```bash
bun run learn:search
```

Sekarang hasil pencarian semantik akan muncul lengkap dengan `vectorSearchScore`!

## Latihan Mandiri

Tambahkan properti `filter: { topic: "performance" }` di dalam stage `$vectorSearch` pada [search-and-vector.ts](./search-and-vector.ts) untuk mencoba **Pre-Filtered Vector Search**.
