import { withDatabase } from "@setup/atlas-connection"

/** Knowledge base article document with 4-dimensional sample embedding for Vector Search. */
interface IKnowledgeArticle {
    _id: string
    title: string
    topic: string
    content: string
    embedding: number[]
}

/**
 * Module 08: MongoDB Atlas Search & Vector Search in TypeScript.
 * Seeds sample `kb_articles` documents and demonstrates `$vectorSearch` when `kb_vector_idx` is configured in Atlas.
 */
async function runSearchAndVectorExercise(): Promise<void> {
    await withDatabase(async (db) => {
        const articles = db.collection<IKnowledgeArticle>("kb_articles")

        await articles.bulkWrite([
            {
                updateOne: {
                    filter: { _id: "doc-1" },
                    update: {
                        $set: {
                            title: "Indexing Strategies in MongoDB",
                            topic: "performance",
                            content:
                                "Use the ESR (Equality, Sort, Range) rule when designing compound indexes.",
                            embedding: [0.91, 0.12, 0.08, 0.34],
                        },
                    },
                    upsert: true,
                },
            },
            {
                updateOne: {
                    filter: { _id: "doc-2" },
                    update: {
                        $set: {
                            title: "Multi-Document ACID Transactions",
                            topic: "reliability",
                            content:
                                "Replica sets enable snapshot isolation across multiple collections.",
                            embedding: [0.15, 0.88, 0.22, 0.11],
                        },
                    },
                    upsert: true,
                },
            },
        ])

        console.log(
            "Seeded `kb_articles` collection for Atlas Search & Vector Search.",
        )

        try {
            const results = await articles
                .aggregate([
                    {
                        $vectorSearch: {
                            index: "kb_vector_idx",
                            path: "embedding",
                            queryVector: [0.89, 0.14, 0.1, 0.31],
                            numCandidates: 10,
                            limit: 2,
                        },
                    },
                    {
                        $project: {
                            title: 1,
                            topic: 1,
                            score: { $meta: "vectorSearchScore" },
                        },
                    },
                ])
                .toArray()

            console.log("Vector search results:", results)
        } catch (error: unknown) {
            console.warn(
                "Vector search skipped: create index `kb_vector_idx` in MongoDB Atlas Search first (see app/search-and-vector/step-by-step.md).",
            )
            console.warn(
                "Details:",
                error instanceof Error ? error.message : error,
            )
        }
    })
}

runSearchAndVectorExercise().catch((error: unknown) => {
    console.error("Module 08 failed:", error)
    process.exit(1)
})
