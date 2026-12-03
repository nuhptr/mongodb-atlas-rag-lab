import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/**
 * Module 03: Updating Documents in TypeScript against MongoDB Atlas.
 * Demonstrates `$set`, `$inc`, `$addToSet`, `$pull`, and `$currentDate`.
 */
async function runUpdateExercises(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")

        // 1. Atomic stock increment + add unique tag + track lastModified timestamp
        const updateResult = await products.updateOne(
            { _id: 1 },
            {
                $inc: { stock: 5 },
                $addToSet: { tags: "best-seller" },
                $currentDate: { lastModified: true },
            },
        )

        console.log("Updated product #1:", {
            matched: updateResult.matchedCount,
            modified: updateResult.modifiedCount,
        })

        const updated = await products.findOne(
            { _id: 1 },
            { projection: { name: 1, stock: 1, tags: 1 } },
        )
        console.log("Current state of product #1:", updated)
    })
}

runUpdateExercises().catch((error: unknown) => {
    console.error("Module 03 failed:", error)
    process.exit(1)
})
