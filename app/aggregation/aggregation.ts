import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/** Aggregated category metrics shape returned by the `$group` pipeline. */
interface ICategorySummary {
    _id: string
    totalProducts: number
    avgPrice: number
    totalStock: number
}

/**
 * Module 04: Aggregation Pipeline in TypeScript against MongoDB Atlas.
 * Demonstrates `$match`, `$group`, `$sort`, and `$bucket`.
 */
async function runAggregationExercises(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")

        // 1. Group products by category with count, average price, and total stock
        const summary = await products
            .aggregate<ICategorySummary>([
                { $match: { category: { $exists: true } } },
                {
                    $group: {
                        _id: "$category",
                        totalProducts: { $sum: 1 },
                        avgPrice: { $avg: "$price" },
                        totalStock: { $sum: "$stock" },
                    },
                },
                { $sort: { avgPrice: -1 } },
            ])
            .toArray()

        console.log("Category summary:", summary)

        // 2. Price tier bucketing with $bucket
        const priceBuckets = await products
            .aggregate([
                {
                    $bucket: {
                        groupBy: "$price",
                        boundaries: [
                            0, 100_000, 1_000_000, 15_000_000, 50_000_000,
                        ],
                        default: "50M+",
                        output: {
                            count: { $sum: 1 },
                            names: { $push: "$name" },
                        },
                    },
                },
            ])
            .toArray()

        console.log("Price buckets:", priceBuckets)
    })
}

runAggregationExercises().catch((error: unknown) => {
    console.error("Module 04 failed:", error)
    process.exit(1)
})
