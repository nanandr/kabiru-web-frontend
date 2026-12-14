"use client";

import { ArrowLeft, ArrowRight, Play } from "lucide-react";

import { Button } from "@/components/ui/Button";

import type { SandboxActionsProps } from "@/types/practiceStudyCase";

export default function SandboxActions({ isRunning, isSubmitted, isLastQuestion, hasPrevQuestion, onRun, onPrev, onNext, onSubmit }: SandboxActionsProps) {
  return (
    <div className="mt-[17px] flex flex-wrap justify-end gap-[19px]">
      {/* Button Sebelumnya */}
      {hasPrevQuestion && (
        <Button
          variant="primary-outline"
          leftIcon={<ArrowLeft size={16} />}
          disabled={isRunning || isSubmitted}
          onClick={onPrev}
          className="!w-[142px] disabled:!opacity-60"
        >
          Sebelumnya
        </Button>
      )}

      {/* Button Uji Coba */}
      <Button
        variant="primary-outline"
        leftIcon={<Play size={16} fill="currentColor" />}
        disabled={isRunning || isSubmitted}
        onClick={onRun}
        className="!w-[142px] !bg-[#6A7282] !border-[#606876] !text-white !shadow-[0_6px_0_#606876] hover:!bg-[#606876] active:!shadow-[0_2px_0_#606876] disabled:!opacity-60"
      >
        {isRunning ? "Menjalankan..." : "Uji Coba"}
      </Button>

      {/* Button Lanjut Soal / Submit */}
      {isLastQuestion ? (
        <Button
          variant={!isSubmitted && !isRunning ? "primary" : "disabled"}
          disabled={isSubmitted || isRunning}
          onClick={onSubmit}
          className="!w-[141px] !text-white"
        >
          {isSubmitted ? "Terkirim" : "Submit"}
        </Button>
      ) : (
        <Button
          variant={!isSubmitted && !isRunning ? "primary" : "disabled"}
          rightIcon={<ArrowRight size={16} />}
          disabled={isSubmitted || isRunning}
          onClick={onNext}
          className="!w-[148px] !text-white"
        >
          Lanjut Soal
        </Button>
      )}
    </div>
  );
}
