import type { Db, MongoClient } from "mongodb"

/**
 * Configuration contract required to connect to a MongoDB Atlas or local deployment.
 */
export interface IDatabaseConfig {
    /** MongoDB connection string (`mongodb+srv://...` for Atlas or `mongodb://...` for local). */
    readonly uri: string
    /** Target database name used by exercise scripts. */
    readonly dbName: string
    /** Optional application identifier shown in MongoDB Atlas monitoring. */
    readonly appName?: string
}

/**
 * Abstraction for managing a MongoDB connection lifecycle (Dependency Inversion Principle).
 */
export interface IDatabaseConnection {
    /** Opens the connection pool and returns the configured database handle. */
    connect(): Promise<Db>
    /** Returns the active database handle; throws if `connect()` has not been called. */
    getDb(): Db
    /** Returns the underlying `MongoClient` (useful for sessions, transactions, and admin commands). */
    getClient(): MongoClient
    /** Executes a lightweight `ping` command to verify connectivity. */
    ping(): Promise<boolean>
    /** Gracefully closes the underlying connection pool. */
    disconnect(): Promise<void>
}

/**
 * Callback executed inside a managed database connection lifecycle.
 */
export type DatabaseTask<T> = (db: Db, client: MongoClient) => Promise<T>
