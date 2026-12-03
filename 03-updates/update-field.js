// alter table customers change name full_name
db.customers.updateMany({}, {
    $rename: {
        name: "full_name"
    }
})

// update products set stock = stock + 10
db.products.updateMany({}, {
    $inc: {
        stock: 10
    }
});

// update products set lastModifiedDate = current_date()
db.products.updateMany({}, {
    $currentDate: {
        lastModifiedDate: {
            $type: "date"
        }
    }
});

// multiply price by 1.1 (10% increase) for food category
db.products.updateMany({
    category: "food"
}, {
    $mul: {
        price: 1.1
    }
});

// update stock only if the new value is lower ($min) or higher ($max)
db.products.updateOne({ _id: 1 }, { $min: { stock: 5 } });
db.products.updateOne({ _id: 1 }, { $max: { stock: 20 } });

// upsert with $setOnInsert (sets createdAt only when inserting a new document)
db.products.updateOne(
    { _id: 100 },
    {
        $set: { name: "Mechanical Keyboard", category: "computer", price: Long(850000) },
        $setOnInsert: { createdAt: new Date() }
    },
    { upsert: true }
);


