# Step-by-Step: Modul 09 — Time Series Collections & Streams (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Membuat **Time Series Collection** (`timeField`, `metaField`, `granularity`, `expireAfterSeconds`) lewat TypeScript.
- Memasukkan data telemetri server dan mengagregasi rata-rata & puncak CPU per jam menggunakan `$dateTrunc`.

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — Time Series dan Change Streams didukung penuh di Atlas M0.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [time-series-and-streams.ts](./time-series-and-streams.ts) lalu jalankan:

```bash
bun run learn:streams
```

Script ini membuat Time Series collection `server_metrics` (jika belum ada), memasukkan sampel telemetri CPU & memory, lalu menghitung rata-rata dan puncak CPU per jam.

## Langkah 2: Cek di MongoDB Atlas UI

Buka **Browse Collections -> `test.server_metrics`** — perhatikan badge **TIME-SERIES** di samping nama collection.

## Latihan Mandiri

Tambahkan host baru (`"app-02"`) di [time-series-and-streams.ts](./time-series-and-streams.ts), jalankan ulang `bun run learn:streams`, dan amati hasil grouping per host.
