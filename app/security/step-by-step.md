# Step-by-Step: Modul 07 — Security & Access Control (MongoDB Atlas + TypeScript)

## Tujuan Belajar

- Memahami autentikasi (Database Users, SCRAM-SHA-256) dan otorisasi berbasis peran (**RBAC** — Built-in Roles & Custom Roles) di MongoDB Atlas.
- Memverifikasi identitas & role aktif aplikasi TypeScript menggunakan perintah `connectionStatus`.

## Prasyarat Atlas

- Pada **MongoDB Atlas (Cloud)**, pembuatan user dan custom role dikelola melalui **Atlas Web UI -> Security -> Database Access** (atau Atlas Admin API).

## Langkah 1: Cek Identitas & Role Aktif via TypeScript

Buka [security.ts](./security.ts) lalu jalankan:

```bash
bun run learn:security
```

Script ini menjalankan `db.command({ connectionStatus: 1 })` dan menampilkan user serta role yang digunakan oleh `MONGODB_URI` di `.env`.

## Langkah 2: Praktik RBAC di MongoDB Atlas UI

1. Buka sidebar kiri Atlas -> **Security -> Database Access -> Add New Database User**.
2. Buat user `readonly_analyst` dengan privilege **Specific Privileges -> Role: `read`, Database: `test`**.
3. (Opsional) Buka tab **Custom Roles** untuk membuat role dengan izin spesifik per collection.
4. Uji coba dengan mengganti `MONGODB_URI` sementara memakai user `readonly_analyst`, lalu bandingkan `bun run learn:queries` (berhasil) vs `bun run learn:crud` (ditolak dengan error `Unauthorized`).

## Latihan Mandiri

Buat user `readonly_analyst` di Atlas dan verifikasi lewat `bun run learn:security` bahwa role yang muncul hanya `read` pada database `test`.
