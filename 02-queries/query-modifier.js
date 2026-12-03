// select count(*) from products (modern replacement for deprecated cursor.count())
db.products.countDocuments({});

// fast approximate total count using collection metadata
db.products.estimatedDocumentCount();

// select * from products limit 4
db.products.find({}).limit(4);

// select * from products offset 2
db.products.find({}).skip(2);

// select * from products limit 4 offset 2
db.products.find({}).limit(4).skip(2);

// select * from products order by name asc, category desc
db.products.find({}).sort({
    name: 1,
    category: -1
});
