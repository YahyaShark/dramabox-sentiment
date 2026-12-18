export interface ClassificationReportRow {
  label: string;
  precision: string;
  recall: string;
  f1_score: string;
  support: number;
  type: "class" | "summary";
}

export const RAW_CSV_REPORT = [
  "label,precision,recall,f1_score,support,type",
  "Positif,0.94,0.92,0.93,3954,class",
  "Negatif,0.91,0.94,0.93,3679,class",
  "accuracy,-,-,0.93,7633,summary",
  "macro avg,0.93,0.93,0.93,7633,summary",
  "weighted avg,0.93,0.93,0.93,7633,summary",
].join("\n");

export function parseCsvReport(csvText: string): ClassificationReportRow[] {
  const lines = csvText.trim().split("\n");
  const headers = lines[0].split(",").map((h) => h.trim());

  return lines.slice(1).map((line) => {
    const cols = line.split(",");
    const record: Record<string, string> = {};
    headers.forEach((header, idx) => {
      record[header] = cols[idx] ? cols[idx].trim() : "";
    });

    return {
      label: record.label,
      precision: record.precision,
      recall: record.recall,
      f1_score: record.f1_score,
      support: parseInt(record.support, 10) || 0,
      type: record.type === "summary" ? "summary" : "class",
    };
  });
}

export const CLASSIFICATION_REPORT_ROWS = parseCsvReport(RAW_CSV_REPORT);

export const CONFUSION_MATRIX = {
  tpPositif: 3619,
  fnPositif: 335,
  fpNegatif: 233,
  tnNegatif: 3446,
};

export interface SamplePrompt {
  id: string;
  category: string;
  text: string;
}

export const SAMPLE_SENTIMENT_TEXTS: SamplePrompt[] = [
  {
    id: "ecommerce-pos",
    category: "Ulasan Produk",
    text: "Pengiriman super cepat, packing rapi banget pakai bubble wrap tebal, dan kualitas barang sesuai deskripsi. Recommended seller!",
  },
  {
    id: "app-neg",
    category: "Ulasan Aplikasi",
    text: "Setelah update terbaru aplikasinya malah sering force close pas mau checkout, padahal jaringan wifi lancar jaya. Tolong segera diperbaiki.",
  },
  {
    id: "bilingual-pos",
    category: "Media Sosial",
    text: "Pelayanan customer service-nya gercep dan sangat membantu menyelesaikan kendala refund kemarin. Overall experience 10/10!",
  },
  {
    id: "service-neg",
    category: "Layanan Publik",
    text: "Antrean verifikasi lama sekali dan tidak ada kepastian status tiket sejak tiga hari lalu. Sangat mengecewakan.",
  },
];

export const REPORT_SUMMARY_TEXT =
  "XLM-RoBERTa Classification Report — Accuracy: 0.93 | Macro F1: 0.93 | Support: 7.633 (Positif: 3.954, Negatif: 3.679)";
