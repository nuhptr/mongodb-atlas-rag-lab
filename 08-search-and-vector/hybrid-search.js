// ============================================================================
// Hybrid Search: Combining Vector Search + Full-Text Search (RRF / $rankFusion)
// ============================================================================
// Prerequisite: MongoDB 8.0+ Atlas / mongodb-atlas-local with both:
//   - "kb_vector_idx" (vectorSearch index on kb_articles.embedding)
//   - "kb_text_idx"   (search index on kb_articles.title & content)

// 1. Create companion Atlas Search text index on kb_articles
db.kb_articles.createSearchIndex(
    "kb_text_idx",
    "search",
    {
        mappings: {
            dynamic: false,
            fields: {
                title: { type: "string" },
                content: { type: "string" }
            }
        }
    }
);

// 2. Hybrid Search using $rankFusion (MongoDB 8.0+ native Reciprocal Rank Fusion)
// Combines semantic similarity ($vectorSearch) with keyword relevance ($search).
const hybridQueryVector = [0.85, 0.18, 0.10, 0.30];

db.kb_articles.aggregate([
    {
        $rankFusion: {
            input: {
                pipelines: {
                    vectorPipeline: [
                        {
                            $vectorSearch: {
                                index: "kb_vector_idx",
                                path: "embedding",
                                queryVector: hybridQueryVector,
                                numCandidates: 20,
                                limit: 5
                            }
                        }
                    ],
                    fullTextPipeline: [
                        {
                            $search: {
                                index: "kb_text_idx",
                                text: {
                                    query: "ESR compound index",
                                    path: ["title", "content"]
                                }
                            }
                        },
                        { $limit: 5 }
                    ]
                }
            },
            combination: {
                weights: {
                    vectorPipeline: 0.6,
                    fullTextPipeline: 0.4
                }
            },
            scoreDetails: true
        }
    },
    {
        $project: {
            title: 1,
            topic: 1,
            scoreDetails: { $meta: "scoreDetails" }
        }
    }
]);
