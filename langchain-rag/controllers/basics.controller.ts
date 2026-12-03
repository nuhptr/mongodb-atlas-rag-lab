import { StringOutputParser } from "@langchain/core/output_parsers"
import { ChatPromptTemplate } from "@langchain/core/prompts"
import type {
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai"
import { z } from "zod"

/** Computes cosine similarity between two equal-length vectors. */
function cosineSimilarity(a: number[], b: number[]): number {
    let dot = 0
    let normA = 0
    let normB = 0
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i]
        normA += a[i] * a[i]
        normB += b[i] * b[i]
    }
    return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}

/**
 * Controller demonstrating LangChain.js fundamentals:
 * LCEL chains, Zod structured output, and vector embeddings.
 */
export class BasicsController {
    constructor(
        private readonly model: ChatGoogleGenerativeAI,
        private readonly embeddings: GoogleGenerativeAIEmbeddings,
    ) {}

    /** Runs all 3 LangChain.js basic demonstrations. */
    async run(): Promise<void> {
        // 1. Prompt Template + LCEL (`prompt | model | parser`)
        const prompt = ChatPromptTemplate.fromMessages([
            [
                "system",
                "Jelaskan konsep {topic} dalam 2 kalimat singkat (bahasa Indonesia).",
            ],
            ["human", "Kenapa {topic} penting di {context}?"],
        ])
        const chain = prompt.pipe(this.model).pipe(new StringOutputParser())
        console.log("\n=== 1. LCEL Chain ===")
        console.log(
            await chain.invoke({
                topic: "Vector Search",
                context: "MongoDB Atlas",
            }),
        )

        // 2. Structured Output with Zod
        const ticketSchema = z.object({
            category: z.enum(["billing", "shipping", "technical", "general"]),
            priority: z.enum(["low", "medium", "high"]),
            summary: z.string(),
        })
        const classified = await this.model
            .withStructuredOutput(ticketSchema)
            .invoke(
                "Paket laptop saya sudah 5 hari tertahan di gudang transit!",
            )
        console.log("\n=== 2. Structured Output (Zod) ===")
        console.log(classified)

        // 3. Embeddings & Cosine Similarity
        const [v1, v2, v3] = await this.embeddings.embedDocuments([
            "Cara mengembalikan barang rusak",
            "Prosedur retur dan refund produk cacat",
            "Resep nasi goreng kampung",
        ])
        console.log("\n=== 3. Embeddings & Similarity ===")
        console.log("Dimensions:", v1.length)
        console.log("retur vs refund:", cosineSimilarity(v1, v2).toFixed(4))
        console.log(
            "retur vs nasi goreng:",
            cosineSimilarity(v1, v3).toFixed(4),
        )
    }
}
