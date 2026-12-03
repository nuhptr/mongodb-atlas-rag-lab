import { Int32, Long } from "mongodb"
import { withDatabase } from "@setup/atlas-connection"
import type { IOrder, IProduct } from "@setup/seed"

/**
 * Module 06: Data Modeling & Multi-Document ACID Transactions in TypeScript.
 * MongoDB Atlas clusters run as Replica Sets by default, so `withTransaction` works out of the box.
 */
async function runTransactionExercise(): Promise<void> {
    await withDatabase(async (db, client) => {
        const session = client.startSession()

        try {
            await session.withTransaction(async () => {
                const products = db.collection<IProduct>("products")
                const orders = db.collection<IOrder>("orders")

                // Atomically decrement product stock and record an order
                await products.updateOne(
                    { _id: 1, stock: { $gte: 1 } },
                    { $inc: { stock: -1 } },
                    { session },
                )

                const orderId = `order-tx-${Date.now()}`
                await orders.insertOne(
                    {
                        _id: orderId,
                        customer_id: "adi",
                        total: Long.fromNumber(2000),
                        items: [
                            {
                                product_id: 1,
                                price: Long.fromNumber(2000),
                                quantity: new Int32(1),
                            },
                        ],
                        createdAt: new Date(),
                    },
                    { session },
                )

                console.log("Committed ACID transaction for order:", orderId)
            })
        } finally {
            await session.endSession()
        }
    })
}

runTransactionExercise().catch((error: unknown) => {
    console.error("Module 06 failed:", error)
    process.exit(1)
})
