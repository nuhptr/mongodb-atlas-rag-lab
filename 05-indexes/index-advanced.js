// Partial Index: Only index documents that match a filter expression (reduces storage & write overhead)
db.products.createIndex(
    { price: 1 },
    {
        name: "idx_expensive_products_price",
        partialFilterExpression: {
            price: { $gte: 1000000 },
        },
    },
)

// Query that uses the partial index (must satisfy partialFilterExpression)
db.products
    .find({
        price: { $gte: 2000000 },
    })
    .explain()

// Case-Insensitive Index using collation (strength: 2 ignores case)
db.products.createIndex(
    { name: 1 },
    {
        name: "idx_name_case_insensitive",
        collation: {
            locale: "en",
            strength: 2,
        },
    },
)

// Query must specify the matching collation to use the index
db.products
    .find({
        name: "mie sedap",
    })
    .collation({
        locale: "en",
        strength: 2,
    })
    .explain()

// Hidden Index: Create or hide an index to test query impact before dropping it
db.products.createIndex(
    { category: 1, price: -1 },
    {
        name: "idx_category_price_hidden",
        hidden: true,
    },
)

// Toggle index visibility without rebuilding the index
db.products.unhideIndex("idx_category_price_hidden")
db.products.hideIndex("idx_category_price_hidden")

// Compound Wildcard Index (MongoDB 7.0+): Combine a regular field with wildcard subfields
db.customers.createIndex(
    {
        full_name: 1,
        "customFields.$**": 1,
    },
    {
        name: "idx_fullname_customfields_wildcard",
    },
)
