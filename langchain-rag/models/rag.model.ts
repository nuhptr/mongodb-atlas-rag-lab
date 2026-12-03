/** Configuration contract for Gemini + MongoDB Atlas Vector Search RAG. */
export interface IRagConfig {
    readonly googleApiKey: string
    readonly chatModel: string
    readonly embeddingModel: string
    readonly embeddingDimensions: number
    readonly collectionName: string
    readonly vectorIndexName: string
}

/** Raw knowledge-base document before chunking and embedding. */
export interface IKnowledgeDoc {
    readonly source: string
    readonly category:
        | "policy"
        | "shipping"
        | "warranty"
        | "payment"
        | "technical"
    readonly title: string
    readonly content: string
}

/** Source citation returned alongside a RAG-generated answer. */
export interface IRagCitation {
    readonly source: string
    readonly category: string
    readonly score: number
    readonly snippet: string
}

/** Structured Q&A response returned by the RAG service. */
export interface IRagAnswer {
    readonly question: string
    readonly answer: string
    readonly sources: readonly IRagCitation[]
}

/** Service contract for Retrieval-Augmented Generation (DIP). */
export interface IRagService {
    ask(question: string, topK?: number): Promise<IRagAnswer>
}
