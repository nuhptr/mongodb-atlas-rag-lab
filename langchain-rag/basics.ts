import { BasicsController } from "./controllers/basics.controller"
import {
    createChatModel,
    createEmbeddingsModel,
    loadRagConfig,
} from "./models/ai.factory"

/** Entry point for `bun run rag:basics`. */
const config = loadRagConfig()
const controller = new BasicsController(
    createChatModel(config, 0.2),
    createEmbeddingsModel(config),
)

controller.run().catch((error: unknown) => {
    console.error("LangChain basics failed:", error)
    process.exit(1)
})
