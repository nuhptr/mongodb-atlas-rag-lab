import { Int32, Long, type Db } from "mongodb"
import { withDatabase } from "./atlas-connection"

/** Customer document contract shared across curriculum modules. */
export interface ICustomer {
    _id: string
    name: string
    email?: string
}

/** Product document contract shared across curriculum modules. */
export interface IProduct {
    _id: number
    name: string
    price: Long | number
    category: string
    tags: string[]
    stock: Int32 | number
}

/** Order line item contract. */
export interface IOrderItem {
    product_id: number
    price: Long | number
    quantity: Int32 | number
}

/** Order document contract shared across curriculum modules. */
export interface IOrder {
    _id: string
    customer_id: string
    total: Long | number
    items: IOrderItem[]
    createdAt: Date
}

/**
 * Seeds starter `customers`, `products`, and `orders` collections idempotently
 * using `bulkWrite` with `upsert: true`.
 */
export async function seedStarterData(db: Db): Promise<void> {
    const customers: ICustomer[] = [
        {
            _id: "khannedy",
            name: "Eko Kurniawan Khannedy",
            email: "eko@example.com",
        },
        { _id: "adi", name: "Adi Nugroho", email: "adi@example.com" },
    ]

    const products: IProduct[] = [
        {
            _id: 1,
            name: "Indomie Ayam Bawang",
            price: Long.fromNumber(2000),
            category: "food",
            tags: ["food", "noodle", "popular"],
            stock: new Int32(100),
        },
        {
            _id: 2,
            name: "Mie Sedap",
            price: Long.fromNumber(2000),
            category: "food",
            tags: ["food", "noodle"],
            stock: new Int32(80),
        },
        {
            _id: 3,
            name: "Pop Mie Rasa Bakso",
            price: Long.fromNumber(2500),
            category: "food",
            tags: ["food", "cup"],
            stock: new Int32(50),
        },
        {
            _id: 4,
            name: "Samsung Galaxy S9+",
            price: Long.fromNumber(10000000),
            category: "handphone",
            tags: ["samsung", "phone", "popular"],
            stock: new Int32(15),
        },
        {
            _id: 5,
            name: "Acer Predator XXI",
            price: Long.fromNumber(25000000),
            category: "laptop",
            tags: ["acer", "laptop", "gaming", "popular"],
            stock: new Int32(5),
        },
    ]

    const orders: IOrder[] = [
        {
            _id: "order-001",
            customer_id: "khannedy",
            total: Long.fromNumber(8000),
            items: [
                {
                    product_id: 1,
                    price: Long.fromNumber(2000),
                    quantity: new Int32(2),
                },
                {
                    product_id: 2,
                    price: Long.fromNumber(2000),
                    quantity: new Int32(2),
                },
            ],
            createdAt: new Date(),
        },
    ]

    await db.collection<ICustomer>("customers").bulkWrite(
        customers.map((doc) => ({
            updateOne: {
                filter: { _id: doc._id },
                update: { $set: doc },
                upsert: true,
            },
        })),
    )

    await db.collection<IProduct>("products").bulkWrite(
        products.map((doc) => ({
            updateOne: {
                filter: { _id: doc._id },
                update: { $set: doc },
                upsert: true,
            },
        })),
    )

    await db.collection<IOrder>("orders").bulkWrite(
        orders.map((doc) => ({
            updateOne: {
                filter: { _id: doc._id },
                update: { $set: doc },
                upsert: true,
            },
        })),
    )

    console.log(
        "Seeded customers, products, and orders collections successfully.",
    )
}

if (import.meta.main) {
    withDatabase((db) => seedStarterData(db)).catch((error: unknown) => {
        console.error("Failed to seed database:", error)
        process.exit(1)
    })
}
