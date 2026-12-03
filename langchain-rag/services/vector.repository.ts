import type { Document } from "@langchain/core/documents"
import type { EmbeddingsInterface } from "@langchain/core/embeddings"
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb"
import type { Collection } from "mongodb"

/**
 * Repository encapsulating MongoDB Atlas Vector Search persistence & retrieval (SRP).
 */
export class VectorRepository {
    private readonly store: MongoDBAtlasVectorSearch

    constructor(
        private readonly collection: Collection,
        private readonly embeddings: EmbeddingsInterface,
        private readonly indexName: string,
    ) {
        this.store = new MongoDBAtlasVectorSearch(embeddings, {
            collection,
            indexName,
            textKey: "text",
            embeddingKey: "embedding",
        })
    }

    /** Replaces all stored chunks with fresh embeddings (idempotent ingest). */
    async replaceDocuments(chunks: Document[]): Promise<number> {
        await this.collection.deleteMany({})
        await MongoDBAtlasVectorSearch.fromDocuments(chunks, this.embeddings, {
            collection: this.collection,
            indexName: this.indexName,
            textKey: "text",
            embeddingKey: "embedding",
        })
        return chunks.length
    }

    /** Finds top-K semantically similar chunks with cosine similarity scores. */
    async search(query: string, topK = 3): Promise<[Document, number][]> {
        return this.store.similaritySearchWithScore(query, topK)
    }
}
