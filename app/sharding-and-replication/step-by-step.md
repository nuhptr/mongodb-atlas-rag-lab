# Step-by-Step: Modul 10 — Replication & Sharding (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Mengatur durabilitas penulisan dengan **Write Concern** (`w: "majority"`, `j: true`).
- Mengatur konsistensi & routing pembacaan dengan **Read Concern** (`majority`) dan **Read Preference** (`SECONDARY_PREFERRED`).

## Prasyarat Atlas

- **Atlas Tier**: M0 (Free Tier) — Write Concern, Read Concern, dan Read Preference berjalan penuh karena setiap cluster Atlas adalah 3-node Replica Set.
- **Catatan Sharding**: Sharded Cluster (`mongos`) tersedia mulai dari Atlas M30+.

## Langkah 1: Pelajari & Jalankan Kode TypeScript

Buka [sharding-and-replication.ts](./sharding-and-replication.ts) lalu jalankan:

```bash
bun run learn:replication
```

Script ini membaca snapshot `products` dengan `readConcern: "majority"` & `readPreference: SECONDARY_PREFERRED`, lalu menulis dokumen audit ke `replication_audit` dengan `writeConcern: { w: "majority", j: true }`.

## Langkah 2: Pantau Replica Set di MongoDB Atlas UI

Buka **Clusters -> klik nama cluster -> tab Metrics** untuk memantau grafik **Opcounters** dan **Connections**.

## Latihan Mandiri

Ubah `ReadPreference.SECONDARY_PREFERRED` menjadi `ReadPreference.PRIMARY` di [sharding-and-replication.ts](./sharding-and-replication.ts) dan bandingkan kapan masing-masing tepat dipakai (transaksi finansial vs dashboard analitik).
