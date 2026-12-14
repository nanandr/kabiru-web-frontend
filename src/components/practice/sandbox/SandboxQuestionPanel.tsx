"use client";

import SandboxSteps from "./SandboxSteps";

import type { SandboxQuestionPanelProps } from "@/types/practiceStudyCase";

export default function SandboxQuestionPanel({
  questions,
  activeIndex,
  onStepChange,
  disabled = false,
  completedQuestionIds,
  actualOutput,
  hasTested = false,
  isPassed = false,
  testCaseResults,
}: SandboxQuestionPanelProps) {
  const activeQuestion = questions[activeIndex];

  if (!activeQuestion) {
    return null;
  }

  const completedCount = completedQuestionIds?.size ?? 0;

  return (
    <aside className="h-auto w-full flex-none rounded-lg border border-[#A1A1A1] bg-[rgba(113,113,122,0.15)] px-5 pb-6 pt-5 lg:h-[476px] lg:w-[331px] lg:overflow-y-auto">
      {/* Navigasi Soal */}
      <SandboxSteps questions={questions} activeIndex={activeIndex} onStepChange={onStepChange} disabled={disabled} completedQuestionIds={completedQuestionIds} />

      {/* Label Soal & Progres */}
      <div className="mb-2 mt-5 flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#277BC0]">
          SOAL {activeIndex + 1} / {questions.length}
        </p>

        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#3A3F48]">
          {completedCount}/{questions.length} Selesai
        </span>
      </div>

      {/* Judul Soal */}
      <h2 className="mb-5 text-xl font-semibold leading-snug text-[#3A3F48]">{activeQuestion.title}</h2>

      {/* Deskripsi */}
      <h3 className="mb-1.5 text-sm font-semibold text-[#3A3F48]">Deskripsi Soal</h3>

      <p className="mb-5 text-sm leading-relaxed text-[#3A3F48]">{activeQuestion.description}</p>

      {/* Output yang Diharapkan & Uji Coba */}
      {activeQuestion.testCases && activeQuestion.testCases.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#3A3F48]">Uji Coba ({activeQuestion.testCases.length} Kasus)</h3>

            {hasTested ? (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  isPassed ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEE2E2] text-[#991B1B]"
                }`}
              >
                {isPassed ? "Semua Sesuai" : "Belum Sesuai"}
              </span>
            ) : (
              <span className="rounded-full bg-[#E4E4E7] px-2 py-0.5 text-[11px] font-medium text-[#52525B]">Belum Diuji</span>
            )}
          </div>

          {activeQuestion.testCases.map((tc) => {
            const res = testCaseResults?.find((item) => item.id === tc.id);
            return (
              <div key={tc.id} className="rounded-lg border border-[#D4D4D8] bg-white p-3 text-xs text-[#3A3F48]">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#277BC0]">{tc.label}</span>
                  {res && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        res.passed ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEE2E2] text-[#991B1B]"
                      }`}
                    >
                      {res.passed ? "Sesuai" : "Salah"}
                    </span>
                  )}
                </div>

                <p className="mb-1 text-[11px] font-medium text-[#52525B]">Input:</p>
                <pre className="mb-2 overflow-x-auto whitespace-pre-wrap break-words rounded bg-[#F4F4F5] px-2 py-1 font-mono text-[11px]">{tc.inputDisplay}</pre>

                <p className="mb-1 text-[11px] font-medium text-[#52525B]">Output yang Diharapkan:</p>
                <pre className="mb-2 overflow-x-auto whitespace-pre-wrap break-words rounded bg-[#F4F4F5] px-2 py-1 font-mono text-[11px]">{tc.expectedOutput}</pre>

                {res && (
                  <>
                    <p className="mb-1 text-[11px] font-medium text-[#52525B]">Output Uji Coba:</p>
                    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded bg-[#F4F4F5] px-2 py-1 font-mono text-[11px]">
                      {res.error ? `Error: ${res.error}` : res.actualOutput || "(Tidak ada output)"}
                    </pre>
                  </>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Output yang Diharapkan */}
          <h3 className="mb-1.5 text-sm font-semibold text-[#3A3F48]">Output yang Diharapkan</h3>

          <pre className="mb-5 overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-white p-3.5 font-sans text-sm leading-relaxed text-[#3A3F48]">
            {activeQuestion.expectedOutput}
          </pre>

          {/* Output Uji Coba */}
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#3A3F48]">Output Uji Coba</h3>

            {hasTested ? (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  isPassed ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEE2E2] text-[#991B1B]"
                }`}
              >
                {isPassed ? "Sesuai" : "Belum Sesuai"}
              </span>
            ) : (
              <span className="rounded-full bg-[#E4E4E7] px-2 py-0.5 text-[11px] font-medium text-[#52525B]">Belum Diuji</span>
            )}
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-[#D4D4D8] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#3A3F48]">
            {hasTested
              ? actualOutput && actualOutput.length > 0
                ? actualOutput
                : "(Tidak ada output)"
              : "Belum ada output uji coba. Klik 'Uji Coba' untuk menjalankan kode."}
          </pre>
        </>
      )}
    </aside>
  );
}
