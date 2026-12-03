// ============================================================================
// Change Streams (Real-Time Event Streaming via Replica Set Oplog)
// ============================================================================
// Prerequisite: MongoDB Replica Set or Sharded Cluster.
// Change streams let applications react to inserts, updates, and deletes in real time.

// 1. Open a filtered change stream watching only inserts and high-value order updates
const changeStream = db.orders.watch(
    [
        {
            $match: {
                operationType: { $in: ["insert", "update", "replace"] }
            }
        }
    ],
    {
        // "updateLookup" includes the current full document on update events
        fullDocument: "updateLookup"
    }
);

// 2. Consume events in a loop (run inserts/updates in another mongosh terminal)
// To stop watching in mongosh, press Ctrl+C.
/*
while (!changeStream.isClosed()) {
    const nextEvent = changeStream.tryNext();
    if (nextEvent !== null) {
        printjson({
            operationType: nextEvent.operationType,
            documentKey: nextEvent.documentKey,
            fullDocument: nextEvent.fullDocument,
            resumeToken: nextEvent._id
        });
    }
}
*/

// 3. Resuming a Change Stream after disconnect using a saved resumeToken
/*
const savedResumeToken = { _data: "<resume-token-from-event-_id>" };
const resumedStream = db.orders.watch([], {
    resumeAfter: savedResumeToken
});
*/

// 4. Enable pre- and post-images on a collection (MongoDB 6.0+)
// Allows inspecting the document BEFORE an update or delete event.
db.runCommand({
    collMod: "orders",
    changeStreamPreAndPostImages: { enabled: true }
});

/*
const auditStream = db.orders.watch([], {
    fullDocument: "whenAvailable",
    fullDocumentBeforeChange: "whenAvailable"
});
*/

changeStream.close();
