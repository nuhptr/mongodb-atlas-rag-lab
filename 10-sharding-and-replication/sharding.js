// ============================================================================
// Sharding Strategies: Range, Hashed, Zoned Sharding & Resharding
// ============================================================================
// Prerequisite: Connected to a `mongos` router in a MongoDB Sharded Cluster.

// 1. Inspect sharded cluster topology and balancer state
sh.status()
sh.getBalancerState()

// 2. Enable sharding on a database (optional in MongoDB 6.0+, automatic on shardCollection)
sh.enableSharding("ecommerce")

// 3. Range-Based Sharding
// Ideal for range queries on the shard key (e.g., tenantId + createdAt).
// Avoid monotonically increasing single keys like ObjectId/_id to prevent hot shards.
db.getSiblingDB("ecommerce").orders.createIndex({ customerId: 1, createdAt: 1 })
sh.shardCollection("ecommerce.orders", { customerId: 1, createdAt: 1 })

// 4. Hashed Sharding
// Evenly distributes writes across all shards using a hash of the shard key.
db.getSiblingDB("ecommerce").events.createIndex({ eventId: "hashed" })
sh.shardCollection("ecommerce.events", { eventId: "hashed" })

// 5. Zoned Sharding (Data Locality / Compliance)
// Pin specific key ranges (e.g., region = "ID" vs "US") to dedicated shard zones.
sh.addShardToZone("shard01", "ZONE_APAC")
sh.addShardToZone("shard02", "ZONE_US")

sh.updateZoneKeyRange(
    "ecommerce.users",
    { region: "APAC", userId: MinKey },
    { region: "APAC", userId: MaxKey },
    "ZONE_APAC",
)

sh.updateZoneKeyRange(
    "ecommerce.users",
    { region: "US", userId: MinKey },
    { region: "US", userId: MaxKey },
    "ZONE_US",
)

// 6. Online Resharding (MongoDB 5.0+): Change a collection's shard key without downtime
/*
sh.reshardCollection("ecommerce.orders", { region: 1, customerId: 1 });
*/

// 7. Check shard distribution of a sharded collection
db.getSiblingDB("ecommerce").orders.getShardDistribution()
