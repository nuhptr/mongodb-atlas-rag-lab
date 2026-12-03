// ============================================================================
// MongoDB Vector Search ($vectorSearch) for Semantic Search & AI / RAG
// ============================================================================
// Prerequisite: MongoDB Atlas cluster OR local Docker image:
//   docker run -p 27017:27017 mongodb/mongodb-atlas-local
// Note: Sample 4-dimensional embeddings are used for readability; production
// models typically output 768, 1024, 1536, or 3072 dimensions.

// 1. Insert knowledge base documents with vector embeddings
db.kb_articles.insertMany([
    {
        _id: "doc-1",
        title: "Indexing Strategies in MongoDB",
        topic: "performance",
        content: "Use the ESR (Equality, Sort, Range) rule when designing compound indexes.",
        embedding: [0.92, 0.14, 0.05, 0.31]
    },
    {
        _id: "doc-2",
        title: "Multi-Document ACID Transactions",
        topic: "reliability",
        content: "Transactions guarantee atomicity across multiple collections in a replica set.",
        embedding: [0.18, 0.88, 0.12, 0.44]
    },
    {
        _id: "doc-3",
        title: "Building RAG Apps with Vector Search",
        topic: "ai",
        content: "Store document embeddings and retrieve semantically similar context via $vectorSearch.",
        embedding: [0.11, 0.25, 0.95, 0.72]
    },
    {
        _id: "doc-4",
        title: "Schema Design Patterns for Scale",
        topic: "modeling",
        content: "Apply Subset, Bucket, and Computed patterns to optimize working set memory.",
        embedding: [0.78, 0.30, 0.18, 0.22]
    }
]);

// 2. Create a Vector Search index (cosine similarity + pre-filter field)
db.kb_articles.createSearchIndex(
    "kb_vector_idx",
    "vectorSearch",
    {
        fields: [
            {
                type: "vector",
                path: "embedding",
                numDimensions: 4,
                similarity: "cosine" // options: "cosine" | "euclidean" | "dotProduct"
            },
            {
                type: "filter",
                path: "topic"
            }
        ]
    }
);

// 3. Approximate Nearest Neighbor (ANN) semantic search with $vectorSearch
// Simulated query embedding for: "How do I build a RAG chatbot with embeddings?"
const queryVector = [0.12, 0.22, 0.94, 0.70];

db.kb_articles.aggregate([
    {
        $vectorSearch: {
            index: "kb_vector_idx",
            path: "embedding",
            queryVector: queryVector,
            numCandidates: 20, // HNSW candidate pool size (recommended: 10x–20x limit)
            limit: 3
        }
    },
    {
        $project: {
            title: 1,
            topic: 1,
            content: 1,
            similarityScore: { $meta: "vectorSearchScore" }
        }
    }
]);

// 4. Pre-filtered Vector Search (restrict semantic search by metadata field)
db.kb_articles.aggregate([
    {
        $vectorSearch: {
            index: "kb_vector_idx",
            path: "embedding",
            queryVector: queryVector,
            filter: {
                topic: { $in: ["ai", "performance"] }
            },
            numCandidates: 20,
            limit: 2
        }
    },
    {
        $project: {
            title: 1,
            topic: 1,
            similarityScore: { $meta: "vectorSearchScore" }
        }
    }
]);

// 5. Exact Nearest Neighbor (ENN) search for small datasets or recall benchmarking
db.kb_articles.aggregate([
    {
        $vectorSearch: {
            index: "kb_vector_idx",
            path: "embedding",
            queryVector: queryVector,
            exact: true,
            limit: 2
        }
    },
    {
        $project: {
            title: 1,
            similarityScore: { $meta: "vectorSearchScore" }
        }
    }
]);
