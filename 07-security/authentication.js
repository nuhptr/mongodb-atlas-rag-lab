// Use test database as authentication database
// use test;

// Create user with read-only access
db.createUser({
    user: "contoh",
    pwd: "contoh",
    roles: [
        { role: "read", db: "test" }
    ]
});

// Connect using mongosh:
// mongosh --username contoh --password contoh --authenticationDatabase test

// Create user with readWrite access
db.createUser({
    user: "contoh2",
    pwd: "contoh2",
    roles: [
        { role: "readWrite", db: "test" }
    ]
});

// Connect using mongosh:
// mongosh --username contoh2 --password contoh2 --authenticationDatabase test

// Get all users
db.getUsers()

// Change password for user contoh
db.changeUserPassword("contoh", "rahasia")

// Drop user contoh
db.dropUser("contoh")

// Update user
db.updateUser("contoh2",
    {
        roles: [
            { role: "readWrite", db: "test" }
        ]
    }
)