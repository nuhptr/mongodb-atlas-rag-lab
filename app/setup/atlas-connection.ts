import { MongoClient, ServerApiVersion, type Db } from "mongodb"
import type {
    DatabaseTask,
    IDatabaseConfig,
    IDatabaseConnection,
} from "./database.interface"
import { loadDatabaseConfig } from "./env.config"

/**
 * Concrete MongoDB Atlas connection manager using the official Stable API v1.
 */
export class AtlasDatabaseConnection implements IDatabaseConnection {
    private readonly client: MongoClient
    private readonly dbName: string
    private db: Db | null = null

    /**
     * @param config Validated database connection configuration.
     */
    constructor(config: IDatabaseConfig) {
        this.dbName = config.dbName
        this.client = new MongoClient(config.uri, {
            appName: config.appName ?? "pzn-mongodb-fundamentals",
            serverApi: {
                version: ServerApiVersion.v1,
                strict: false,
                deprecationErrors: false,
            },
        })
    }

    /** @inheritdoc */
    async connect(): Promise<Db> {
        if (!this.db) {
            await this.client.connect()
            this.db = this.client.db(this.dbName)
        }
        return this.db
    }

    /** @inheritdoc */
    getDb(): Db {
        if (!this.db) {
            throw new Error(
                "Database is not connected yet. Call connect() first.",
            )
        }
        return this.db
    }

    /** @inheritdoc */
    getClient(): MongoClient {
        return this.client
    }

    /** @inheritdoc */
    async ping(): Promise<boolean> {
        const db = await this.connect()
        const result = await db.command({ ping: 1 })
        return result.ok === 1
    }

    /** @inheritdoc */
    async disconnect(): Promise<void> {
        await this.client.close()
        this.db = null
    }
}

/**
 * Factory function creating an `IDatabaseConnection` backed by MongoDB Atlas.
 *
 * @param config Optional custom configuration; defaults to `loadDatabaseConfig()`.
 */
export function createAtlasConnection(
    config: IDatabaseConfig = loadDatabaseConfig(),
): IDatabaseConnection {
    return new AtlasDatabaseConnection(config)
}

/**
 * Executes an async database task with automatic connection setup and teardown.
 *
 * @param task Async operation receiving the connected `Db` and `MongoClient`.
 * @param connection Optional injected `IDatabaseConnection` (DIP).
 */
export async function withDatabase<T>(
    task: DatabaseTask<T>,
    connection: IDatabaseConnection = createAtlasConnection(),
): Promise<T> {
    const db = await connection.connect()
    try {
        return await task(db, connection.getClient())
    } finally {
        await connection.disconnect()
    }
}
