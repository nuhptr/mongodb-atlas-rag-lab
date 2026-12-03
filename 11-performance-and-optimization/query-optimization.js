// ============================================================================
// Query Optimization: explain("executionStats"), ESR Rule & Covered Queries
// ============================================================================

// 1. Inspect detailed execution statistics (COLLSCAN vs IXSCAN, docsExamined vs nReturned)
db.products.find({
    category: "laptop",
    price: { $gte: 1000000 }
}).sort({
    stock: -1
}).explain("executionStats");

// 2. The ESR Rule (Equality -> Sort -> Range) for Compound Indexes
// For query: category == "laptop" (Equality), sort by stock desc (Sort), price >= 1000000 (Range)
// Ordering fields as { category: 1, stock: -1, price: 1 } avoids in-memory SORT stage.
db.products.createIndex(
    { category: 1, stock: -1, price: 1 },
    { name: "idx_esr_category_stock_price" }
);

db.products.find({
    category: "laptop",
    price: { $gte: 1000000 }
}).sort({
    stock: -1
}).explain("executionStats");

// 3. Covered Query (totalDocsExamined === 0)
// All queried and projected fields exist in the index, and _id is explicitly excluded.
db.products.find(
    { category: "laptop", price: { $gte: 1000000 } },
    { _id: 0, category: 1, stock: 1, price: 1 }
).explain("executionStats");

// 4. Force a specific index plan with hint() for benchmarking
db.products.find({
    category: "laptop"
}).hint("idx_esr_category_stock_price").explain("executionStats");

// 5. Inspect index usage statistics across the collection ($indexStats)
db.products.aggregate([
    { $indexStats: {} },
    {
        $project: {
            name: 1,
            accesses: "$accesses.ops",
            since: "$accesses.since"
        }
    }
]);
