import type { IRagAnswer } from "../models/rag.model"

/**
 * CLI View responsible purely for formatting RAG output (SRP).
 */
export class RagView {
    /** Renders ingestion progress summary. */
    renderIngestSummary(docCount: number, chunkCount: number): void {
        console.log(
            `Split ${docCount} documents into ${chunkCount} overlapping chunks.`,
        )
        console.log(`Stored ${chunkCount} embedded chunks into MongoDB Atlas.`)
    }

    /** Renders a RAG question, grounded answer, and retrieved citations. */
    renderAnswer(result: IRagAnswer): void {
        console.log(
            "\n========================================================",
        )
        console.log("Q:", result.question)
        console.log("========================================================")
        console.log("\nA:", result.answer)
        console.log("\nSources:")
        for (const src of result.sources) {
            console.log(
                `  - ${src.source} (${src.category}, score=${src.score}): ${src.snippet}`,
            )
        }
    }
}
