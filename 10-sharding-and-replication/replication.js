// ============================================================================
// Replication: Replica Set Management, Read Preference, Read & Write Concerns
// ============================================================================
// Prerequisite: MongoDB Replica Set (e.g., 3-node cluster).

// 1. Inspect replica set configuration and health
rs.status();
rs.conf();
rs.printReplicationInfo();
rs.printSecondaryReplicationInfo();

// 2. Write Concern: Control durability guarantees across replica set nodes
// w: "majority" ensures data is acknowledged by a majority of voting members;
// j: true ensures writes are flushed to the on-disk journal.
db.orders.insertOne(
    {
        _id: new ObjectId(),
        total: Long(150000),
        status: "CONFIRMED",
        createdAt: new Date()
    },
    {
        writeConcern: { w: "majority", j: true, wtimeout: 5000 }
    }
);

// 3. Read Concern: Control consistency and isolation of read data
// "majority" guarantees returned data has been acknowledged by a majority and won't roll back.
db.orders.find({ status: "CONFIRMED" }).readConcern("majority");

// 4. Read Preference: Route analytics reads to secondary nodes to offload primary
// Options: "primary" | "primaryPreferred" | "secondary" | "secondaryPreferred" | "nearest"
db.products.find({ category: "laptop" }).readPref("secondaryPreferred");

// 5. Step down current primary gracefully (triggers election for planned maintenance)
// rs.stepDown(60);
