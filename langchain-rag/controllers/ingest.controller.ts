import { Document } from "@langchain/core/documents"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import type { IKnowledgeDoc } from "../models/rag.model"
import type { VectorRepository } from "../services/vector.repository"
import type { RagView } from "../views/rag.view"

/**
 * Controller orchestrating document chunking and vector ingestion into MongoDB Atlas.
 */
export class IngestController {
    private readonly splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 380,
        chunkOverlap: 60,
    })

    constructor(
        private readonly vectorRepo: VectorRepository,
        private readonly view: RagView,
    ) {}

    /** Splits raw knowledge documents into overlapping chunks and stores their embeddings. */
    async run(docs: readonly IKnowledgeDoc[]): Promise<void> {
        const rawDocs = docs.map(
            (item) =>
                new Document({
                    pageContent: `${item.title}\n${item.content}`,
                    metadata: {
                        source: item.source,
                        category: item.category,
                        title: item.title,
                    },
                }),
        )

        const chunks = await this.splitter.splitDocuments(rawDocs)
        const saved = await this.vectorRepo.replaceDocuments(chunks)

        this.view.renderIngestSummary(rawDocs.length, saved)
    }
}
