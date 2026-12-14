import type { PracticeStudyCaseResult } from "@/types/practiceStudyCaseResult";

export interface StudyCaseScoreInput {
  template: PracticeStudyCaseResult;
  totalQuestions: number;
  completedCount: number;
  wrongAttemptsByQuestion: Record<string, number>;
}

const SCORE_TIERS = [
  { minScore: 85, level: "Expert", rating: "Excellent" },
  { minScore: 70, level: "Intermediate", rating: "Good" },
  { minScore: 50, level: "Developing", rating: "Fair" },
  { minScore: 0, level: "Beginner", rating: "Needs Practice" },
] as const;

export function calculateStudyCaseScore(totalQuestions: number, completedCount: number): number {
  if (totalQuestions <= 0) return 0;
  return Math.round((completedCount / totalQuestions) * 100);
}

export function buildStudyCaseResult({ template, totalQuestions, completedCount, wrongAttemptsByQuestion }: StudyCaseScoreInput): PracticeStudyCaseResult {
  const score = calculateStudyCaseScore(totalQuestions, completedCount);
  const totalWrongAttempts = Object.values(wrongAttemptsByQuestion).reduce((sum, count) => sum + count, 0);

  const tier = SCORE_TIERS.find((item) => score >= item.minScore) ?? SCORE_TIERS[SCORE_TIERS.length - 1];

  const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

  const criteria = template.criteria.map((criterion) => {
    switch (criterion.id) {
      case "functionality":
        return { ...criterion, score };
      case "logic":
        return { ...criterion, score: clamp(score - Math.min(20, totalWrongAttempts * 2)) };
      case "syntax":
        return { ...criterion, score: completedCount > 0 ? clamp(100 - Math.min(35, totalWrongAttempts * 3)) : 0 };
      case "code-style":
        return { ...criterion, score: completedCount > 0 ? clamp(score * 0.9 + 10) : 0 };
      case "documentation":
        return { ...criterion, score: completedCount > 0 ? clamp(score * 0.8 + 10) : 0 };
      case "concept":
        return { ...criterion, score: clamp(score) };
      default:
        return { ...criterion, score };
    }
  });

  const feedback = `${completedCount} dari ${totalQuestions} soal berhasil diselesaikan dengan output yang sesuai (skor ${score}/100). ${template.feedback}`;

  return {
    ...template,
    level: tier.level,
    score,
    rating: tier.rating,
    feedback,
    criteria,
  };
}
