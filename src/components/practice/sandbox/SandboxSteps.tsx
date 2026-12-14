"use client";

import { useRef } from "react";

import { LessonButton } from "@/components/ui/LessonButton";

import type { SandboxStepsProps } from "@/types/practiceStudyCase";

export default function SandboxSteps({ questions, activeIndex, onStepChange, disabled = false, completedQuestionIds }: SandboxStepsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-5 gap-4 items-start border-b border-[#A1A1A1] px-1 pb-2"
    >
      {questions.map((question, index) => {
        const isActive = activeIndex === index;
        const isCompleted = completedQuestionIds?.has(question.id) ?? false;

        const topColor = isActive ? "#277BC0" : isCompleted ? "#28A745" : "#8B909A";
        const sideColor = isActive ? "#1D5A93" : isCompleted ? "#1E7E34" : "#636A7B";

        return (
          <div
            key={question.id}
            className="shrink-0"
          >
            <LessonButton
              status={disabled ? "locked" : isActive ? "current" : "done"}
              number={index + 1}
              size={47.7}
              onClick={() => onStepChange(index)}
              ariaLabel={`Buka soal ${index + 1}: ${question.title}`}
              topColor={topColor}
              sideColor={sideColor}
              icon={<span className="text-[14px] font-extrabold text-white">{index + 1}</span>}
            />
          </div>
        );
      })}
    </div>
  );
}
