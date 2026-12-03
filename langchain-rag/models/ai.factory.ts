import {
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai"
import type { IRagConfig } from "./rag.model"

/** Loads and validates Google Gemini & RAG configuration from `.env`. */
export function loadRagConfig(
    env: Record<string, string | undefined> = process.env,
): IRagConfig {
    const googleApiKey = env.GOOGLE_API_KEY?.trim()

    if (!googleApiKey || googleApiKey.includes("<your-google-ai-studio-key>")) {
        throw new Error(
            "GOOGLE_API_KEY missing. Get a free key at https://aistudio.google.com/apikey and add it to `.env` (see langchain-rag/step-by-step.md).",
        )
    }

    return {
        googleApiKey,
        chatModel: env.GEMINI_CHAT_MODEL?.trim() || "gemini-2.5-flash",
        embeddingModel:
            env.GEMINI_EMBEDDING_MODEL?.trim() || "gemini-embedding-001",
        embeddingDimensions: 768,
        collectionName: "rag_documents",
        vectorIndexName: "rag_vector_idx",
    }
}

/** Creates a configured Gemini chat model. */
export function createChatModel(
    config: IRagConfig,
    temperature = 0.2,
): ChatGoogleGenerativeAI {
    return new ChatGoogleGenerativeAI({
        apiKey: config.googleApiKey,
        model: config.chatModel,
        temperature,
    })
}

/** Creates a configured 768-dimensional Gemini embeddings model. */
export function createEmbeddingsModel(
    config: IRagConfig,
): GoogleGenerativeAIEmbeddings {
    return new GoogleGenerativeAIEmbeddings({
        apiKey: config.googleApiKey,
        model: config.embeddingModel,
        outputDimensionality: config.embeddingDimensions,
    })
}
