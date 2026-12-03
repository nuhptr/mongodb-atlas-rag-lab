import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/**
 * Module 11: Performance & Query Optimization in TypeScript against MongoDB Atlas.
 * Demonstrates `explain("executionStats")` to compare `IXSCAN` vs `COLLSCAN`,
 * covered queries (`totalDocsExamined === 0`), and `$indexStats`.
 */
async function runPerformanceExercise(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")

        // 1. Inspect query execution plan using explain("executionStats")
        const explainResult = await products
            .find({ category: "laptop", price: { $gte: 1_000_000 } })
            .sort({ stock: -1 })
            .explain("executionStats")

        const stats = explainResult.executionStats as {
            nReturned?: number
            totalDocsExamined?: number
            totalKeysExamined?: number
            executionTimeMillis?: number
        }

        console.log("Execution stats:", {
            nReturned: stats?.nReturned,
            totalDocsExamined: stats?.totalDocsExamined,
            totalKeysExamined: stats?.totalKeysExamined,
            executionTimeMillis: stats?.executionTimeMillis,
        })

        // 2. Inspect index usage statistics with $indexStats
        const indexStats = await products
            .aggregate([
                { $indexStats: {} },
                { $project: { name: 1, ops: "$accesses.ops" } },
            ])
            .toArray()

        console.log("Index usage stats:", indexStats)
    })
}

runPerformanceExercise().catch((error: unknown) => {
    console.error("Module 11 failed:", error)
    process.exit(1)
})
