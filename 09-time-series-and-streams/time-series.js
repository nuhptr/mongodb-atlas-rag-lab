// ============================================================================
// Time Series Collections (MongoDB 5.0+ / 8.0+)
// ============================================================================
// Optimized columnar-compressed storage for IoT metrics, telemetry, and financial ticks.

// 1. Create a Time Series collection with automatic TTL expiration (30 days)
db.createCollection("server_metrics", {
    timeseries: {
        timeField: "timestamp",
        metaField: "metadata",
        granularity: "minutes" // "seconds" | "minutes" | "hours"
    },
    expireAfterSeconds: 2592000 // 30 days
});

// 2. Insert time-series measurements
db.server_metrics.insertMany([
    {
        timestamp: new Date("2026-01-01T10:00:00Z"),
        metadata: { host: "app-01", region: "ap-southeast-1" },
        cpuPercent: 42.5,
        memoryMb: Int32(2048)
    },
    {
        timestamp: new Date("2026-01-01T10:01:00Z"),
        metadata: { host: "app-01", region: "ap-southeast-1" },
        cpuPercent: 55.1,
        memoryMb: Int32(2150)
    },
    {
        timestamp: new Date("2026-01-01T10:02:00Z"),
        metadata: { host: "app-01", region: "ap-southeast-1" },
        cpuPercent: 48.0,
        memoryMb: Int32(2100)
    },
    {
        timestamp: new Date("2026-01-01T10:00:00Z"),
        metadata: { host: "app-02", region: "ap-southeast-1" },
        cpuPercent: 71.3,
        memoryMb: Int32(3400)
    }
]);

// 3. Create a secondary compound index on metadata + timestamp
db.server_metrics.createIndex({ "metadata.host": 1, timestamp: -1 });

// 4. Aggregate average & peak CPU per host in 1-hour windows using $dateTrunc
db.server_metrics.aggregate([
    {
        $match: {
            "metadata.region": "ap-southeast-1"
        }
    },
    {
        $group: {
            _id: {
                host: "$metadata.host",
                hour: { $dateTrunc: { date: "$timestamp", unit: "hour" } }
            },
            avgCpu: { $avg: "$cpuPercent" },
            maxCpu: { $max: "$cpuPercent" },
            avgMemoryMb: { $avg: "$memoryMb" }
        }
    },
    {
        $sort: { "_id.hour": 1, "_id.host": 1 }
    }
]);
