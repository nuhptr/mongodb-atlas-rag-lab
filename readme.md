# pzn-mongodb-fundamentals

Hands-on MongoDB shell (`mongosh`) exercises organized into 11 progressive modules covering CRUD operations, querying, updates, aggregation pipelines, indexing & geospatial queries, data modeling & transactions, security, Atlas/Vector/Hybrid Search, Time Series & Change Streams, sharding & replication, and performance optimization.

Inspired by the **Programmer Zaman Now (PZN)** MongoDB curriculum and expanded with modern **MongoDB 7.0+ / 8.0+** and **`mongosh`** practices.

---

## Prerequisites

- **MongoDB Server** 7.0+ or 8.0+ (local installation or Docker)
- **MongoDB Shell (`mongosh`)** — replaces the legacy `mongo` shell removed in MongoDB 6.0

### Quick Start with Docker

```bash
docker run -d \
  --name mongodb-fundamentals \
  -p 27017:27017 \
  mongo:8
```

For **Module 8 (Atlas Search, Vector Search, and Hybrid Search)**, use the official local Atlas image instead:

```bash
docker run -d \
  --name mongodb-atlas-local \
  -p 27017:27017 \
  mongodb/mongodb-atlas-local
```

Connect to the instance:

```bash
mongosh "mongodb://localhost:27017/test"
```

---

## How to Run the Scripts

Each `.js` file is structured as a topic-focused playground script. You can either copy-paste individual statements inside `mongosh` to observe each output step by step, or run a script directly:

```bash
# Execute a script against the `test` database
mongosh "mongodb://localhost:27017/test" --file 01-crud/insert.js
```

Or load a file from inside an active `mongosh` session:

```javascript
use test
load("01-crud/insert.js")
```

> **Note:** Scripts are designed to be followed in order, as later exercises build on the `customers`, `products`, and `orders` collections created in earlier modules.
> - `06-data-modeling/transaction.js`, `09-time-series-and-streams/change-streams.js`, and `10-sharding-and-replication/replication.js` require a **MongoDB Replica Set**.
> - `08-search-and-vector/*` require **MongoDB Atlas** or `mongodb/mongodb-atlas-local`.
> - `10-sharding-and-replication/sharding.js` requires a **`mongos` Sharded Cluster**.

---

## Curriculum & Script Index

### 1. Collections & Core CRUD (`01-crud/`)

| File | Topics Covered |
| :--- | :--- |
| [01-crud/collection.js](./01-crud/collection.js) | Explicit collection creation (`db.createCollection`) |
| [01-crud/insert.js](./01-crud/insert.js) | `insertOne`, `insertMany`, BSON types (`ObjectId`, `Long`, `Int32`) |
| [01-crud/delete.js](./01-crud/delete.js) | `deleteOne`, `deleteMany`, regex-based deletion |
| [01-crud/bulk-write.js](./01-crud/bulk-write.js) | Batching mixed write operations with `bulkWrite` |

### 2. Querying, Projections & Modifiers (`02-queries/`)

| File | Topics Covered |
| :--- | :--- |
| [02-queries/query.js](./02-queries/query.js) | Basic `find`, equality matching, embedded document dot notation |
| [02-queries/query-comparison.js](./02-queries/query-comparison.js) | `$eq`, `$gt`, `$in` |
| [02-queries/query-logical.js](./02-queries/query-logical.js) | `$and`, `$or`, `$nor`, `$not`, `$ne`, `$gte`, `$lte` |
| [02-queries/query-element.js](./02-queries/query-element.js) | `$exists`, `$type` |
| [02-queries/query-evaluation.js](./02-queries/query-evaluation.js) | `$expr`, `$jsonSchema`, `$mod`, `$regex`, `$text`, `$where` |
| [02-queries/query-array.js](./02-queries/query-array.js) | `$all`, `$elemMatch`, `$size` |
| [02-queries/query-projection.js](./02-queries/query-projection.js) | Include/exclude fields, `$`, `$elemMatch`, `$meta: "textScore"`, `$slice` |
| [02-queries/query-modifier.js](./02-queries/query-modifier.js) | `countDocuments`, `estimatedDocumentCount`, `limit`, `skip`, `sort` |

