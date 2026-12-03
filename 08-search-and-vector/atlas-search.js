// ============================================================================
// MongoDB Atlas Search ($search, autocomplete, compound, facets)
// ============================================================================
// Prerequisite: MongoDB Atlas cluster OR local Docker image:
//   docker run -p 27017:27017 mongodb/mongodb-atlas-local

// 1. Create an Atlas Search index with text + autocomplete mappings
db.products.createSearchIndex(
    "products_search_idx",
    "search",
    {
        mappings: {
            dynamic: false,
            fields: {
                name: [
                    { type: "string" },
                    { type: "autocomplete", tokenOrder: "sequential" }
                ],
                category: { type: "stringFacet" },
                tags: { type: "string" },
                price: { type: "number" }
            }
        }
    }
);

// List search indexes and check build status
db.products.getSearchIndexes();

// 2. Full-text search with fuzzy matching (typo tolerance)
db.products.aggregate([
    {
        $search: {
            index: "products_search_idx",
            text: {
                query: "indomi", // matches "Indomie" with fuzzy edit distance
                path: "name",
                fuzzy: { maxEdits: 2 }
            }
        }
    },
    {
        $project: {
            name: 1,
            category: 1,
            price: 1,
            score: { $meta: "searchScore" }
        }
    }
]);

// 3. Autocomplete search (type-ahead suggestions)
db.products.aggregate([
    {
        $search: {
            index: "products_search_idx",
            autocomplete: {
                query: "sams",
                path: "name",
                fuzzy: { maxEdits: 1 }
            }
        }
    },
    { $limit: 5 },
    { $project: { name: 1, category: 1 } }
]);

// 4. Compound query (must + filter + should boost)
db.products.aggregate([
    {
        $search: {
            index: "products_search_idx",
            compound: {
                must: [
                    { text: { query: "laptop", path: ["name", "tags"] } }
                ],
                filter: [
                    { range: { path: "price", gte: 100000, lte: 30000000 } }
                ],
                should: [
                    { text: { query: "gaming", path: "name", score: { boost: { value: 3 } } } }
                ]
            }
        }
    },
    {
        $project: {
            name: 1,
            price: 1,
            score: { $meta: "searchScore" }
        }
    }
]);

// 5. Faceted search ($searchMeta): Count matching products per category
db.products.aggregate([
    {
        $searchMeta: {
            index: "products_search_idx",
            facet: {
                operator: {
                    range: { path: "price", gte: 1000 }
                },
                facets: {
                    categoriesFacet: {
                        type: "string",
                        path: "category",
                        numBuckets: 10
                    }
                }
            }
        }
    }
]);
