# pzn-mongodb-fundamentals

Hands-on **MongoDB Atlas (Cloud)**, **TypeScript (`bun`)**, and **LangChain RAG** exercises — with MongoDB fundamentals organized naturally inside `app/` and a standalone real-world **LangChain + MongoDB Atlas RAG** application in `langchain-rag/`.

Inspired by the **Programmer Zaman Now (PZN)** MongoDB curriculum and rebuilt for modern **MongoDB Atlas**, **TypeScript**, **Bun**, and **LangChain.js**.

---

## Project Structure

```text
pzn-mongodb-fundamentals/
├── package.json            # Bun scripts (`db:verify`, `learn:*`, `rag:*`)
├── tsconfig.json           # Strict TypeScript config with `@setup/*` path alias
├── .env.example            # Template for `MONGODB_URI` & `GOOGLE_API_KEY`
├── app/
│   ├── aggregation/                    # aggregation.ts + step-by-step.md
│   ├── crud/                           # crud.ts + step-by-step.md
│   ├── data-modeling/                  # data-modeling.ts + step-by-step.md
│   ├── indexes/                        # indexes.ts + step-by-step.md
│   ├── performance-and-optimization/   # performance-and-optimization.ts + step-by-step.md
│   ├── queries/                        # queries.ts + step-by-step.md
│   ├── search-and-vector/              # search-and-vector.ts + step-by-step.md
│   ├── security/                       # security.ts + step-by-step.md
│   ├── setup/                          # Atlas connection layer, seed script & setup guide
│   ├── sharding-and-replication/       # sharding-and-replication.ts + step-by-step.md
│   ├── time-series-and-streams/        # time-series-and-streams.ts + step-by-step.md
│   └── updates/                        # updates.ts + step-by-step.md
└── langchain-rag/                      # Standalone MVC LangChain basics + real-world RAG app
    ├── models/                         # rag.model.ts, knowledge.data.ts, ai.factory.ts
    ├── services/                       # vector.repository.ts, rag.service.ts
    ├── controllers/                    # basics.controller.ts, ingest.controller.ts, rag.controller.ts
    ├── views/                          # rag.view.ts
    ├── basics.ts / ingest.ts / main.ts # Thin entry points (<30 lines each)
    └── step-by-step.md
```

---

## Quick Start with MongoDB Atlas (Cloud) & TypeScript

> **Baru mulai?** Ikuti panduan lengkap pembuatan cluster gratis MongoDB Atlas M0 di **[app/setup/step-by-step.md](./app/setup/step-by-step.md)**.

```bash
# 1. Install dependencies (Bun)
bun install

# 2. Copy environment template & paste your MongoDB Atlas URI (+ GOOGLE_API_KEY for RAG)
cp .env.example .env

# 3. Verify connection to MongoDB Atlas
bun run db:verify

# 4. Seed starter collections (customers, products, orders)
bun run db:seed

# 5. Run MongoDB fundamentals exercises
bun run learn:crud
bun run learn:queries

# 6. Run LangChain basics & real-world RAG app
bun run rag:basics
bun run rag:ingest
bun run rag:app "Berapa lama batas waktu retur barang?"
```

---

## Database Setup (`app/setup/`)

| File | Description |
| :--- | :--- |
| [app/setup/step-by-step.md](./app/setup/step-by-step.md) | Panduan lengkap setup MongoDB Atlas Free Tier (M0), Database Access, Network Access, `.env`, dan uji koneksi |
| [app/setup/database.interface.ts](./app/setup/database.interface.ts) | `IDatabaseConfig` & `IDatabaseConnection` contracts (ISP/DIP) |
| [app/setup/env.config.ts](./app/setup/env.config.ts) | Environment loader & validator for `MONGODB_URI` and `MONGODB_DB_NAME` |
| [app/setup/atlas-connection.ts](./app/setup/atlas-connection.ts) | `AtlasDatabaseConnection` (Stable API v1) & `withDatabase()` lifecycle helper |
| [app/setup/verify-connection.ts](./app/setup/verify-connection.ts) | Atlas connectivity check (`bun run db:verify`) |
| [app/setup/seed.ts](./app/setup/seed.ts) | Idempotent starter data seeder (`bun run db:seed`) |

---

## MongoDB Fundamentals (`app/`)

Folders inside `app/` use clean, natural alphabetical names. Follow the table below or jump directly to any topic:

| Folder | TypeScript Exercise | Atlas Tutorial | Command | Key Topics |
| :--- | :--- | :--- | :--- | :--- |
| `app/aggregation/` | [aggregation.ts](./app/aggregation/aggregation.ts) | [step-by-step.md](./app/aggregation/step-by-step.md) | `bun run learn:aggregation` | `$match`, `$group`, `$sort`, `$bucket`, typed aggregation results |
| `app/crud/` | [crud.ts](./app/crud/crud.ts) | [step-by-step.md](./app/crud/step-by-step.md) | `bun run learn:crud` | `updateOne` (`upsert`), `bulkWrite`, `insertOne`, `deleteOne`, BSON `Long`/`Int32` |
| `app/data-modeling/` | [data-modeling.ts](./app/data-modeling/data-modeling.ts) | [step-by-step.md](./app/data-modeling/step-by-step.md) | `bun run learn:data-modeling` | Multi-document ACID transactions (`startSession`, `withTransaction`) |
| `app/indexes/` | [indexes.ts](./app/indexes/indexes.ts) | [step-by-step.md](./app/indexes/step-by-step.md) | `bun run learn:indexes` | ESR compound indexes, GeoJSON `Point`, `2dsphere`, `$near` |
| `app/performance-and-optimization/` | [performance-and-optimization.ts](./app/performance-and-optimization/performance-and-optimization.ts) | [step-by-step.md](./app/performance-and-optimization/step-by-step.md) | `bun run learn:performance` | `explain("executionStats")`, covered queries, `$indexStats` |
| `app/queries/` | [queries.ts](./app/queries/queries.ts) | [step-by-step.md](./app/queries/step-by-step.md) | `bun run learn:queries` | `$in`, `$gte`, `$all`, projection, `sort`, `limit`, `countDocuments` |
| `app/search-and-vector/` | [search-and-vector.ts](./app/search-and-vector/search-and-vector.ts) | [step-by-step.md](./app/search-and-vector/step-by-step.md) | `bun run learn:search` | Embeddings, Atlas Vector Search (`$vectorSearch`, cosine similarity) |
| `app/security/` | [security.ts](./app/security/security.ts) | [step-by-step.md](./app/security/step-by-step.md) | `bun run learn:security` | Atlas Database Access, RBAC, `connectionStatus` identity inspection |
| `app/sharding-and-replication/` | [sharding-and-replication.ts](./app/sharding-and-replication/sharding-and-replication.ts) | [step-by-step.md](./app/sharding-and-replication/step-by-step.md) | `bun run learn:replication` | Write concern (`majority`, `j: true`), read concern, `SECONDARY_PREFERRED` |
| `app/time-series-and-streams/` | [time-series-and-streams.ts](./app/time-series-and-streams/time-series-and-streams.ts) | [step-by-step.md](./app/time-series-and-streams/step-by-step.md) | `bun run learn:streams` | Time Series collections, TTL expiration, `$dateTrunc` rollups |
| `app/updates/` | [updates.ts](./app/updates/updates.ts) | [step-by-step.md](./app/updates/step-by-step.md) | `bun run learn:updates` | `$inc`, `$addToSet`, `$currentDate`, atomic updates |

---

## Real-World App: LangChain & RAG (`langchain-rag/`)

Standalone TypeScript application outside `app/` teaching LangChain.js basics and a full Customer Support & Technical Helpdesk RAG pipeline backed by **MongoDB Atlas Vector Search** + **Google Gemini**.

| File | Command | Description |
| :--- | :--- | :--- |
| [langchain-rag/step-by-step.md](./langchain-rag/step-by-step.md) | — | Panduan arsitektur MVC, konsep LangChain, setup `GOOGLE_API_KEY`, Atlas Vector Search Index (`rag_vector_idx`), dan praktik RAG |
| [langchain-rag/basics.ts](./langchain-rag/basics.ts) | `bun run rag:basics` | Prompt templates, LCEL (`pipe`), Zod structured output, embeddings & cosine similarity |
| [langchain-rag/ingest.ts](./langchain-rag/ingest.ts) | `bun run rag:ingest` | Chunking (`RecursiveCharacterTextSplitter`), embedding (`gemini-embedding-001`), dan ingest ke `rag_documents` |
| [langchain-rag/main.ts](./langchain-rag/main.ts) | `bun run rag:app` | Q&A app (MVC) dengan `MongoDBAtlasVectorSearch`, sitasi sumber, dan guardrail anti-halusinasi |

---

## Credits

Learning materials adapted from **Programmer Zaman Now (PZN) — Belajar MongoDB** and rebuilt for modern **MongoDB Atlas**, **TypeScript (`bun`)**, and **LangChain.js**.
