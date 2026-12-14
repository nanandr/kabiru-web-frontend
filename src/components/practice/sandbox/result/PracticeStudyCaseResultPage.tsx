"use client";

import { useEffect, useState } from "react";

import ResultFeedbackCard from "./ResultFeedbackCard";
import ResultRadarChart from "./ResultRadarChart";
import ResultMetricList from "./ResultMetricList";
import ResultActions from "./ResultActions";

import { loadStudyCaseResult } from "@/lib/studyCaseStorage";
import type { StoredPracticeStudyCaseResult } from "@/types/practiceStudyCaseResult";
import type { PracticeStudyCaseResultPageProps } from "@/types/practiceStudyCaseResult";

export default function PracticeStudyCaseResultPage({ initialResult }: PracticeStudyCaseResultPageProps) {
  const [stored, setStored] = useState<StoredPracticeStudyCaseResult | null>(null);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const storedResult = loadStudyCaseResult(initialResult.category, initialResult.itemId, initialResult.studySet);
      if (storedResult) setStored(storedResult);
    });
    return () => cancelAnimationFrame(frameId);
  }, [initialResult.category, initialResult.itemId, initialResult.studySet]);

  const result = stored ?? initialResult;

  const reviewHref = `/practice/${result.category}/${result.itemId}${result.studySet ? `#${result.studySet}` : ""}`;

  const isLatihan = Boolean(result.studySet);
  const continueHref = result.nextStudySet
    ? `/practice/${result.category}/${result.itemId}/study-case/${result.nextStudySet}`
    : result.nextMaterialHref ?? "/practice";
  const continueLabel = result.nextStudySet ? "Lanjut Latihan Berikutnya" : "Lanjut Materi Berikutnya";

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-14 pt-[58px] text-center">
      {/* Level */}
      <span className="inline-block min-w-[136px] rounded-[34px] bg-[#E9F2F9] px-5 font-['Sora',sans-serif] text-base font-semibold leading-7 text-[#3674B5]">Level {result.level}</span>

      {/* Nilai Utama */}
      <h1 className="mt-[13px] font-['Encode_Sans',sans-serif] text-[44px] font-extrabold leading-[1.15] text-[#3674B5] md:text-[54px] md:leading-[68px]">{result.score}</h1>

      {/* Predikat */}
      <h2 className="mt-6 font-['Encode_Sans',sans-serif] text-[26px] font-semibold leading-10 text-[#27272A] md:text-[32px]">{result.rating}</h2>

      {/* Feedback */}
      <ResultFeedbackCard feedback={result.feedback} />

      {/* Hasil Penilaian */}
      <section aria-label="Rincian penilaian" className="mx-auto mt-[52px] flex min-h-[325px] w-full max-w-[1229px] flex-col items-center gap-8 lg:flex-row lg:gap-0">
        {/* Radar Chart */}
        <div className="mx-auto flex w-full max-w-[300px] flex-none items-center justify-center lg:ml-[136px] lg:w-[246px] lg:max-w-none">
          <ResultRadarChart criteria={result.criteria} />
        </div>

        {/* Metric List */}
        <div className="w-full lg:ml-auto lg:w-[653px]">
          <ResultMetricList criteria={result.criteria} />
        </div>
      </section>

      {/* Action Buttons */}
      <ResultActions reviewHref={reviewHref} continueHref={continueHref} continueLabel={isLatihan ? continueLabel : undefined} />
    </main>
  );
}
