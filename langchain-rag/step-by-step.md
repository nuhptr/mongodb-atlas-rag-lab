# Step-by-Step: LangChain.js Basics & Real-World RAG App (MVC + MongoDB Atlas)

## Arsitektur MVC (`langchain-rag/`)

Setiap file sengaja dijaga **di bawah 100 baris** dan dipisahkan dengan pola **MVC + SOLID** agar mudah dibaca:

```text
langchain-rag/
├── models/
│   ├── rag.model.ts          # Interface domain (IKnowledgeDoc, IRagAnswer, IRagService)
│   ├── knowledge.data.ts     # Dataset dokumen PZN Store & troubleshooting Atlas
│   └── ai.factory.ts         # Loader .env & factory model/embeddings Gemini
├── services/
│   ├── vector.repository.ts  # Akses MongoDBAtlasVectorSearch (ingest & search)
│   └── rag.service.ts        # Chain LangChain LCEL + prompt anti-halusinasi
├── controllers/
│   ├── basics.controller.ts  # Demo LCEL, Zod structured output, & embeddings
│   ├── ingest.controller.ts  # Chunking dokumen + simpan ke VectorRepository
│   └── rag.controller.ts     # Mengatur alur pertanyaan antara RagService & RagView
├── views/
│   └── rag.view.ts           # Formatting output CLI (jawaban + sitasi sumber)
├── basics.ts                 # Entry point `bun run rag:basics`
├── ingest.ts                 # Entry point `bun run rag:ingest`
└── main.ts                   # Entry point `bun run rag:app`
```

---

## Prasyarat

- **MongoDB Atlas Tier**: M0 (Free Tier) — Vector Search gratis di M0.
- **Google AI Studio API Key (Gratis)**:
  1. Buka [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) -> klik **Create API key**.
  2. Tambahkan ke `.env` di root repo:
     ```env
     GOOGLE_API_KEY=AIzaSy...KEY_KAMU...
     ```
- Pastikan dependencies sudah terpasang: `bun install`.

---

## 1. Jalankan Basic-Basic LangChain.js

Lihat [controllers/basics.controller.ts](./controllers/basics.controller.ts) lalu jalankan:

```bash
bun run rag:basics
```

Mencakup 3 konsep inti LangChain.js:
1. **LCEL Chain**: `prompt.pipe(model).pipe(new StringOutputParser())`
2. **Structured Output (Zod)**: Mengubah teks bebas menjadi objek TypeScript bertipe ketat
3. **Embeddings & Cosine Similarity**: Mengukur kedekatan makna antar kalimat secara matematis

---

## 2. Ingest Knowledge Base ke MongoDB Atlas

Lihat [models/knowledge.data.ts](./models/knowledge.data.ts) & [controllers/ingest.controller.ts](./controllers/ingest.controller.ts), lalu jalankan:

```bash
bun run rag:ingest
```

Dokumen akan dipecah menjadi chunks (`chunkSize: 380`, `chunkOverlap: 60`), diubah menjadi vektor 768-dimensi (`gemini-embedding-001`), dan disimpan ke collection `rag_documents`.

---

## 3. Buat Vector Search Index di MongoDB Atlas UI

1. Buka cluster-mu di **MongoDB Atlas** -> tab **Atlas Search** (atau **Search & Vector Search**).
2. Klik **Create Search Index -> JSON Editor -> Atlas Vector Search -> Next**.
3. Pilih database `test`, collection `rag_documents`, nama index: **`rag_vector_idx`**.
4. Tempel JSON berikut:
   ```json
   {
     "fields": [
       { "type": "vector", "path": "embedding", "numDimensions": 768, "similarity": "cosine" },
       { "type": "filter", "path": "category" }
     ]
   }
   ```
5. Klik **Next -> Create Search Index** dan tunggu status menjadi **Active**.

---

## 4. Jalankan Aplikasi Real-World RAG

```bash
# Mode demo (3 pertanyaan otomatis, termasuk uji anti-halusinasi)
bun run rag:app

# Atau ajukan pertanyaan bebas langsung dari CLI:
bun run rag:app "Berapa batas waktu pembayaran Virtual Account?"
bun run rag:app "Kenapa muncul error MongoServerSelectionError di Atlas?"
```

---

## Latihan Mandiri

1. Tambah 1 dokumen baru di [models/knowledge.data.ts](./models/knowledge.data.ts), jalankan `bun run rag:ingest`, lalu tanyakan isinya lewat `bun run rag:app "..."`.
2. Coba ubah tampilan output sitasi di [views/rag.view.ts](./views/rag.view.ts) tanpa menyentuh `RagService` atau `RagController`!