### 3. Updating Documents (`03-updates/`)

| File | Topics Covered |
| :--- | :--- |
| [03-updates/update.js](./03-updates/update.js) | `updateOne`, `updateMany`, aggregation-pipeline updates (`$set`, `$unset`), `replaceOne` |
| [03-updates/update-field.js](./03-updates/update-field.js) | `$rename`, `$inc`, `$currentDate`, `$mul`, `$min`, `$max`, `upsert` with `$setOnInsert` |
| [03-updates/update-array.js](./03-updates/update-array.js) | `$`, `$[]`, `$[<identifier>]` (`arrayFilters`), `$addToSet`, `$pop`, `$pull`, `$pullAll`, `$push` (`$each`, `$position`, `$slice`, `$sort`) |

### 4. Aggregation Pipeline (`04-aggregation/`)

| File | Topics Covered |
| :--- | :--- |
| [04-aggregation/aggregation.js](./04-aggregation/aggregation.js) | `$match`, `$group`, `$project`, `$set`, `$sort`, `$limit`, `$skip`, `$unwind`, `$lookup`, `$facet`, `$merge` |
| [04-aggregation/aggregation-advanced.js](./04-aggregation/aggregation-advanced.js) | `$bucket`, `$bucketAuto`, `$setWindowFields`, `$graphLookup`, `$unionWith`, read-only Views |

### 5. Indexing & Geospatial Queries (`05-indexes/`)

| File | Topics Covered |
| :--- | :--- |
| [05-indexes/index.js](./05-indexes/index.js) | Single-field & compound indexes, `getIndexes`, query plan analysis with `explain()` |
| [05-indexes/index-text.js](./05-indexes/index-text.js) | Weighted full-text indexes, phrase & negation `$text` searches |
| [05-indexes/index-wildcard.js](./05-indexes/index-wildcard.js) | Wildcard indexes (`$**`) for dynamic nested attributes |
| [05-indexes/index-properties.js](./05-indexes/index-properties.js) | TTL indexes (`expireAfterSeconds`), unique indexes |
| [05-indexes/index-advanced.js](./05-indexes/index-advanced.js) | Partial indexes, case-insensitive collation indexes, hidden indexes (`hideIndex`/`unhideIndex`), compound wildcard indexes (MongoDB 7.0+) |
| [05-indexes/index-geospatial.js](./05-indexes/index-geospatial.js) | GeoJSON `Point` documents, `2dsphere` indexes, `$near`, `$geoWithin`, `$geoNear` |

### 6. Data Modeling, Integrity & Transactions (`06-data-modeling/`)

| File | Topics Covered |
| :--- | :--- |
| [06-data-modeling/data-modeling.js](./06-data-modeling/data-modeling.js) | Embedding vs referencing for 1:1, 1:Few, 1:Many (unbounded), and M:N relationships |
| [06-data-modeling/schema-patterns.js](./06-data-modeling/schema-patterns.js) | Subset, Computed, Extended Reference, Bucket, Polymorphic, Schema Versioning, and Outlier patterns |
| [06-data-modeling/schema-validation.js](./06-data-modeling/schema-validation.js) | `$jsonSchema` validation on `createCollection` and `collMod` (`validationLevel`, `validationAction`) |
| [06-data-modeling/transaction.js](./06-data-modeling/transaction.js) | Replica set initialization (`rs.initiate`), multi-document ACID transactions (`startSession`, `startTransaction`, `abortTransaction`, `commitTransaction`, `withTransaction`) |

### 7. Security & Access Control (`07-security/`)

