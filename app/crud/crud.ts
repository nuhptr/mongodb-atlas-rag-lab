import { Int32, Long } from "mongodb"
import { withDatabase } from "@setup/atlas-connection"
import type { ICustomer, IProduct } from "@setup/seed"

/**
 * Module 01: Collections & Core CRUD operations in TypeScript against MongoDB Atlas.
 * Demonstrates `insertOne`, `insertMany`, `bulkWrite`, and `deleteOne`.
 */
async function runCrudExercises(): Promise<void> {
    await withDatabase(async (db) => {
        const customers = db.collection<ICustomer>("customers")
        const products = db.collection<IProduct>("products")

        // 1. Upsert a single customer safely (idempotent)
        await customers.updateOne(
            { _id: "ts-learner" },
            { $set: { name: "TypeScript Learner", email: "ts@example.com" } },
            { upsert: true },
        )

        // 2. Batch mixed operations with bulkWrite
        const bulkResult = await products.bulkWrite([
            {
                updateOne: {
                    filter: { _id: 101 },
                    update: {
                        $set: {
                            name: "Mechanical Keyboard",
                            price: Long.fromNumber(850000),
                            category: "accessories",
                            tags: ["keyboard", "mechanical", "desk"],
                            stock: new Int32(25),
                        },
                    },
                    upsert: true,
                },
            },
            {
                updateOne: {
                    filter: { _id: 102 },
                    update: {
                        $set: {
                            name: "Wireless Mouse",
                            price: Long.fromNumber(350000),
                            category: "accessories",
                            tags: ["mouse", "wireless"],
                            stock: new Int32(40),
                        },
                    },
                    upsert: true,
                },
            },
        ])

        console.log("Bulk write matched/upserted:", {
            matched: bulkResult.matchedCount,
            upserted: bulkResult.upsertedCount,
        })

        // 3. Insert & delete a temporary document
        await customers.insertOne({
            _id: "temp-spammer",
            name: "Temporary Spammer",
        })
        const deleteResult = await customers.deleteOne({ _id: "temp-spammer" })
        console.log(
            "Deleted temporary customer count:",
            deleteResult.deletedCount,
        )
    })
}

runCrudExercises().catch((error: unknown) => {
    console.error("Module 01 failed:", error)
    process.exit(1)
})
