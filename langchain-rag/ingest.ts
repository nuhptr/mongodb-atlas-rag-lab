import { withDatabase } from "@setup/atlas-connection"
import { IngestController } from "./controllers/ingest.controller"
import { createEmbeddingsModel, loadRagConfig } from "./models/ai.factory"
import { KNOWLEDGE_DOCS } from "./models/knowledge.data"
import { VectorRepository } from "./services/vector.repository"
import { RagView } from "./views/rag.view"

/** Entry point for `bun run rag:ingest`. */
const config = loadRagConfig()

withDatabase(async (db) => {
    const vectorRepo = new VectorRepository(
        db.collection(config.collectionName),
        createEmbeddingsModel(config),
        config.vectorIndexName,
    )

    const controller = new IngestController(vectorRepo, new RagView())
    await controller.run(KNOWLEDGE_DOCS)
}).catch((error: unknown) => {
    console.error("RAG ingestion failed:", error)
    process.exit(1)
})
