// ============================================================================
// MongoDB Schema Design Patterns & Anti-Patterns (learn.mongodb.com)
// ============================================================================

// 1. Subset Pattern
// Store only the most recent/frequent items inside the main document,
// and keep the full history in a separate collection to reduce working-set RAM.
db.movies.insertOne({
    _id: "movie-001",
    title: "Inception",
    year: Int32(2010),
    topReviews: [
        { user: "alice", rating: 5, comment: "Mind-bending!" },
        { user: "bob", rating: 5, comment: "Masterpiece." }
    ]
});

db.movie_reviews.insertMany([
    { movieId: "movie-001", user: "alice", rating: 5, comment: "Mind-bending!", createdAt: new Date() },
    { movieId: "movie-001", user: "bob", rating: 5, comment: "Masterpiece.", createdAt: new Date() },
    { movieId: "movie-001", user: "charlie", rating: 4, comment: "Great soundtrack.", createdAt: new Date() }
]);

// 2. Computed Pattern
// Pre-compute expensive aggregations on write so reads stay O(1).
db.product_stats.insertOne({
    _id: "prod-100",
    name: "Mechanical Keyboard",
    reviewCount: Int32(2),
    ratingSum: Int32(9),
    avgRating: 4.5
});

// Update pre-computed metrics atomically when a new 5-star review arrives
db.product_stats.updateOne(
    { _id: "prod-100" },
    [
        {
            $set: {
                reviewCount: { $add: ["$reviewCount", 1] },
                ratingSum: { $add: ["$ratingSum", 5] }
            }
        },
        {
            $set: {
                avgRating: { $round: [{ $divide: ["$ratingSum", "$reviewCount"] }, 2] }
            }
        }
    ]
);

// 3. Extended Reference Pattern
// Embed frequently read fields from a referenced entity to avoid $lookup on hot paths.
db.orders_extended.insertOne({
    _id: new ObjectId(),
    customer: {
        _id: "cust-001",
        name: "Budi Santoso",
        email: "budi@example.com" // Duplicated for fast invoice rendering
    },
    total: Long(250000),
    createdAt: new Date()
});

// 4. Bucket Pattern
// Group sequential events (e.g., IoT readings or chat messages) into fixed-size buckets.
db.sensor_buckets.insertOne({
    sensorId: "temp-01",
    startTime: new Date("2026-01-01T00:00:00Z"),
    endTime: new Date("2026-01-01T00:59:59Z"),
    count: Int32(2),
    sumTemp: 52.5,
    measurements: [
        { ts: new Date("2026-01-01T00:05:00Z"), value: 26.2 },
        { ts: new Date("2026-01-01T00:10:00Z"), value: 26.3 }
    ]
});

// 5. Polymorphic Pattern
// Store related entity variants in one collection with a discriminator field (`type`).
db.payment_methods.insertMany([
    {
        _id: "pm-1",
        userId: "user-001",
        type: "credit_card",
        last4: "4242",
        brand: "Visa"
    },
    {
        _id: "pm-2",
        userId: "user-001",
        type: "ewallet",
        provider: "GoPay",
        phoneNumber: "+628123456789"
    }
]);

// 6. Schema Versioning Pattern
// Track document schema versions to support zero-downtime migrations.
db.accounts_versioned.insertMany([
    { _id: "acc-1", schemaVersion: Int32(1), name: "Legacy User", phone: "08123456789" },
    {
        _id: "acc-2",
        schemaVersion: Int32(2),
        name: "Modern User",
        contacts: { phone: "08123456789", whatsapp: "08123456789" }
    }
]);

// 7. Outlier Pattern
// Flag rare documents that exceed normal array bounds (`hasOverflow: true`)
// and store overflow items in a separate collection.
db.social_posts.insertOne({
    _id: "viral-post-1",
    title: "MongoDB 8.0 Released!",
    likes: ["u1", "u2", "u3"], // capped inline list
    hasOverflow: true
});
