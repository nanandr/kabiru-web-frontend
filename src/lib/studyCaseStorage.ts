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

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari
const COOKIE_CHUNK_SIZE = 3200;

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

function writeChunkedCookie(prefix: string, rawJson: string): void {
  const prevCountRaw = getCookie(`${prefix}_chunks`);
  const prevCount = prevCountRaw ? Number.parseInt(prevCountRaw, 10) : 0;

  const chunks: string[] = [];
  for (let i = 0; i < rawJson.length; i += COOKIE_CHUNK_SIZE) {
    chunks.push(rawJson.slice(i, i + COOKIE_CHUNK_SIZE));
  }

  // Batasi agar tidak melebihi batas jumlah cookie browser.
  const maxChunks = 15;
  const boundedChunks = chunks.slice(0, maxChunks);

  setCookie(`${prefix}_chunks`, String(boundedChunks.length));
  boundedChunks.forEach((chunk, index) => {
    setCookie(`${prefix}_${index}`, chunk);
  });

  for (let i = boundedChunks.length; i < prevCount; i++) {
    deleteCookie(`${prefix}_${i}`);
  }
}

function readChunkedCookie(prefix: string): string | null {
  const countRaw = getCookie(`${prefix}_chunks`);
  if (!countRaw) return null;

  const count = Number.parseInt(countRaw, 10);
  if (!Number.isFinite(count) || count <= 0) return null;

  let combined = "";
  for (let i = 0; i < count; i++) {
    const chunk = getCookie(`${prefix}_${i}`);
    if (chunk === null) return null;
    combined += chunk;
  }
  return combined;
}

function getProgressKeys(category: StudyCaseCategory, itemId: string, studySet?: string) {
  const suffix = studySet ? `_${studySet}` : "";
  return {
    localKey: `kabiru:practice-study-case-progress:${category}:${itemId}${suffix}`,
    scoreCookie: `kabiru_sc_score_${category}_${itemId}${suffix}`,
    answersCookiePrefix: `kabiru_sc_ans_${category}_${itemId}${suffix}`,
  };
}

export function getResultStorageKey(category: StudyCaseCategory, itemId: string, studySet?: string): string {
  return `kabiru:practice-study-case-result:${category}:${itemId}${studySet ? `:${studySet}` : ""}`;
}

export function getResultCookieKey(category: StudyCaseCategory, itemId: string, studySet?: string): string {
  return `kabiru_sc_result_${category}_${itemId}${studySet ? `_${studySet}` : ""}`;
}

export function saveStudyCaseProgress(category: StudyCaseCategory, itemId: string, progress: StudyCaseProgress, studySet?: string): void {
  const { localKey, scoreCookie, answersCookiePrefix } = getProgressKeys(category, itemId, studySet);

  try {
    // 1. Simpan skor & status penyelesaian di cookie.
    setCookie(
      scoreCookie,
      JSON.stringify({
        activeIndex: progress.activeIndex,
        completedQuestionIds: progress.completedQuestionIds,
        wrongAttemptsByQuestion: progress.wrongAttemptsByQuestion,
        score: progress.score,
        updatedAt: progress.updatedAt,
      })
    );

    // 2. Simpan jawaban & output uji coba di cookie (chunked) dan localStorage.
    const answersPayload = JSON.stringify({
      codes: progress.codes,
      actualOutputsByQuestion: progress.actualOutputsByQuestion,
    });
    writeChunkedCookie(answersCookiePrefix, answersPayload);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(localKey, JSON.stringify(progress));
    }
  } catch (error) {
    console.error("Gagal menyimpan progres studi kasus:", error);
  }
}

export function loadStudyCaseProgress(category: StudyCaseCategory, itemId: string, studySet?: string): StudyCaseProgress | null {
  const { localKey, scoreCookie, answersCookiePrefix } = getProgressKeys(category, itemId, studySet);

  try {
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

    const scoreMeta = JSON.parse(scoreRaw) as Omit<StudyCaseProgress, "codes" | "actualOutputsByQuestion">;
    const answersRaw = readChunkedCookie(answersCookiePrefix);
    const answers = answersRaw
      ? (JSON.parse(answersRaw) as Pick<StudyCaseProgress, "codes" | "actualOutputsByQuestion">)
      : { codes: {}, actualOutputsByQuestion: {} };

    return {
      activeIndex: scoreMeta.activeIndex ?? 0,
      completedQuestionIds: Array.isArray(scoreMeta.completedQuestionIds) ? scoreMeta.completedQuestionIds : [],
      wrongAttemptsByQuestion: scoreMeta.wrongAttemptsByQuestion ?? {},
      score: typeof scoreMeta.score === "number" ? scoreMeta.score : 0,
      updatedAt: scoreMeta.updatedAt ?? new Date().toISOString(),
      codes: answers.codes ?? {},
      actualOutputsByQuestion: answers.actualOutputsByQuestion ?? {},
    };
  } catch (error) {
    console.error("Gagal membaca progres studi kasus:", error);
    return null;
  }
}

export function saveStudyCaseResult(result: StoredPracticeStudyCaseResult): boolean {
  const storageKey = getResultStorageKey(result.category, result.itemId, result.studySet);
  const cookieKey = getResultCookieKey(result.category, result.itemId, result.studySet);
  const serialized = JSON.stringify(result);

  try {
    setCookie(cookieKey, serialized);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(storageKey, serialized);
    }
    return true;
  } catch {
    return false;
  }
}

export function loadStudyCaseResult(category: StudyCaseCategory, itemId: string, studySet?: string): StoredPracticeStudyCaseResult | null {
  const storageKey = getResultStorageKey(category, itemId, studySet);
  const cookieKey = getResultCookieKey(category, itemId, studySet);

  try {
    const raw = (typeof window !== "undefined" ? window.sessionStorage.getItem(storageKey) : null) ?? getCookie(cookieKey);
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
