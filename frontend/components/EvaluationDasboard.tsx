"use client";

import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Download,
  Table as TableIcon,
} from "lucide-react";
import {
  CLASSIFICATION_REPORT_ROWS,
  CONFUSION_MATRIX,
  RAW_CSV_REPORT,
} from "@/lib/sentios-data";

type ReportViewMode = "table" | "matrix" | "csv";

export default function EvaluationDashboard() {
  const [viewMode, setViewMode] = useState<ReportViewMode>("table");
  const [selectedClass, setSelectedClass] = useState<
    "Positif" | "Negatif" | null
  >(null);
  const [csvCopied, setCsvCopied] = useState(false);

  const handleToggleClass = (label: string) => {
    if (label === "Positif" || label === "Negatif") {
      setSelectedClass((prev) => (prev === label ? null : label));
    }
  };

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard.writeText(RAW_CSV_REPORT);
      setCsvCopied(true);
      setTimeout(() => setCsvCopied(false), 1500);
    } catch {
      setCsvCopied(true);
      setTimeout(() => setCsvCopied(false), 1500);
    }
  };

  const handleDownloadCsv = () => {
    const blob = new Blob([RAW_CSV_REPORT], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "xlm_roberta_report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Intro Banner */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border-2 border-[#181445] rounded-md p-4 lg:p-6 y2k-window-shadow">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#006A61]">
            MODUL_02 // CLASSIFICATION REPORT (DATA TEST)
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] font-bold tracking-[-0.25px] text-[#181445] text-balance">
            Evaluasi Model XLM-RoBERTa
          </h1>
          <p className="font-body text-[14px] leading-[20px] text-[#464554] text-pretty max-w-prose">
            Ringkasan metrik Precision, Recall, F1-Score, dan Support dari hasil
            pengujian data test (7.633 sampel) untuk klasifikasi sentimen
            Positif dan Negatif.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="px-4 py-2 rounded border-2 border-[#181445] bg-[#EFEBFF] text-right">
            <span className="block font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
              ARSITEKTUR MODEL
            </span>
            <span className="font-label text-[14px] leading-[20px] font-bold tracking-[0.2px] text-[#2A14B4]">
              XLM-RoBERTa (Test Set)
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Metric Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <article className="y2k-window-shadow h-full rounded-md border-2 border-[#181445] bg-white p-4 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1">
            <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
              F1-SCORE (MACRO)
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#86F2E4] text-[#006F66] border border-[#181445] font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] whitespace-nowrap shrink-0">
              OPTIMAL
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[32px] leading-[36px] lg:text-[44px] lg:leading-[48px] font-bold tracking-[-0.5px] lg:tracking-[-1px] text-[#2A14B4] tabular-nums">
              0.93
            </span>
            <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#006A61] tabular-nums">
              (93.0%)
            </span>
          </div>
        </article>

        <article className="y2k-window-shadow h-full rounded-md border-2 border-[#181445] bg-white p-4 flex flex-col justify-between gap-2">
          <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
            ACCURACY
          </span>
          <div className="flex items-center gap-1">
            <span className="font-mono text-[32px] leading-[36px] lg:text-[44px] lg:leading-[48px] font-bold tracking-[-0.5px] lg:tracking-[-1px] text-[#181445] tabular-nums">
              93.0%
            </span>
          </div>
        </article>

        <article className="y2k-window-shadow h-full rounded-md border-2 border-[#181445] bg-white p-4 flex flex-col justify-between gap-2">
          <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
            MACRO PRECISION
          </span>
          <div className="flex items-center gap-1">
            <span className="font-mono text-[32px] leading-[36px] lg:text-[44px] lg:leading-[48px] font-bold tracking-[-0.5px] lg:tracking-[-1px] text-[#181445] tabular-nums">
              0.93
            </span>
          </div>
        </article>

        <article className="y2k-window-shadow h-full rounded-md border-2 border-[#181445] bg-white p-4 flex flex-col justify-between gap-2">
          <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
            TOTAL SUPPORT
          </span>
          <div className="flex items-center gap-1">
            <span className="font-mono text-[32px] leading-[36px] lg:text-[44px] lg:leading-[48px] font-bold tracking-[-0.5px] lg:tracking-[-1px] text-[#181445] tabular-nums">
              7.633
            </span>
          </div>
        </article>
      </section>

      {/* 2-Column OS Windows Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (7 cols): Classification Report Table from CSV */}
        <section className="lg:col-span-7">
          <article className="y2k-window-shadow rounded-md border-2 border-[#181445] bg-white overflow-hidden flex flex-col">
            <header className="flex items-center justify-between gap-2 px-4 py-2 bg-[#006A61] text-white border-b-2 border-[#181445]">
              <div className="flex items-center gap-2 min-w-0">
                <TableIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="font-label text-[14px] leading-[20px] font-bold tracking-[0.2px] truncate">
                  XLM_ROBERTA_REPORT.CSV
                </h2>
              </div>
              <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] whitespace-nowrap shrink-0">
                DATA TEST
              </span>
            </header>

            <div className="p-4 lg:p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                    CLASSIFICATION REPORT — 2 KELAS SENTIMEN
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    role="tablist"
                    aria-label="Mode tampilan laporan"
                    className="inline-flex items-center gap-1 p-0.5 rounded border-2 border-[#181445] bg-[#EFEBFF]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "table"}
                      onClick={() => setViewMode("table")}
                      className={`px-2 py-0.5 rounded-sm font-label text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === "table"
                          ? "bg-[#006A61] text-white border border-[#181445]"
                          : "text-[#181445] hover:bg-[#E9E5FF]"
                      }`}
                    >
                      Tabel
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "matrix"}
                      onClick={() => setViewMode("matrix")}
                      className={`px-2 py-0.5 rounded-sm font-label text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === "matrix"
                          ? "bg-[#006A61] text-white border border-[#181445]"
                          : "text-[#181445] hover:bg-[#E9E5FF]"
                      }`}
                    >
                      Matrix
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "csv"}
                      onClick={() => setViewMode("csv")}
                      className={`px-2 py-0.5 rounded-sm font-label text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === "csv"
                          ? "bg-[#006A61] text-white border border-[#181445]"
                          : "text-[#181445] hover:bg-[#E9E5FF]"
                      }`}
                    >
                      Raw CSV
                    </button>
                  </div>
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#006A61] tabular-nums whitespace-nowrap shrink-0">
                    N = 7.633 SAMPEL
                  </span>
                </div>
              </div>

              {viewMode === "table" && (
                <div className="rounded border-2 border-[#181445] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#EFEBFF] border-b-2 border-[#181445]">
                      <tr>
                        <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445]">
                          KELAS / METRIK
                        </th>
                        <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] text-right">
                          PRECISION
                        </th>
                        <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] text-right">
                          RECALL
                        </th>
                        <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] text-right">
                          F1-SCORE
                        </th>
                        <th className="px-4 py-2 font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] text-right">
                          SUPPORT
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C7C4D7] font-label text-[12px] leading-[16px] tabular-nums">
                      {CLASSIFICATION_REPORT_ROWS.map((row) => {
                        const isSummary = row.type === "summary";
                        const isPos = row.label === "Positif";
                        const isNeg = row.label === "Negatif";
                        const isSelected = selectedClass === row.label;

                        let labelClass = "text-[#181445]";
                        if (isPos) labelClass = "text-[#006A61] font-bold";
                        if (isNeg) labelClass = "text-[#BA1A1A] font-bold";

                        return (
                          <tr
                            key={row.label}
                            onClick={() => handleToggleClass(row.label)}
                            className={`transition-colors ${
                              isSummary
                                ? "bg-[#F6F2FF] font-bold"
                                : isSelected
                                  ? "bg-[#E9E5FF] cursor-pointer"
                                  : "hover:bg-[#F6F2FF] cursor-pointer"
                            }`}
                          >
                            <td className={`px-4 py-2.5 ${labelClass}`}>
                              {row.label}
                            </td>
                            <td className="px-4 py-2.5 text-right text-[#181445]">
                              {row.precision}
                            </td>
                            <td className="px-4 py-2.5 text-right text-[#181445]">
                              {row.recall}
                            </td>
                            <td className="px-4 py-2.5 text-right font-bold text-[#181445]">
                              {row.f1_score}
                            </td>
                            <td className="px-4 py-2.5 text-right text-[#181445]">
                              {row.support.toLocaleString("id-ID")}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {viewMode === "matrix" && (
                <div className="rounded border-2 border-[#181445] bg-[#F6F2FF] p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between font-label text-[12px] font-bold text-[#464554]">
                    <span>
                      CONFUSION MATRIX (ESTIMASI DARI SUPPORT &amp; RECALL)
                    </span>
                    <span className="tabular-nums text-[#181445]">
                      AKURASI: 7.065 / 7.633
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-label text-[12px]">
                    <div />
                    <div className="text-center font-bold text-[#006A61] py-1 bg-[#EFEBFF] rounded border border-[#181445]">
                      Pred: Positif
                    </div>
                    <div className="text-center font-bold text-[#BA1A1A] py-1 bg-[#EFEBFF] rounded border border-[#181445]">
                      Pred: Negatif
                    </div>

                    <div className="flex items-center justify-center font-bold text-[#006A61] px-2 bg-[#EFEBFF] rounded border border-[#181445]">
                      Aktual: Positif
                    </div>
                    <div className="p-3 rounded border-2 border-[#181445] bg-[#86F2E4] text-[#006F66] text-center">
                      <span className="block text-[11px] font-bold">
                        TRUE POSITIF
                      </span>
                      <span className="font-mono text-[20px] font-bold tabular-nums">
                        {CONFUSION_MATRIX.tpPositif.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="p-3 rounded border-2 border-[#181445] bg-white text-[#464554] text-center">
                      <span className="block text-[11px] font-bold">
                        FALSE NEGATIF
                      </span>
                      <span className="font-mono text-[20px] font-bold tabular-nums">
                        {CONFUSION_MATRIX.fnPositif.toLocaleString("id-ID")}
                      </span>
                    </div>

                    <div className="flex items-center justify-center font-bold text-[#BA1A1A] px-2 bg-[#EFEBFF] rounded border border-[#181445]">
                      Aktual: Negatif
                    </div>
                    <div className="p-3 rounded border-2 border-[#181445] bg-white text-[#464554] text-center">
                      <span className="block text-[11px] font-bold">
                        FALSE POSITIF
                      </span>
                      <span className="font-mono text-[20px] font-bold tabular-nums">
                        {CONFUSION_MATRIX.fpNegatif.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="p-3 rounded border-2 border-[#181445] bg-[#FFDAD6] text-[#93000A] text-center">
                      <span className="block text-[11px] font-bold">
                        TRUE NEGATIF
                      </span>
                      <span className="font-mono text-[20px] font-bold tabular-nums">
                        {CONFUSION_MATRIX.tnNegatif.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {viewMode === "csv" && (
                <div className="rounded border-2 border-[#181445] bg-[#181445] text-[#E3DFFF] p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#464554] pb-2">
                    <span className="font-mono text-[12px] text-[#86F2E4]">
                      xlm_roberta_report.csv
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyCsv}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#262454] hover:bg-[#312F5F] border border-[#C7C4D7] font-label text-[11px] font-bold text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        {csvCopied ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{csvCopied ? "Tersalin" : "Salin CSV"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadCsv}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#006A61] hover:bg-[#00554E] border border-[#86F2E4] font-label text-[11px] font-bold text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Unduh CSV</span>
                      </button>
                    </div>
                  </div>
                  <pre className="font-mono text-[12px] leading-[20px] overflow-x-auto text-[#F6F2FF]">
                    {RAW_CSV_REPORT}
                  </pre>
                </div>
              )}

              {/* Support Distribution Bar */}
              <div className="flex flex-col gap-1 pt-1">
                <div className="flex items-center justify-between font-label text-[12px] leading-[16px] font-bold tracking-[0.3px]">
                  <span className="text-[#006A61] tabular-nums">
                    Positif: 51.8% (3.954)
                  </span>
                  <span className="text-[#BA1A1A] tabular-nums">
                    Negatif: 48.2% (3.679)
                  </span>
                </div>
                <div className="h-4 w-full rounded-full border-2 border-[#181445] overflow-hidden flex">
                  <div
                    className="h-full bg-[#006A61] border-r-2 border-[#181445]"
                    style={{ width: "51.8%" }}
                    aria-label="Proporsi data positif 51.8%"
                  />
                  <div
                    className="h-full bg-[#BA1A1A]"
                    style={{ width: "48.2%" }}
                    aria-label="Proporsi data negatif 48.2%"
                  />
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* RIGHT COLUMN (5 cols): Per-Class F1 & Recall + Model Notes */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          {/* Window 1: PER_CLASS_METRICS.SYS */}
          <article className="y2k-window-shadow rounded-md border-2 border-[#181445] bg-white overflow-hidden flex flex-col">
            <header className="flex items-center justify-between gap-2 px-4 py-2 bg-[#2A14B4] text-white border-b-2 border-[#181445]">
              <div className="flex items-center gap-2 min-w-0">
                <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="font-label text-[14px] leading-[20px] font-bold tracking-[0.2px] truncate">
                  PER_CLASS_METRICS.SYS
                </h2>
              </div>
              <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] whitespace-nowrap shrink-0">
                XLM-RoBERTa
              </span>
            </header>

            <div className="p-4 lg:p-6 flex flex-col gap-4">
              {/* Y2K Segmented Meter */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                    SKALA F1 SEGMEN
                  </span>
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] tabular-nums">
                    0.93 / 1.00
                  </span>
                </div>
                <div
                  className="grid grid-cols-10 gap-1 p-1 rounded border-2 border-[#181445] bg-[#F6F2FF]"
                  role="img"
                  aria-label="Skala F1 Segmen 9 dari 10 terisi (0.93)"
                >
                  {Array.from({ length: 10 }, (_, idx) => (
                    <div
                      key={idx}
                      title={`Segmen ${(idx + 1) * 10}%`}
                      className={`h-5 rounded-sm border-2 border-[#181445] ${
                        idx < 9 ? "bg-[#006A61]" : "bg-white"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Positif Class Card */}
              <div
                onClick={() => handleToggleClass("Positif")}
                className={`p-4 rounded border-2 border-[#181445] flex flex-col gap-2 cursor-pointer transition-colors ${
                  selectedClass === "Positif"
                    ? "bg-[#E9E5FF] ring-2 ring-[#006A61]"
                    : "bg-[#F6F2FF] hover:bg-[#EFEBFF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#86F2E4] text-[#006F66] border border-[#181445] font-label text-[12px] leading-[16px] font-bold tracking-[0.3px]">
                    POSITIF
                  </span>
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] tabular-nums">
                    F1: 0.93
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-label text-[12px] leading-[16px] tabular-nums">
                  <div>
                    <span className="text-[#464554]">Precision: </span>
                    <span className="text-[#181445] font-bold">0.94</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#464554]">Recall: </span>
                    <span className="text-[#181445] font-bold">0.92</span>
                  </div>
                </div>
                <div className="h-3.5 rounded-full border-2 border-[#181445] bg-[#EFEBFF] overflow-hidden">
                  <div
                    className="h-full bg-[#006A61]"
                    style={{ width: "93%" }}
                  />
                </div>
              </div>

              {/* Negatif Class Card */}
              <div
                onClick={() => handleToggleClass("Negatif")}
                className={`p-4 rounded border-2 border-[#181445] flex flex-col gap-2 cursor-pointer transition-colors ${
                  selectedClass === "Negatif"
                    ? "bg-[#E9E5FF] ring-2 ring-[#BA1A1A]"
                    : "bg-[#F6F2FF] hover:bg-[#EFEBFF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFDAD6] text-[#93000A] border border-[#181445] font-label text-[12px] leading-[16px] font-bold tracking-[0.3px]">
                    NEGATIF
                  </span>
                  <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#181445] tabular-nums">
                    F1: 0.93
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-label text-[12px] leading-[16px] tabular-nums">
                  <div>
                    <span className="text-[#464554]">Precision: </span>
                    <span className="text-[#181445] font-bold">0.91</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#464554]">Recall: </span>
                    <span className="text-[#181445] font-bold">0.94</span>
                  </div>
                </div>
                <div className="h-3.5 rounded-full border-2 border-[#181445] bg-[#EFEBFF] overflow-hidden">
                  <div
                    className="h-full bg-[#BA1A1A]"
                    style={{ width: "93%" }}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Window 2: XLM_ROBERTA_INSIGHT.LOG */}
          <article className="y2k-window-shadow rounded-md border-2 border-[#181445] bg-white overflow-hidden flex flex-col">
            <header className="flex items-center justify-between gap-2 px-4 py-2 bg-[#5C2F00] text-white border-b-2 border-[#181445]">
              <div className="flex items-center gap-2 min-w-0">
                <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="font-label text-[14px] leading-[20px] font-bold tracking-[0.2px] truncate">
                  XLM_ROBERTA_INSIGHT.LOG
                </h2>
              </div>
              <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] whitespace-nowrap shrink-0">
                RINGKASAN
              </span>
            </header>

            <div className="p-4 lg:p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded border-2 border-[#181445] bg-[#F6F2FF]">
                  <span className="block font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                    MACRO AVG
                  </span>
                  <span className="font-headline text-[18px] leading-[24px] font-bold text-[#2A14B4] tabular-nums">
                    0.93
                  </span>
                </div>
                <div className="p-2 rounded border-2 border-[#181445] bg-[#F6F2FF]">
                  <span className="block font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                    WEIGHTED
                  </span>
                  <span className="font-headline text-[18px] leading-[24px] font-bold text-[#006A61] tabular-nums">
                    0.93
                  </span>
                </div>
                <div className="p-2 rounded border-2 border-[#181445] bg-[#F6F2FF]">
                  <span className="block font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                    KELAS
                  </span>
                  <span className="font-headline text-[18px] leading-[24px] font-bold text-[#181445] tabular-nums">
                    2
                  </span>
                </div>
              </div>

              <div className="p-4 rounded border-2 border-[#181445] bg-[#F6F2FF] flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] font-bold tracking-[0.3px] text-[#464554]">
                  ANALISIS PERFORMA XLM-ROBERTA
                </span>
                <p className="font-body text-[14px] leading-[20px] text-[#181445] text-pretty">
                  Model XLM-RoBERTa mencapai F1-Score 0.93 yang identik di kedua
                  kelas. Kelas Negatif unggul di Recall (0.94), sedangkan kelas
                  Positif unggul di Precision (0.94) dengan distribusi data uji
                  yang seimbang.
                </p>
              </div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
