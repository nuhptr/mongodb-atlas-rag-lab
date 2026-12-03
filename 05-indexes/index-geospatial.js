// ============================================================================
// Geospatial Indexing & Queries (GeoJSON + 2dsphere)
// ============================================================================

// 1. Insert store locations using GeoJSON Point format: [longitude, latitude]
db.stores.insertMany([
    {
        _id: "store-monas",
        name: "PZN Store Monas",
        city: "Jakarta",
        location: { type: "Point", coordinates: [106.827153, -6.175392] }
    },
    {
        _id: "store-sudirman",
        name: "PZN Store Sudirman",
        city: "Jakarta",
        location: { type: "Point", coordinates: [106.822745, -6.208763] }
    },
    {
        _id: "store-bandung",
        name: "PZN Store Gedung Sate",
        city: "Bandung",
        location: { type: "Point", coordinates: [107.618611, -6.902500] }
    }
]);

// 2. Create a 2dsphere index on the GeoJSON location field
db.stores.createIndex({ location: "2dsphere" });

// 3. $near: Find stores within 10 km of Monas, sorted by distance ascending
db.stores.find({
    location: {
        $near: {
            $geometry: {
                type: "Point",
                coordinates: [106.827153, -6.175392]
            },
            $minDistance: 0,
            $maxDistance: 10000 // meters
        }
    }
});

// 4. $geoWithin: Find stores inside a circular radius (5 km around Monas)
// Earth equatorial radius ~ 6378.1 km
db.stores.find({
    location: {
        $geoWithin: {
            $centerSphere: [[106.827153, -6.175392], 5 / 6378.1]
        }
    }
});

// 5. $geoNear aggregation stage: Return exact calculated distance in meters
db.stores.aggregate([
    {
        $geoNear: {
            near: { type: "Point", coordinates: [106.827153, -6.175392] },
            distanceField: "distanceMeters",
            maxDistance: 20000,
            spherical: true
        }
    },
    {
        $project: {
            name: 1,
            city: 1,
            distanceKm: { $round: [{ $divide: ["$distanceMeters", 1000] }, 2] }
        }
    }
]);
