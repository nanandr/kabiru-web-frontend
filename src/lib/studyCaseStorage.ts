import type { StudyCaseCategory } from "@/types/practiceStudyCase";
import type { StoredPracticeStudyCaseResult } from "@/types/practiceStudyCaseResult";

export interface StudyCaseProgress {
  activeIndex: number;
  codes: Record<string, string>;
  actualOutputsByQuestion: Record<string, string>;
  completedQuestionIds: string[];
  wrongAttemptsByQuestion: Record<string, number>;
  score: number;
  updatedAt: string;
}

interface CompactScoreCookie {
  i: number;
  r: Record<string, boolean>;
  s: number;
}

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function setCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const encodedName = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(encodedName)) {
      return decodeURIComponent(part.slice(encodedName.length));
    }
  }
  return null;
}

function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=; path=/; max-age=0; SameSite=Lax`;
}

// Hapus cookie lama berukuran besar (jawaban/hasil) agar tidak memicu HTTP 431.
function cleanupLegacyStudyCaseCookies(): void {
  if (typeof document === "undefined" || !document.cookie) return;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx === -1) continue;
    const rawName = part.slice(0, eqIdx);
    const decodedName = decodeURIComponent(rawName);
    if (decodedName.startsWith("kabiru_sc_ans_") || decodedName.startsWith("kabiru_sc_result_")) {
      deleteCookie(decodedName);
    }
  }
}

function getProgressKeys(category: StudyCaseCategory, itemId: string, studySet?: string) {
  const suffix = studySet ? `_${studySet}` : "";
  return {
    localKey: `kabiru:practice-study-case-progress:${category}:${itemId}${suffix}`,
    scoreCookie: `kabiru_sc_score_${category}_${itemId}${suffix}`,
  };
}

export function getResultStorageKey(category: StudyCaseCategory, itemId: string, studySet?: string): string {
  return `kabiru:practice-study-case-result:${category}:${itemId}${studySet ? `:${studySet}` : ""}`;
}

export function saveStudyCaseProgress(category: StudyCaseCategory, itemId: string, progress: StudyCaseProgress, studySet?: string): void {
  const { localKey, scoreCookie } = getProgressKeys(category, itemId, studySet);

  try {
    cleanupLegacyStudyCaseCookies();

    // Cookie hanya menyimpan status benar/salah per soal (tanpa kode) dan skor agar ukuran tetap kecil.
    const resultsMap: Record<string, boolean> = {};
    for (const qId of Object.keys(progress.wrongAttemptsByQuestion)) {
      resultsMap[qId] = false;
    }
    for (const qId of progress.completedQuestionIds) {
      resultsMap[qId] = true;
    }

    const compactCookie: CompactScoreCookie = {
      i: progress.activeIndex,
      r: resultsMap,
      s: progress.score,
    };
    setCookie(scoreCookie, JSON.stringify(compactCookie));

    // Kode dan output uji coba hanya disimpan di localStorage (tidak dikirim di header HTTP).
    if (typeof window !== "undefined") {
      window.localStorage.setItem(localKey, JSON.stringify(progress));
    }
  } catch (error) {
    console.error("Gagal menyimpan progres studi kasus:", error);
  }
}

export function loadStudyCaseProgress(category: StudyCaseCategory, itemId: string, studySet?: string): StudyCaseProgress | null {
  const { localKey, scoreCookie } = getProgressKeys(category, itemId, studySet);

  try {
    cleanupLegacyStudyCaseCookies();

    if (typeof window !== "undefined") {
      const localRaw = window.localStorage.getItem(localKey);
      if (localRaw) {
        const parsed = JSON.parse(localRaw) as StudyCaseProgress;
        if (parsed && typeof parsed.activeIndex === "number" && parsed.codes) {
          return parsed;
        }
      }
    }

    const scoreRaw = getCookie(scoreCookie);
    if (!scoreRaw) return null;

    const compact = JSON.parse(scoreRaw) as Partial<CompactScoreCookie> & {
      activeIndex?: number;
      completedQuestionIds?: string[];
      wrongAttemptsByQuestion?: Record<string, number>;
      score?: number;
    };

    const completedQuestionIds = compact.r
      ? Object.entries(compact.r)
          .filter(([, isCorrect]) => isCorrect)
          .map(([qId]) => qId)
      : Array.isArray(compact.completedQuestionIds)
        ? compact.completedQuestionIds
        : [];

    const wrongAttemptsByQuestion: Record<string, number> = compact.r
      ? Object.fromEntries(
          Object.entries(compact.r)
            .filter(([, isCorrect]) => !isCorrect)
            .map(([qId]) => [qId, 1])
        )
      : (compact.wrongAttemptsByQuestion ?? {});

    return {
      activeIndex: typeof compact.i === "number" ? compact.i : (compact.activeIndex ?? 0),
      completedQuestionIds,
      wrongAttemptsByQuestion,
      score: typeof compact.s === "number" ? compact.s : (compact.score ?? 0),
      updatedAt: new Date().toISOString(),
      codes: {},
      actualOutputsByQuestion: {},
    };
  } catch (error) {
    console.error("Gagal membaca progres studi kasus:", error);
    return null;
  }
}

export function saveStudyCaseResult(result: StoredPracticeStudyCaseResult): boolean {
  const storageKey = getResultStorageKey(result.category, result.itemId, result.studySet);
  const serialized = JSON.stringify(result);

  try {
    cleanupLegacyStudyCaseCookies();

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(storageKey, serialized);
      window.localStorage.setItem(storageKey, serialized);
    }
    return true;
  } catch {
    return false;
  }
}

export function loadStudyCaseResult(category: StudyCaseCategory, itemId: string, studySet?: string): StoredPracticeStudyCaseResult | null {
  const storageKey = getResultStorageKey(category, itemId, studySet);

  try {
    cleanupLegacyStudyCaseCookies();

    const raw =
      typeof window !== "undefined"
        ? (window.sessionStorage.getItem(storageKey) ?? window.localStorage.getItem(storageKey))
        : null;
    if (!raw) return null;

    const parsed = JSON.parse(raw) as StoredPracticeStudyCaseResult;
    if (
      parsed.category !== category ||
      parsed.itemId !== itemId ||
      (studySet && parsed.studySet !== studySet) ||
      !Array.isArray(parsed.criteria) ||
      typeof parsed.score !== "number" ||
      typeof parsed.feedback !== "string"
    ) {
      return null;
    }

    return parsed;
  } catch (error) {
    console.error("Gagal membaca hasil studi kasus:", error);
    return null;
  }
}
