import { StringOutputParser } from "@langchain/core/output_parsers"
import { ChatPromptTemplate } from "@langchain/core/prompts"
import type { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import type { IRagAnswer, IRagCitation, IRagService } from "../models/rag.model"
import type { VectorRepository } from "./vector.repository"

const RAG_PROMPT = ChatPromptTemplate.fromMessages([
    [
        "system",
        [
            "Kamu adalah asisten Customer Support PZN Store.",
            "Jawab HANYA berdasarkan KONTEKS berikut secara ringkas dalam bahasa Indonesia dan sebutkan sumber [nama-file].",
            "Jika tidak ada di KONTEKS, jawab: 'Maaf, informasi tersebut tidak tersedia di knowledge base kami.'",
            "",
            "KONTEKS:",
            "{context}",
        ].join("\n"),
    ],
    ["human", "{question}"],
])

/**
 * Business logic service for Retrieval-Augmented Generation using LangChain LCEL.
 */
export class RagService implements IRagService {
    constructor(
        private readonly vectorRepo: VectorRepository,
        private readonly model: ChatGoogleGenerativeAI,
    ) {}

    /** @inheritdoc */
    async ask(question: string, topK = 3): Promise<IRagAnswer> {
        const matches = await this.vectorRepo.search(question, topK)

        const sources: IRagCitation[] = matches.map(([doc, score]) => ({
            source: String(doc.metadata.source ?? "unknown"),
            category: String(doc.metadata.category ?? "general"),
            score: Number(score.toFixed(4)),
            snippet: `${doc.pageContent.slice(0, 120).replace(/\s+/g, " ")}...`,
        }))

        const context =
            matches.length > 0
                ? matches
                      .map(
                          ([doc, s]) =>
                              `[${String(doc.metadata.source)} | ${s.toFixed(3)}]\n${doc.pageContent}`,
                      )
                      .join("\n\n---\n\n")
                : "(Tidak ada dokumen relevan)"

        const chain = RAG_PROMPT.pipe(this.model).pipe(new StringOutputParser())
        const answer = await chain.invoke({ context, question })

        return { question, answer, sources }
    }
}
