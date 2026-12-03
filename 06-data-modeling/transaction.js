// Setting replication
rs.initiate(
  {
    _id : 'my-mongo-set',
    members: [
      { _id : 0, host : "mongo1:27017" },
      { _id : 1, host : "mongo2:27017" },
      { _id : 2, host : "mongo3:27017" }
    ]
  }
)

// Create collection
db.createCollection("products");
db.createCollection("orders");

// Insert products
db.products.insertMany([
    {
        _id: 1,
        name: "Indomie Ayam Bawang",
        price: Long(2000),
        quantity: 10
    },
    {
        _id: 2,
        name: "Mie Sedap",
        price: Long(2000),
        quantity: 10
    }
]);

// Sample abort transaction
const abortSession = db.getMongo().startSession({ readPreference: { mode: "primary" } });
abortSession.startTransaction({ readConcern: { level: "majority" }, writeConcern: { w: "majority" } });
abortSession.getDatabase("test").orders.insertOne({
    _id: new ObjectId(),
    total: Long(8000),
    items: [
        {
            product_id: 1,
            price: Long(2000),
            quantity: Int32(2)
        },
        {
            product_id: 2,
            price: Long(2000),
            quantity: Int32(2)
        }
    ]
});
abortSession.getDatabase("test").products.updateOne({
    _id: 1
}, {
    $inc: {
        quantity: -2
    }
});
abortSession.getDatabase("test").products.updateOne({
    _id: 2
}, {
    $inc: {
        quantity: -2
    }
});
abortSession.abortTransaction();
abortSession.endSession();


// Sample commit transaction
const commitSession = db.getMongo().startSession({ readPreference: { mode: "primary" } });
commitSession.startTransaction({ readConcern: { level: "majority" }, writeConcern: { w: "majority" } });
commitSession.getDatabase("test").orders.insertOne({
    _id: new ObjectId(),
    total: Long(8000),
    items: [
        {
            product_id: 1,
            price: Long(2000),
            quantity: Int32(2)
        },
        {
            product_id: 2,
            price: Long(2000),
            quantity: Int32(2)
        }
    ]
});
commitSession.getDatabase("test").products.updateOne({
    _id: 1
}, {
    $inc: {
        quantity: -2
    }
});
commitSession.getDatabase("test").products.updateOne({
    _id: 2
}, {
    $inc: {
        quantity: -2
    }
});
commitSession.commitTransaction();
commitSession.endSession();

// Recommended modern callback API: session.withTransaction()
// Automatically handles commit, abort on error, and retries for transient transaction errors
const autoSession = db.getMongo().startSession({ readPreference: { mode: "primary" } });
try {
    autoSession.withTransaction(() => {
        const testDb = autoSession.getDatabase("test");
        testDb.orders.insertOne({
            _id: new ObjectId(),
            total: Long(4000),
            items: [
                {
                    product_id: 1,
                    price: Long(2000),
                    quantity: Int32(2)
                }
            ]
        });
        testDb.products.updateOne(
            { _id: 1 },
            { $inc: { quantity: -2 } }
        );
    }, {
        readConcern: { level: "majority" },
        writeConcern: { w: "majority" }
    });
} finally {
    autoSession.endSession();
}

