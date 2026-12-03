// Aggregation Pipeline: Filter and group products by category
// select category, count(*) as totalProducts, avg(price) as avgPrice, max(price) as maxPrice
// from products where price > 0 group by category order by totalProducts desc
db.products.aggregate([
    {
        $match: {
            price: { $gt: 0 }
        }
    },
    {
        $group: {
            _id: "$category",
            totalProducts: { $sum: 1 },
            avgPrice: { $avg: "$price" },
            minPrice: { $min: "$price" },
            maxPrice: { $max: "$price" }
        }
    },
    {
        $sort: {
            totalProducts: -1
        }
    }
]);

// Projection & computed fields ($project and $set / $addFields)
db.products.aggregate([
    {
        $set: {
            priceWithTax: { $multiply: ["$price", 1.11] }
        }
    },
    {
        $project: {
            _id: 1,
            name: 1,
            category: 1,
            price: 1,
            priceWithTax: { $round: ["$priceWithTax", 0] }
        }
    },
    {
        $sort: { price: -1 }
    },
    {
        $limit: 5
    }
]);

// Deconstruct array fields with $unwind and count products per tag
db.products.aggregate([
    {
        $unwind: "$tags"
    },
    {
        $group: {
            _id: "$tags",
            productCount: { $sum: 1 },
            products: { $push: "$name" }
        }
    },
    {
        $sort: { productCount: -1 }
    }
]);

// Join collections with $lookup (orders -> products)
db.orders.aggregate([
    {
        $unwind: "$items"
    },
    {
        $lookup: {
            from: "products",
            localField: "items.product_id",
            foreignField: "_id",
            as: "productDetails"
        }
    },
    {
        $unwind: "$productDetails"
    },
    {
        $project: {
            _id: 1,
            total: 1,
            productName: "$productDetails.name",
            unitPrice: "$items.price",
            quantity: "$items.quantity",
            subtotal: { $multiply: ["$items.price", "$items.quantity"] }
        }
    }
]);

// Multi-pipeline aggregation with $facet (pagination + metadata in a single query)
db.products.aggregate([
    {
        $facet: {
            metadata: [
                { $count: "total" }
            ],
            data: [
                { $sort: { price: -1 } },
                { $skip: 0 },
                { $limit: 5 },
                { $project: { name: 1, category: 1, price: 1 } }
            ]
        }
    }
]);

// Materialize aggregation output into a summary collection with $merge
db.products.aggregate([
    {
        $group: {
            _id: "$category",
            totalProducts: { $sum: 1 },
            avgPrice: { $avg: "$price" }
        }
    },
    {
        $merge: {
            into: "category_summary",
            on: "_id",
            whenMatched: "replace",
            whenNotMatched: "insert"
        }
    }
]);
