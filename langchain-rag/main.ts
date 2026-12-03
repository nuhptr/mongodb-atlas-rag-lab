import { withDatabase } from "@setup/atlas-connection"
import { RagController } from "./controllers/rag.controller"
import {
    createChatModel,
    createEmbeddingsModel,
    loadRagConfig,
} from "./models/ai.factory"
import { RagService } from "./services/rag.service"
import { VectorRepository } from "./services/vector.repository"
import { RagView } from "./views/rag.view"

/** Entry point for `bun run rag:app [optional question]`. */
const config = loadRagConfig()
const customQuestion = process.argv.slice(2).join(" ")

withDatabase(async (db) => {
    const vectorRepo = new VectorRepository(
        db.collection(config.collectionName),
        createEmbeddingsModel(config),
        config.vectorIndexName,
    )
    const ragService = new RagService(vectorRepo, createChatModel(config, 0))
    const controller = new RagController(ragService, new RagView())
    await controller.run(customQuestion)
}).catch((error: unknown) => {
    console.error(
        "RAG app failed. Run `bun run rag:ingest` & check `rag_vector_idx` first.",
    )
    console.error("Details:", error instanceof Error ? error.message : error)
    process.exit(1)
})