| File | Topics Covered |
| :--- | :--- |
| [07-security/security.js](./07-security/security.js) | Creating admin users (`userAdminAnyDatabase`, `readWriteAnyDatabase`) and authenticated `mongosh` connections |
| [07-security/authentication.js](./07-security/authentication.js) | User management (`createUser`, `getUsers`, `changeUserPassword`, `updateUser`, `dropUser`) |
| [07-security/authorization.js](./07-security/authorization.js) | Custom role-based access control (`createRole`, `getRoles`, `updateRole`) and privilege verification |

### 8. Atlas Search, Vector Search & Hybrid Search (`08-search-and-vector/`)

| File | Topics Covered |
| :--- | :--- |
| [08-search-and-vector/atlas-search.js](./08-search-and-vector/atlas-search.js) | `createSearchIndex`, `$search` with fuzzy matching, autocomplete, compound queries, and `$searchMeta` facets |
| [08-search-and-vector/vector-search.js](./08-search-and-vector/vector-search.js) | Vector embeddings, `vectorSearch` indexes (cosine similarity), ANN & ENN `$vectorSearch`, metadata pre-filtering |
| [08-search-and-vector/hybrid-search.js](./08-search-and-vector/hybrid-search.js) | Hybrid semantic + full-text search using `$rankFusion` (MongoDB 8.0+ Reciprocal Rank Fusion) |

### 9. Time Series & Change Streams (`09-time-series-and-streams/`)

| File | Topics Covered |
| :--- | :--- |
| [09-time-series-and-streams/time-series.js](./09-time-series-and-streams/time-series.js) | Time Series collections (`timeField`, `metaField`, `granularity`), TTL expiration, secondary indexes, `$dateTrunc` rollups |
| [09-time-series-and-streams/change-streams.js](./09-time-series-and-streams/change-streams.js) | Real-time `watch()` pipelines, consuming change events, `resumeToken` recovery, pre- and post-images (MongoDB 6.0+) |

### 10. Replication & Sharding (`10-sharding-and-replication/`)

| File | Topics Covered |
| :--- | :--- |
| [10-sharding-and-replication/replication.js](./10-sharding-and-replication/replication.js) | `rs.status()`, `rs.conf()`, write concerns (`w: "majority"`, `j: true`), read concerns, read preferences, `rs.stepDown()` |
| [10-sharding-and-replication/sharding.js](./10-sharding-and-replication/sharding.js) | `sh.status()`, range/hashed/zoned sharding, online resharding, shard distribution diagnostics |

### 11. Performance & Query Optimization (`11-performance-and-optimization/`)

| File | Topics Covered |
| :--- | :--- |
| [11-performance-and-optimization/query-optimization.js](./11-performance-and-optimization/query-optimization.js) | `explain("executionStats")`, ESR (Equality, Sort, Range) rule, covered queries, `hint()`, `$indexStats` |
| [11-performance-and-optimization/profiling.js](./11-performance-and-optimization/profiling.js) | Database profiler (`setProfilingLevel`), `system.profile` slow/COLLSCAN diagnostics, `currentOp()`, `killOp()`, `stats()` |

---

## Modern MongoDB & `mongosh` Notes

All scripts in this repository follow current MongoDB 7/8 and `mongosh` standards:

- Uses `mongosh` CLI flags instead of the removed legacy `mongo` binary.
- Uses `Long()`, `Int32()`, `Decimal128.fromString()`, and `new ObjectId()` helpers instead of legacy `new NumberLong()` / `new NumberInt()`.
- Uses `countDocuments()` / `estimatedDocumentCount()` instead of deprecated `cursor.count()`.
- Uses `insertOne()` / `insertMany()`, `updateOne()` / `updateMany()`, `replaceOne()`, and `deleteOne()` / `deleteMany()` instead of deprecated `insert()` / `update()` / `remove()`.

---

## Credits

Learning materials adapted from **Programmer Zaman Now (PZN) — Belajar MongoDB** and expanded with modern MongoDB 7/8 shell practices and advanced curriculum modules.
