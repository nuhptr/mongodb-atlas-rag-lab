# pzn-mongodb-fundamentals

Hands-on **MongoDB Atlas (Cloud)** & **TypeScript (`bun`)** exercises organized into a database setup layer (`app/setup/`) and 11 progressive curriculum modules (`app/01-crud/` through `app/11-performance-and-optimization/`).

Inspired by the **Programmer Zaman Now (PZN)** MongoDB curriculum and rebuilt for modern **MongoDB Atlas**, **TypeScript**, and **Bun**.

---

## Project Structure

```text
pzn-mongodb-fundamentals/
├── package.json            # Bun + TypeScript scripts (`bun run db:verify`, `bun run 01:crud`, ...)
├── tsconfig.json           # Strict TypeScript config with `@setup/*` path alias
├── .env.example            # Template for MongoDB Atlas `MONGODB_URI`
└── app/
    ├── setup/              # MongoDB Atlas connection layer, seed script & setup guide
    ├── 01-crud/            # crud.ts + step-by-step.md
    ├── 02-queries/         # queries.ts + step-by-step.md
    ├── 03-updates/         # updates.ts + step-by-step.md
    ├── 04-aggregation/     # aggregation.ts + step-by-step.md
    ├── 05-indexes/         # indexes.ts + step-by-step.md
    ├── 06-data-modeling/   # data-modeling.ts + step-by-step.md
    ├── 07-security/        # security.ts + step-by-step.md
    ├── 08-search-and-vector/           # search-and-vector.ts + step-by-step.md
    ├── 09-time-series-and-streams/     # time-series-and-streams.ts + step-by-step.md
    ├── 10-sharding-and-replication/    # sharding-and-replication.ts + step-by-step.md
    └── 11-performance-and-optimization/# performance-and-optimization.ts + step-by-step.md
```

---

## Quick Start with MongoDB Atlas (Cloud) & TypeScript

> **Baru mulai?** Ikuti panduan lengkap pembuatan cluster gratis MongoDB Atlas M0 di **[app/setup/step-by-step.md](./app/setup/step-by-step.md)**.

```bash
# 1. Install dependencies (Bun)
bun install

# 2. Copy environment template & paste your MongoDB Atlas URI
cp .env.example .env

# 3. Verify connection to MongoDB Atlas
bun run db:verify

# 4. Seed starter collections (customers, products, orders)
bun run db:seed

# 5. Run TypeScript exercises module by module
bun run 01:crud
bun run 02:queries
```

---

## Curriculum & Module Index

### 0. Database Setup (`app/setup/`)

| File | Description |
| :--- | :--- |
| [app/setup/step-by-step.md](./app/setup/step-by-step.md) | Panduan lengkap setup MongoDB Atlas Free Tier (M0), Database Access, Network Access, `.env`, dan uji koneksi |
| [app/setup/database.interface.ts](./app/setup/database.interface.ts) | `IDatabaseConfig` & `IDatabaseConnection` contracts (ISP/DIP) |
| [app/setup/env.config.ts](./app/setup/env.config.ts) | Environment loader & validator for `MONGODB_URI` and `MONGODB_DB_NAME` |
| [app/setup/atlas-connection.ts](./app/setup/atlas-connection.ts) | `AtlasDatabaseConnection` (Stable API v1) & `withDatabase()` lifecycle helper |
| [app/setup/verify-connection.ts](./app/setup/verify-connection.ts) | Atlas connectivity check (`bun run db:verify`) |
| [app/setup/seed.ts](./app/setup/seed.ts) | Idempotent starter data seeder (`bun run db:seed`) |

### 1–11. Learning Modules (`app/`)

| Module | TypeScript Exercise | Atlas Tutorial | Command | Key Topics |
| :--- | :--- | :--- | :--- | :--- |
| 01. CRUD | [crud.ts](./app/01-crud/crud.ts) | [step-by-step.md](./app/01-crud/step-by-step.md) | `bun run 01:crud` | `updateOne` (`upsert`), `bulkWrite`, `insertOne`, `deleteOne`, BSON `Long`/`Int32` |
| 02. Queries | [queries.ts](./app/02-queries/queries.ts) | [step-by-step.md](./app/02-queries/step-by-step.md) | `bun run 02:queries` | `$in`, `$gte`, `$all`, projection, `sort`, `limit`, `countDocuments` |
| 03. Updates | [updates.ts](./app/03-updates/updates.ts) | [step-by-step.md](./app/03-updates/step-by-step.md) | `bun run 03:updates` | `$inc`, `$addToSet`, `$currentDate`, atomic updates |
| 04. Aggregation | [aggregation.ts](./app/04-aggregation/aggregation.ts) | [step-by-step.md](./app/04-aggregation/step-by-step.md) | `bun run 04:aggregation` | `$match`, `$group`, `$sort`, `$bucket`, typed aggregation results |
| 05. Indexes | [indexes.ts](./app/05-indexes/indexes.ts) | [step-by-step.md](./app/05-indexes/step-by-step.md) | `bun run 05:indexes` | ESR compound indexes, GeoJSON `Point`, `2dsphere`, `$near` |
| 06. Data Modeling | [data-modeling.ts](./app/06-data-modeling/data-modeling.ts) | [step-by-step.md](./app/06-data-modeling/step-by-step.md) | `bun run 06:data-modeling` | Multi-document ACID transactions (`startSession`, `withTransaction`) |
| 07. Security | [security.ts](./app/07-security/security.ts) | [step-by-step.md](./app/07-security/step-by-step.md) | `bun run 07:security` | Atlas Database Access, RBAC, `connectionStatus` identity inspection |
| 08. Search & Vector | [search-and-vector.ts](./app/08-search-and-vector/search-and-vector.ts) | [step-by-step.md](./app/08-search-and-vector/step-by-step.md) | `bun run 08:search` | Embeddings, Atlas Vector Search (`$vectorSearch`, cosine similarity) |
| 09. Time Series & Streams | [time-series-and-streams.ts](./app/09-time-series-and-streams/time-series-and-streams.ts) | [step-by-step.md](./app/09-time-series-and-streams/step-by-step.md) | `bun run 09:streams` | Time Series collections, TTL expiration, `$dateTrunc` rollups |
| 10. Replication & Sharding | [sharding-and-replication.ts](./app/10-sharding-and-replication/sharding-and-replication.ts) | [step-by-step.md](./app/10-sharding-and-replication/step-by-step.md) | `bun run 10:replication` | Write concern (`majority`, `j: true`), read concern, `SECONDARY_PREFERRED` |
| 11. Performance | [performance-and-optimization.ts](./app/11-performance-and-optimization/performance-and-optimization.ts) | [step-by-step.md](./app/11-performance-and-optimization/step-by-step.md) | `bun run 11:performance` | `explain("executionStats")`, covered queries, `$indexStats` |

---

## Credits

Learning materials adapted from **Programmer Zaman Now (PZN) — Belajar MongoDB** and rebuilt for modern **MongoDB Atlas** and **TypeScript (`bun`)**.
