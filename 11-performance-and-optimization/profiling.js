// ============================================================================
// Database Profiling & Live Operation Diagnostics
// ============================================================================

// 1. Check current profiling level
// Levels: 0 = off, 1 = log slow operations (> slowms), 2 = log all operations
db.getProfilingStatus();

// 2. Enable profiling for slow operations exceeding 100 ms
db.setProfilingLevel(1, { slowms: 100 });

// 3. Query the capped `system.profile` collection for the 5 slowest queries
db.system.profile.find({
    op: { $in: ["query", "command", "update"] }
}).sort({
    millis: -1
}).limit(5).pretty();

// 4. Find operations that performed a full collection scan (COLLSCAN)
db.system.profile.find({
    planSummary: "COLLSCAN"
}).sort({
    ts: -1
}).limit(10);

// 5. Disable profiler after diagnostics to avoid write overhead in production
db.setProfilingLevel(0);

// 6. Inspect currently running long operations (> 5 seconds)
db.adminCommand({
    currentOp: true,
    active: true,
    secs_running: { $gte: 5 }
});

// 7. Terminate a runaway operation by opid (use cautiously)
// db.killOp(<opid>);

// 8. Inspect collection storage & index sizes
db.products.stats();
