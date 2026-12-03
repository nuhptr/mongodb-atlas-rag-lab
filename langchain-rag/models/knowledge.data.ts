import type { IKnowledgeDoc } from "./rag.model"

/**
 * Sample PZN Store & Atlas knowledge base dataset (SRP: data separated from logic).
 */
export const KNOWLEDGE_DOCS: readonly IKnowledgeDoc[] = [
    {
        source: "policy-return.md",
        category: "policy",
        title: "Kebijakan Retur & Refund PZN Store",
        content:
            "Pelanggan dapat mengajukan retur dalam 14 hari sejak paket diterima. " +
            "Syarat: kondisi asli, segel pabrik utuh (kecuali cacat produksi), dan wajib video unboxing tanpa jeda. " +
            "Refund diproses dalam 3–5 hari kerja ke metode pembayaran awal; ongkir retur ditanggung toko jika cacat/salah kirim.",
    },
    {
        source: "shipping-sla.md",
        category: "shipping",
        title: "Estimasi Pengiriman & SLA Kurir",
        content:
            "Pesanan terverifikasi sebelum 15.00 WIB dikirim di hari yang sama. " +
            "Reguler: Jabodetabek 1–2 hari, Pulau Jawa 2–4 hari, Luar Jawa 4–7 hari kerja. " +
            "Same-Day tersedia untuk Jabodetabek (checkout sebelum 13.00 WIB, maks. 7 kg).",
    },
    {
        source: "warranty-electronics.md",
        category: "warranty",
        title: "Garansi Resmi Produk Elektronik",
        content:
            "Laptop dan smartphone bergaransi resmi 1 tahun (2 tahun khusus seri gaming seperti Acer Predator). " +
            "Mencakup kerusakan hardware bawaan pabrik. Tidak berlaku untuk kerusakan cairan (water damage), jatuh, atau modifikasi firmware.",
    },
    {
        source: "payment-methods.md",
        category: "payment",
        title: "Metode Pembayaran & Cicilan 0%",
        content:
            "Tersedia Virtual Account (BCA, Mandiri, BNI, BRI), QRIS, e-wallet (GoPay, OVO, Dana), dan kartu kredit. " +
            "Cicilan 0% tenor 3/6/12 bulan untuk transaksi minimal Rp 1.000.000. Batas bayar Virtual Account adalah 24 jam.",
    },
    {
        source: "atlas-troubleshooting.md",
        category: "technical",
        title: "Troubleshooting Koneksi MongoDB Atlas",
        content:
            "Jika muncul MongoServerSelectionError, tambahkan IP publik di Atlas -> Security -> Network Access. " +
            "Jika muncul bad auth, periksa username/password di Database Access. " +
            "Pastikan numDimensions index Vector Search = 768 agar cocok dengan gemini-embedding-001.",
    },
]
