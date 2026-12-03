import { ReadConcern, ReadPreference } from "mongodb"
import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/**
 * Module 10: Replication, Write Concerns, Read Concerns & Read Preferences in TypeScript.
 * Demonstrates durable writes (`w: "majority"`, `j: true`) and secondary-preferred analytics reads
 * on MongoDB Atlas Replica Sets.
 */
async function runReplicationExercise(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")

        // 1. Read with explicit majority readConcern & secondaryPreferred readPreference
        const analyticsSnapshot = await products
            .find(
                {},
                {
                    readConcern: new ReadConcern("majority"),
                    readPreference: ReadPreference.SECONDARY_PREFERRED,
                    projection: { name: 1, category: 1, stock: 1 },
                },
            )
            .limit(5)
            .toArray()

        console.log("Secondary-preferred majority snapshot:", analyticsSnapshot)

        // 2. Durable write with explicit writeConcern (w: "majority", j: true)
        const auditLogs = db.collection("replication_audit")
        const result = await auditLogs.insertOne(
            { event: "durable-write-check", createdAt: new Date() },
            { writeConcern: { w: "majority", j: true } },
        )

        console.log(
            "Inserted durable audit document:",
            result.insertedId.toHexString(),
        )
    })
}

runReplicationExercise().catch((error: unknown) => {
    console.error("Module 10 failed:", error)
    process.exit(1)
})
