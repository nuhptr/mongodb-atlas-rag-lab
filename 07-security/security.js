// use admin database
// use admin

db.createUser(
    {
        user: "mongo",
        pwd: "mongo",
        roles: [ 
            "userAdminAnyDatabase",
            "readWriteAnyDatabase" 
        ]
    }
)

// Connect to MongoDB with username & password (using mongosh)
// mongosh --username mongo --password mongo --host localhost --port 27017 --authenticationDatabase admin

