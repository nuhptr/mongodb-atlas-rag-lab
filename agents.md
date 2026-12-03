# agents.md

Guidance for AI coding agents working in `pzn-mongodb-fundamentals`.

## Repository Overview

- **Purpose**: Hands-on **MongoDB Atlas (Cloud)** and **TypeScript (`bun`)** exercises organized under `app/` into a database setup layer (`app/setup/`) and 11 numbered modules (`app/01-crud/` through `app/11-performance-and-optimization/`), each containing a runnable `.ts` exercise and an Atlas `step-by-step.md` guide.
- **Target Runtime**: MongoDB Atlas (M0+ Cloud) and Bun + TypeScript (`mongodb` official Node.js driver).
- **Shared Collections**: Core exercises build on `customers`, `products`, and `orders` in the target database (`MONGODB_DB_NAME`, default `test`).

## File & Naming Conventions

- Keep repository documentation filenames strictly lowercase: `readme.md`, `agents.md`, and `step-by-step.md` (never uppercase).
- Organize all database setup and curriculum modules under `app/`: `app/setup/` and `app/01-crud/` through `app/11-performance-and-optimization/`.
- Use **TypeScript (`.ts`) only** for all executable code (no legacy `.js` shell scripts); name files in lowercase `kebab-case`.
- Whenever adding, removing, or renaming a module or script, update the Curriculum & Module Index table in `readme.md` and verify with `bun run typecheck`.

## TypeScript & MongoDB Driver Standards

- **SOLID & Clean Architecture**: Route all database connections through `app/setup/atlas-connection.ts` (`withDatabase` / `IDatabaseConnection`) rather than instantiating `MongoClient` inline.
- **Strict Types & JSDoc**: Keep `strict: true` clean with zero `any`, type collections via `db.collection<T>(...)`, and document interfaces/functions with JSDoc (`/** ... */`).
- **BSON Helpers**: Use `Long.fromNumber(...)`, `Int32`, `Decimal128.fromString(...)`, and `ObjectId` from `mongodb`.
- **Atlas M0 Compatibility**: Keep exercises runnable on MongoDB Atlas Free Tier (M0) and handle optional/M10+-only features gracefully with clear user messages.

## Git & Release Workflow

- **Conventional Commits v1.0.0**: Use `<type>[optional scope]: <description>` in lowercase imperative style without a trailing period, and include the trailer:
  ```text
  Co-authored-by: Gemini <gemini@google.com>
  ```
- **Simplified Git-Flow**: Branch from the default main branch using short-lived kebab-case branches (`feature/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`).
- **Pull Requests**: Open and merge PRs via GitHub (defaulting to the browser agent), include structured descriptions and review comments, and do not auto-delete merged branches unless explicitly requested.
- **Releases**: Tag milestones with SemVer (`vMAJOR.MINOR.PATCH`) and use only the tag as the GitHub Release title.
- **Push Policy**: Never run `git push` unless explicitly requested by the user.
