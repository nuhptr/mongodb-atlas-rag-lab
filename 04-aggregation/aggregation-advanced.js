// ============================================================================
// Advanced Aggregation Pipeline & Views (MongoDB 7.0+ / 8.0+)
// ============================================================================

// 1. $bucket: Group products into custom price tiers
db.products.aggregate([
    {
        $bucket: {
            groupBy: "$price",
            boundaries: [0, 100000, 1000000, 10000000, 50000000],
            default: "50M+",
            output: {
                count: { $sum: 1 },
                avgPrice: { $avg: "$price" },
                products: { $push: "$name" }
            }
        }
    }
]);

// 2. $bucketAuto: Automatically distribute products into N balanced buckets
db.products.aggregate([
    {
        $bucketAuto: {
            groupBy: "$price",
            buckets: 3,
            output: {
                count: { $sum: 1 },
                products: { $push: "$name" }
            }
        }
    }
]);

// 3. $setWindowFields: Window functions (running total, rank, moving average)
db.products.aggregate([
    {
        $setWindowFields: {
            partitionBy: "$category",
            sortBy: { price: -1 },
            output: {
                priceRankInCategory: { $denseRank: {} },
                categoryRunningTotal: {
                    $sum: "$price",
                    window: { documents: ["unbounded", "current"] }
                }
            }
        }
    },
    {
        $project: {
            name: 1,
            category: 1,
            price: 1,
            priceRankInCategory: 1,
            categoryRunningTotal: 1
        }
    }
]);

// 4. $graphLookup: Recursive hierarchical traversal (category tree)
db.categories.insertMany([
    { _id: "electronics", name: "Electronics", parent: null },
    { _id: "computers", name: "Computers", parent: "electronics" },
    { _id: "laptops", name: "Laptops", parent: "computers" },
    { _id: "gaming-laptops", name: "Gaming Laptops", parent: "laptops" }
]);

db.categories.aggregate([
    { $match: { _id: "gaming-laptops" } },
    {
        $graphLookup: {
            from: "categories",
            startWith: "$parent",
            connectFromField: "parent",
            connectToField: "_id",
            as: "ancestors",
            depthField: "depth"
        }
    }
]);

// 5. $unionWith: Combine results from multiple collections (like SQL UNION ALL)
db.customers.aggregate([
    { $project: { _id: 1, label: "$full_name", entityType: { $literal: "customer" } } },
    {
        $unionWith: {
            coll: "merchants",
            pipeline: [
                { $project: { _id: 1, label: "$name", entityType: { $literal: "merchant" } } }
            ]
        }
    }
]);

// 6. Read-Only View: Save a reusable aggregation pipeline as a virtual collection
db.createView(
    "product_catalog_summary",
    "products",
    [
        {
            $project: {
                name: 1,
                category: 1,
                price: 1,
                inStock: { $gt: ["$stock", 0] }
            }
        }
    ]
);

// Query the view like a regular collection
db.product_catalog_summary.find({ inStock: true });
