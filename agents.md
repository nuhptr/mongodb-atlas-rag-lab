# agents.md

Guidance for AI coding agents working in `pzn-mongodb-fundamentals`.

## Repository Overview

- **Purpose**: Hands-on MongoDB shell (`mongosh`) exercises organized into 11 numbered modules (`01-crud/` through `11-performance-and-optimization/`) covering CRUD, querying, updates, aggregation, indexing & geospatial queries, data modeling & transactions, security, Atlas/Vector/Hybrid Search, Time Series & Change Streams, replication & sharding, and performance optimization.
- **Target Runtime**: MongoDB Server 7.0+ / 8.0+ and `mongosh`.
- **Shared Collections**: Core scripts build sequentially on `customers`, `products`, `orders`, `sessions`, and `merchants` in the `test` database.

## File & Naming Conventions

- Keep repository documentation filenames strictly lowercase: `readme.md` and `agents.md` (never `README.md` or `AGENTS.md`).
- Organize script files inside numbered module directories (`01-crud/`, `02-queries/`, `03-updates/`, `04-aggregation/`, `05-indexes/`, `06-data-modeling/`, `07-security/`, `08-search-and-vector/`, `09-time-series-and-streams/`, `10-sharding-and-replication/`, `11-performance-and-optimization/`).
- Name script files in lowercase `kebab-case` with a `.js` extension (e.g., `query-logical.js`, `index-advanced.js`).
- Whenever adding, removing, or renaming a script, update the Curriculum & Script Index table in `readme.md`.

## Modern `mongosh` & MongoDB Standards

Always write scripts using current MongoDB 7/8 and `mongosh` APIs:

- **CLI**: Use `mongosh` (never the removed legacy `mongo` shell).
- **BSON Constructors**: Use `Long(...)`, `Int32(...)`, `Decimal128.fromString(...)`, and `new ObjectId()` instead of legacy `new NumberLong(...)` or `new NumberInt(...)`.
- **Counting**: Use `countDocuments()` or `estimatedDocumentCount()` instead of deprecated `cursor.count()`.
- **Writes**: Use `insertOne()` / `insertMany()`, `updateOne()` / `updateMany()`, `replaceOne()`, and `deleteOne()` / `deleteMany()` instead of deprecated `insert()`, `update()`, or `remove()`.
- **JavaScript Style**: Use `const` / `let` instead of `var`, keep statements terminated with semicolons, and include concise SQL-equivalent or explanatory comments above each query.
- **Query Safety**: Prefer `$expr` over `$where`; if `$where` is shown for educational completeness, include a comment noting its performance and security caveats.
- **Transactions**: Note Replica Set prerequisites and include modern `session.withTransaction(...)` alongside explicit `startTransaction` / `commitTransaction` / `abortTransaction` examples.

## Git & Release Workflow

- **Conventional Commits v1.0.0**: Use `<type>[optional scope]: <description>` in lowercase imperative style without a trailing period, and include the trailer:
  ```text
  Co-authored-by: Gemini <gemini@google.com>
  ```
- **Simplified Git-Flow**: Branch from the default main branch using short-lived kebab-case branches (`feature/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`).
- **Pull Requests**: Open and merge PRs via GitHub (defaulting to the browser agent), include structured descriptions and review comments, and do not auto-delete merged branches unless explicitly requested.
- **Releases**: Tag milestones with SemVer (`vMAJOR.MINOR.PATCH`) and use only the tag as the GitHub Release title.
- **Push Policy**: Never run `git push` unless explicitly requested by the user.
