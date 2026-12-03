// ============================================================================
// MongoDB Data Modeling: Embedding vs Referencing (1:1, 1:Few, 1:Many, M:N)
// ============================================================================
// Core Rule of Thumb: "Data that is accessed together should be stored together."

// 1. One-to-One (1:1) — Prefer Embedding
// User profile and address are read together in a single query without $lookup.
db.users_embedded.insertOne({
    _id: "user-001",
    name: "Adi Nugroho",
    email: "adi@example.com",
    profile: {
        bio: "Backend Engineer",
        avatarUrl: "https://example.com/avatars/adi.png",
    },
})

// 2. One-to-Few (1:Few) — Prefer Embedding (bounded array)
// A customer typically has only 1–5 shipping addresses.
db.customers_addresses.insertOne({
    _id: "cust-001",
    name: "Budi Santoso",
    addresses: [
        { label: "Home", city: "Jakarta", postalCode: "10110" },
        { label: "Office", city: "Tangerang", postalCode: "15310" },
    ],
})

// 3. One-to-Many / One-to-Squillions (1:N unbounded) — Prefer Referencing (Child -> Parent)
// Avoid unbounded arrays inside a single document (16 MB BSON limit + document growth overhead).
db.hosts.insertOne({
    _id: "host-web-01",
    hostname: "web-01.prod.internal",
    ip: "10.0.1.12",
})

db.host_logs.insertMany([
    {
        _id: new ObjectId(),
        hostId: "host-web-01",
        level: "INFO",
        message: "Server started",
        timestamp: new Date(),
    },
    {
        _id: new ObjectId(),
        hostId: "host-web-01",
        level: "ERROR",
        message: "Connection timeout",
        timestamp: new Date(),
    },
])

db.host_logs.createIndex({ hostId: 1, timestamp: -1 })

// 4. Many-to-Many (M:N) — Two-Way Referencing or Join Collection
// Students enroll in multiple courses; each course has many students.
db.courses.insertOne({
    _id: "course-mdb-101",
    title: "MongoDB Fundamentals",
    instructor: "Eko Kurniawan",
})

db.students.insertOne({
    _id: "student-001",
    name: "Siti Rahma",
})

// Enrollment join collection prevents unbounded arrays on either side
db.enrollments.insertOne({
    _id: new ObjectId(),
    studentId: "student-001",
    courseId: "course-mdb-101",
    enrolledAt: new Date(),
    progressPercent: Int32(45),
})

db.enrollments.createIndex({ studentId: 1, courseId: 1 }, { unique: true })
