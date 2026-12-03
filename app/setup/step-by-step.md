# Step-by-Step: Setup MongoDB Atlas (Cloud) & TypeScript

Panduan awal ini membantu kamu membuat cluster **MongoDB Atlas Free Tier (M0)** gratis di cloud, menghubungkannya ke project **TypeScript (`bun`)**, dan memverifikasi koneksi sebelum masuk ke Modul 01–11.

---

## 1. Buat Akun & Cluster Gratis di MongoDB Atlas

1. Buka [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) dan daftar / login (bisa pakai akun Google atau GitHub).
2. Klik **Create** / **Build a Database**.
3. Pilih tier **M0 (Free)** — kapasitas 512 MB, gratis selamanya untuk belajar.
4. Pilih **Cloud Provider & Region** terdekat (misalnya **AWS — Singapore `ap-southeast-1`** atau **GCP — Jakarta `asia-southeast2`**).
5. Beri nama cluster (misalnya `Cluster0`), lalu klik **Create Deployment**.

---

## 2. Konfigurasi Database Access (User & Password)

1. Di sidebar kiri Atlas, buka **Security -> Database Access**.
2. Klik **Add New Database User**.
3. Pilih **Password** sebagai metode autentikasi:
   - Username: misalnya `pzn_learner`
   - Password: klik **Autogenerate Secure Password** (simpan baik-baik).
4. Pada **Database User Privileges**, pilih **Read and write to any database** (atau **Atlas admin** untuk latihan modul lanjutan).
5. Klik **Add User**.

---

## 3. Konfigurasi Network Access (IP Whitelist)

1. Di sidebar kiri Atlas, buka **Security -> Network Access**.
2. Klik **Add IP Address**.
3. Klik **Add Current IP Address** (paling aman). Jika IP internetmu sering berubah saat belajar, kamu bisa sementara memakai **Allow Access from Anywhere (`0.0.0.0/0`)** khusus cluster belajar (jangan di production!).
4. Klik **Confirm** dan tunggu status berubah menjadi **Active**.

---

## 4. Ambil Connection String (`mongodb+srv://`)

1. Buka **Database -> Clusters**, lalu klik **Connect** pada cluster-mu.
2. Pilih **Drivers** (Node.js) -> salin connection string:
   ```text
   mongodb+srv://pzn_learner:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=pzn-mongodb-fundamentals
   ```
3. Ganti `<db_password>` dengan password user yang kamu buat di langkah 2.

---

## 5. Setup Environment & Install Dependencies (Bun + TypeScript)

Dari root repository, jalankan:

```bash
# 1. Install dependencies dengan Bun
bun install

# 2. Salin template .env
cp .env.example .env
```

Buka `.env` lalu isi `MONGODB_URI` dengan connection string Atlas milikmu:

```env
MONGODB_URI=mongodb+srv://pzn_learner:PASSWORD_KAMU@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=pzn-mongodb-fundamentals
MONGODB_DB_NAME=test
```

> **Penting:** File `.env` sudah masuk `.gitignore` agar kredensial Atlas tidak pernah ter-commit ke Git.

---

## 6. Uji Koneksi & Seed Data Awal

```bash
# Verifikasi koneksi ke MongoDB Atlas
bun run db:verify

# Isi data awal (customers, products, orders) untuk Modul 01–11
bun run db:seed
```

Jika berhasil, kamu akan melihat:
- `MongoDB Atlas connection status: CONNECTED`
- `Seeded customers, products, and orders collections successfully.`

Buka **Atlas -> Clusters -> Browse Collections** untuk melihat database `test` berisi collection `customers`, `products`, dan `orders`.

Lanjut ke **[Modul 01: CRUD](../01-crud/step-by-step.md)**!
