import { withDatabase } from "@setup/atlas-connection"
import type { IProduct } from "@setup/seed"

/** GeoJSON Store document for `2dsphere` geospatial index exercises. */
interface IStore {
    _id: string
    name: string
    city: string
    location: {
        type: "Point"
        coordinates: [number, number]
    }
}

/**
 * Module 05: Indexing & Geospatial Queries in TypeScript against MongoDB Atlas.
 * Demonstrates compound index creation, `listIndexes()`, and `2dsphere` `$near` queries.
 */
async function runIndexExercises(): Promise<void> {
    await withDatabase(async (db) => {
        const products = db.collection<IProduct>("products")
        const stores = db.collection<IStore>("stores")

        // 1. Create a compound index following the ESR rule
        const idxName = await products.createIndex(
            { category: 1, stock: -1, price: 1 },
            { name: "idx_category_stock_price" },
        )
        console.log("Ensured compound index:", idxName)

        // 2. Seed sample stores and create a 2dsphere geospatial index
        await stores.bulkWrite([
            {
                updateOne: {
                    filter: { _id: "store-monas" },
                    update: {
                        $set: {
                            name: "PZN Store Monas",
                            city: "Jakarta",
                            location: {
                                type: "Point",
                                coordinates: [106.827153, -6.175392],
                            },
                        },
                    },
                    upsert: true,
                },
            },
            {
                updateOne: {
                    filter: { _id: "store-sudirman" },
                    update: {
                        $set: {
                            name: "PZN Store Sudirman",
                            city: "Jakarta",
                            location: {
                                type: "Point",
                                coordinates: [106.82181, -6.208763],
                            },
                        },
                    },
                    upsert: true,
                },
            },
        ])

        await stores.createIndex({ location: "2dsphere" })

        // 3. Find stores within 10 km of Monas
        const nearbyStores = await stores
            .find({
                location: {
                    $near: {
                        $geometry: {
                            type: "Point",
                            coordinates: [106.827153, -6.175392],
                        },
                        $maxDistance: 10_000,
                    },
                },
            })
            .toArray()

        console.log(
            "Nearby stores (<= 10km):",
            nearbyStores.map((s) => s.name),
        )
    })
}

runIndexExercises().catch((error: unknown) => {
    console.error("Module 05 failed:", error)
    process.exit(1)
})
