import type { IRagService } from "../models/rag.model"
import type { RagView } from "../views/rag.view"

const DEFAULT_QUESTIONS: readonly string[] = [
    "Berapa lama batas waktu retur barang dan bagaimana syarat refund-nya?",
    "Apakah laptop gaming Acer Predator dapat garansi 2 tahun, dan bagaimana kalau kena air?",
    "Apakah PZN Store menjual tiket pesawat ke Bali?",
]

/**
 * Controller handling user queries between `IRagService` and `RagView`.
 */
export class RagController {
    constructor(
        private readonly ragService: IRagService,
        private readonly view: RagView,
    ) {}

    /** Answers a custom CLI question or runs the built-in demo questions. */
    async run(customQuestion?: string): Promise<void> {
        const questions =
            customQuestion && customQuestion.trim().length > 0
                ? [customQuestion.trim()]
                : DEFAULT_QUESTIONS

        for (const question of questions) {
            const result = await this.ragService.ask(question, 3)
            this.view.renderAnswer(result)
        }
    }
}
