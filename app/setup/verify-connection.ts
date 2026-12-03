import { createAtlasConnection } from "./atlas-connection"

/**
 * Verifies connectivity to MongoDB Atlas and lists existing collections in the target database.
 */
async function main(): Promise<void> {
    const connection = createAtlasConnection()

    try {
        const ok = await connection.ping()
        const db = connection.getDb()
        const collections = await db.listCollections().toArray()

        console.log(
            "MongoDB Atlas connection status:",
            ok ? "CONNECTED" : "FAILED",
        )
        console.log("Database:", db.databaseName)
        console.log(
            "Existing collections:",
            collections.length > 0
                ? collections.map((c) => c.name).join(", ")
                : "(none yet)",
        )
    } finally {
        await connection.disconnect()
    }
}

main().catch((error: unknown) => {
    console.error("Failed to connect to MongoDB Atlas:", error)
    process.exit(1)
})
