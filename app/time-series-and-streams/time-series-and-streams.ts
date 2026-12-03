import { withDatabase } from "@setup/atlas-connection"

/** Telemetry measurement stored in the `server_metrics` Time Series collection. */
interface IServerMetric {
    timestamp: Date
    metadata: {
        host: string
        region: string
    }
    cpuUsage: number
    memoryMb: number
}

/**
 * Module 09: Time Series Collections & Change Streams in TypeScript against MongoDB Atlas.
 * Creates `server_metrics` as a Time Series collection if missing, inserts sample telemetry,
 * and aggregates hourly CPU averages using `$dateTrunc`.
 */
async function runTimeSeriesExercise(): Promise<void> {
    await withDatabase(async (db) => {
        const existing = await db
            .listCollections({ name: "server_metrics" })
            .toArray()
        if (existing.length === 0) {
            await db.createCollection("server_metrics", {
                timeseries: {
                    timeField: "timestamp",
                    metaField: "metadata",
                    granularity: "minutes",
                },
                expireAfterSeconds: 2_592_000,
            })
            console.log("Created Time Series collection `server_metrics`.")
        }

        const metrics = db.collection<IServerMetric>("server_metrics")
        await metrics.insertMany([
            {
                timestamp: new Date(),
                metadata: { host: "app-01", region: "ap-southeast-1" },
                cpuUsage: 42.5,
                memoryMb: 2048,
            },
            {
                timestamp: new Date(),
                metadata: { host: "app-01", region: "ap-southeast-1" },
                cpuUsage: 58.1,
                memoryMb: 2310,
            },
        ])

        const rollups = await metrics
            .aggregate([
                {
                    $group: {
                        _id: {
                            host: "$metadata.host",
                            hour: {
                                $dateTrunc: {
                                    date: "$timestamp",
                                    unit: "hour",
                                },
                            },
                        },
                        avgCpu: { $avg: "$cpuUsage" },
                        maxCpu: { $max: "$cpuUsage" },
                        samples: { $sum: 1 },
                    },
                },
            ])
            .toArray()

        console.log("Hourly CPU rollups:", rollups)
    })
}

runTimeSeriesExercise().catch((error: unknown) => {
    console.error("Module 09 failed:", error)
    process.exit(1)
})
