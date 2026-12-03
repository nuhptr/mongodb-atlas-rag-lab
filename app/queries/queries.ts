import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/**
 * Module 02: Querying, Projections, and Modifiers in TypeScript against MongoDB Atlas.
 * Demonstrates comparison, logical, array filters, projection, sort, skip, and limit.
 */
async function runQueryExercises(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")

        // 1. Comparison & logical query: category in ["laptop", "handphone"] AND price >= 5,000,000
        const premiumDevices = await products
            .find(
                {
                    category: { $in: ["laptop", "handphone"] },
                    price: { $gte: 5_000_000 },
                },
                {
                    projection: { name: 1, category: 1, price: 1 },
                },
            )
            .sort({ price: -1 })
            .limit(5)
            .toArray()

        console.log("Premium devices (projected & sorted):", premiumDevices)

        // 2. Array query: products containing the "popular" tag
        const popularCount = await products.countDocuments({
            tags: { $all: ["popular"] },
        })
        console.log("Total popular products:", popularCount)
    })
}

runQueryExercises().catch((error: unknown) => {
    console.error("Module 02 failed:", error)
    process.exit(1)
})
