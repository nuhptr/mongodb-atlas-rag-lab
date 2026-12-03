import type { IDatabaseConfig } from "./database.interface"

/**
 * Loads and validates MongoDB connection settings from environment variables.
 * Bun automatically loads `.env` from the repository root without extra packages.
 *
 * @param env Optional environment dictionary (injectable for testing).
 * @returns Validated immutable database configuration.
 */
export function loadDatabaseConfig(
    env: Record<string, string | undefined> = process.env,
): IDatabaseConfig {
    const uri = env.MONGODB_URI?.trim()
    const dbName = env.MONGODB_DB_NAME?.trim() || "test"

    if (!uri || uri.includes("<username>") || uri.includes("<password>")) {
        throw new Error(
            [
                "MONGODB_URI is missing or still contains placeholder values.",
                "1. Copy `.env.example` to `.env`",
                "2. Paste your MongoDB Atlas `mongodb+srv://...` URI into `MONGODB_URI`",
                "3. See `app/setup/step-by-step.md` for the full MongoDB Atlas setup tutorial.",
            ].join("\n"),
        )
    }

    return {
        uri,
        dbName,
        appName: "pzn-mongodb-fundamentals",
    }
}
