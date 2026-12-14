"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import SandboxHeader from "./SandboxHeader";
import SandboxQuestionPanel from "./SandboxQuestionPanel";
import SandboxEditorToolbar from "./SandboxEditorToolbar";
import SandboxTerminal from "./SandboxTerminal";
import SandboxActions from "./SandboxActions";
import { AIAgent } from "@/components/ai/AiAgent";
import { getMockStatus, mockRequestHint } from "@/data/aiAgentMock";
import type { ChatMessage } from "@/types/aiAgent";
import { useRouter } from "next/navigation";
import { practiceStudyCaseResultData } from "@/data/practiceStudyCaseResultData";
import { buildStudyCaseResult, calculateStudyCaseScore } from "@/lib/studyCaseScoring";
import { loadStudyCaseProgress, saveStudyCaseProgress, saveStudyCaseResult } from "@/lib/studyCaseStorage";
import type { StoredPracticeStudyCaseResult } from "@/types/practiceStudyCaseResult";
import type { PracticeStudyCase, PracticeStudyCaseQuestion, StudyCaseTestCaseResult } from "@/types/practiceStudyCase";

const SandboxCodeEditor = dynamic(() => import("./SandboxCodeEditor"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center bg-[#0D1117] text-sm text-[#B4B4B4]">Memuat Code Editor...</div>,
});

interface PracticeSandboxProps {
  studyCase: PracticeStudyCase;
}

interface WorkerResponse {
  type: "status" | "output" | "stderr" | "error" | "done";
  runId: number;
  text?: string;
}

const applyInputOverrides = (code: string, overrides?: Record<string, string>) => {
  if (!overrides) return code;

  let nextCode = code;
  for (const [varName, value] of Object.entries(overrides)) {
    const declRegex = new RegExp(`^([ \\t]*(?:let|const|var)\\s+${varName}\\s*=\\s*)([^;\\n]+)`, "m");
    if (declRegex.test(nextCode)) {
      nextCode = nextCode.replace(declRegex, `$1${value}`);
    } else {
      nextCode = `let ${varName} = ${value};\n${nextCode}`;
    }
  }
  return nextCode;
};

const normalizeOutput = (value: string) =>
  value
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

export default function PracticeSandbox({ studyCase }: PracticeSandboxProps) {
  const router = useRouter();

  const [activeIndex, setActiveIndex] = useState(0);

  const [codes, setCodes] = useState<Record<string, string>>(() => Object.fromEntries(studyCase.questions.map((question) => [question.id, question.starterCode])));

  const [terminalOutput, setTerminalOutput] = useState("");

  const [terminalLogsByQuestion, setTerminalLogsByQuestion] = useState<Record<string, string>>({});

  const [actualOutputsByQuestion, setActualOutputsByQuestion] = useState<Record<string, string>>({});

  const [testCaseResultsByQuestion, setTestCaseResultsByQuestion] = useState<Record<string, StudyCaseTestCaseResult[]>>({});

  const [hasHydratedProgress, setHasHydratedProgress] = useState(false);

  const [isRunning, setIsRunning] = useState(false);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [completedQuestionIds, setCompletedQuestionIds] = useState<Set<string>>(new Set());

  const [isAgentOpen, setIsAgentOpen] = useState(false);

  const [isAgentExpanded, setIsAgentExpanded] = useState(false);

  const [wrongAttemptsByQuestion, setWrongAttemptsByQuestion] = useState<Record<string, number>>({});

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "sandbox-ai-welcome",
      role: "bot",
      text: "Halo! Aku Kabi, siap membantumu mengerjakan studi kasus ini.",
    },
  ]);

  const workerRef = useRef<Worker | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const outputAccumulatorRef = useRef("");

  const runIdRef = useRef(0);

  // Pulihkan progres (jawaban, output uji coba, & skor) dari cookie/storage saat komponen dimuat.
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const saved = loadStudyCaseProgress(studyCase.category, studyCase.itemId, studyCase.studySet);

      if (saved) {
        if (saved.activeIndex >= 0 && saved.activeIndex < studyCase.questions.length) {
          setActiveIndex(saved.activeIndex);
        }

        if (saved.codes && Object.keys(saved.codes).length > 0) {
          setCodes((previous) => ({ ...previous, ...saved.codes }));
        }

        if (saved.actualOutputsByQuestion) {
          setActualOutputsByQuestion(saved.actualOutputsByQuestion);
        }

        if (Array.isArray(saved.completedQuestionIds)) {
          setCompletedQuestionIds(new Set(saved.completedQuestionIds));
        }

        if (saved.wrongAttemptsByQuestion) {
          setWrongAttemptsByQuestion(saved.wrongAttemptsByQuestion);
        }
      }

      setHasHydratedProgress(true);
    });

    return () => cancelAnimationFrame(frameId);
  }, [studyCase.category, studyCase.itemId, studyCase.studySet, studyCase.questions.length]);

  // Simpan progres (jawaban & skor) ke cookie dan localStorage setiap kali berubah.
  useEffect(() => {
    if (!hasHydratedProgress) return;

    const completedIds = Array.from(completedQuestionIds);
    const score = calculateStudyCaseScore(studyCase.questions.length, completedIds.length);

    saveStudyCaseProgress(studyCase.category, studyCase.itemId, {
      activeIndex,
      codes,
      actualOutputsByQuestion,
      completedQuestionIds: completedIds,
      wrongAttemptsByQuestion,
      score,
      updatedAt: new Date().toISOString(),
    }, studyCase.studySet);
  }, [
    hasHydratedProgress,
    studyCase.category,
    studyCase.itemId,
    studyCase.studySet,
    studyCase.questions.length,
    activeIndex,
    codes,
    actualOutputsByQuestion,
    completedQuestionIds,
    wrongAttemptsByQuestion,
  ]);

  // Bersihkan Worker dan timeout saat meninggalkan halaman.
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      workerRef.current?.terminate();

      workerRef.current = null;
    };
  }, []);

  const activeQuestion: PracticeStudyCaseQuestion = studyCase.questions[activeIndex];

  if (!activeQuestion) {
    return null;
  }

  const currentCode = codes[activeQuestion.id] ?? activeQuestion.starterCode;

  // Tambahkan teks ke terminal.
  const appendTerminalOutput = (text: string) => {
    if (!text) return;

    setTerminalOutput((previous) => (previous ? `${previous}\n${text}` : text));
  };

  const clearRunTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  // Hentikan worker.
  const terminateWorker = () => {
    workerRef.current?.terminate();

    workerRef.current = null;
  };

  // Buat worker sesuai bahasa pemrograman.
  const createWorker = (): Worker => {
    if (workerRef.current) {
      return workerRef.current;
    }

    const worker =
      studyCase.language === "python"
        ? new Worker(new URL("../../../workers/python.worker.ts", import.meta.url), { type: "module" })
        : new Worker(new URL("../../../workers/javascript.worker.ts", import.meta.url), { type: "module" });

    workerRef.current = worker;

    return worker;
  };

  // Jalankan satu kali eksekusi kode pada worker dan kembalikan hasilnya.
  const runWorkerOnce = (codeToRun: string, logStatus = true): Promise<{ output: string; error?: string }> => {
    return new Promise((resolve) => {
      clearRunTimeout();

      const runId = ++runIdRef.current;
      let localOutput = "";
      let settled = false;

      const finish = (result: { output: string; error?: string }) => {
        if (settled) return;
        settled = true;
        clearRunTimeout();
        resolve(result);
      };

      try {
        const worker = createWorker();

        worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
          const message = event.data;
          if (message.runId !== runId) return;

          switch (message.type) {
            case "status": {
              if (logStatus && message.text) {
                appendTerminalOutput(message.text);
              }
              break;
            }
            case "output": {
              const text = message.text ?? "";
              if (text !== "") {
                localOutput += localOutput.length > 0 ? `\n${text}` : text;
                appendTerminalOutput(text);
              }
              break;
            }
            case "stderr": {
              appendTerminalOutput(`Warning: ${message.text ?? ""}`);
              break;
            }
            case "error": {
              const errText = message.text ?? "Terjadi kesalahan.";
              appendTerminalOutput(`Error:\n${errText}`);
              finish({ output: normalizeOutput(localOutput), error: errText });
              break;
            }
            case "done": {
              if (logStatus) {
                appendTerminalOutput(message.text ?? "Program selesai dijalankan.");
              }
              finish({ output: normalizeOutput(localOutput) });
              break;
            }
          }
        };

        worker.onerror = (event: ErrorEvent) => {
          appendTerminalOutput(`Worker Error: ${event.message}`);
          terminateWorker();
          finish({ output: normalizeOutput(localOutput), error: event.message });
        };

        worker.postMessage({
          type: "run",
          runId,
          code: codeToRun,
        });

        const timeoutDuration = studyCase.language === "python" ? 30000 : 10000;

        timeoutRef.current = setTimeout(() => {
          terminateWorker();
          appendTerminalOutput("Waktu eksekusi habis. Program dihentikan.");
          finish({ output: normalizeOutput(localOutput), error: "Waktu eksekusi habis." });
        }, timeoutDuration);
      } catch (error) {
        const errText = error instanceof Error ? error.message : String(error);
        appendTerminalOutput(errText);
        terminateWorker();
        finish({ output: normalizeOutput(localOutput), error: errText });
      }
    });
  };

  // Tombol Uji Coba.
  const handleRun = async () => {
    if (isRunning || isSubmitted) return;

    const question = activeQuestion;

    clearRunTimeout();
    setIsRunning(true);
    setTerminalOutput(`Menjalankan ${studyCase.filename}...`);
    outputAccumulatorRef.current = "";

    const testCases = question.testCases;

    if (testCases && testCases.length > 0) {
      const results: StudyCaseTestCaseResult[] = [];

      for (const tc of testCases) {
        appendTerminalOutput(`\n[${tc.label}] Input: ${tc.inputDisplay}`);
        const overriddenCode = applyInputOverrides(currentCode, tc.inputOverrides);
        const fullCode = [tc.preambleCode, overriddenCode, tc.testCode].filter(Boolean).join("\n");
        const { output, error } = await runWorkerOnce(fullCode, false);
        const expected = normalizeOutput(tc.expectedOutput);
        const passed = !error && output === expected;

        if (passed) {
          appendTerminalOutput(`✓ ${tc.label} sesuai.`);
        } else {
          appendTerminalOutput(`✗ ${tc.label} belum sesuai (diharapkan: ${expected}, aktual: ${error ? `Error: ${error}` : output || "(kosong)"}).`);
        }

        results.push({
          id: tc.id,
          label: tc.label,
          inputDisplay: tc.inputDisplay,
          expectedOutput: expected,
          actualOutput: output,
          passed,
          error,
        });
      }

      const allPassed = results.every((item) => item.passed);
      const passedCount = results.filter((item) => item.passed).length;

      setTestCaseResultsByQuestion((previous) => ({
        ...previous,
        [question.id]: results,
      }));

      setActualOutputsByQuestion((previous) => ({
        ...previous,
        [question.id]: results.map((r) => `${r.label}: ${r.error ? `Error: ${r.error}` : r.actualOutput || "(kosong)"}`).join("\n"),
      }));

      if (allPassed) {
        setCompletedQuestionIds((previous) => {
          const next = new Set(previous);
          next.add(question.id);
          return next;
        });
        appendTerminalOutput(`\n✓ Semua uji coba (${passedCount}/${results.length}) sesuai dengan yang diharapkan.`);
      } else {
        setCompletedQuestionIds((previous) => {
          const next = new Set(previous);
          next.delete(question.id);
          return next;
        });
        setWrongAttemptsByQuestion((previous) => ({
          ...previous,
          [question.id]: (previous[question.id] ?? 0) + 1,
        }));
        appendTerminalOutput(`\nUji coba selesai (${passedCount}/${results.length} sesuai). Periksa kembali implementasi kode kamu.`);
      }

      setIsRunning(false);
      return;
    }

    // Mode 1 test case (fallback untuk soal tanpa testCases).
    const { output, error } = await runWorkerOnce(currentCode, true);

    setActualOutputsByQuestion((previous) => ({
      ...previous,
      [question.id]: error ? `Error: ${error}` : output,
    }));

    const expectedOutput = normalizeOutput(question.expectedOutput);

    if (!error && output === expectedOutput) {
      setCompletedQuestionIds((previous) => {
        const next = new Set(previous);
        next.add(question.id);
        return next;
      });
      appendTerminalOutput("✓ Output sesuai dengan yang diharapkan.");
    } else {
      setCompletedQuestionIds((previous) => {
        const next = new Set(previous);
        next.delete(question.id);
        return next;
      });
      setWrongAttemptsByQuestion((previous) => ({
        ...previous,
        [question.id]: (previous[question.id] ?? 0) + 1,
      }));
      if (!error) {
        appendTerminalOutput("Output belum sesuai dengan yang diharapkan. Silakan periksa kembali kode program.");
      }
    }

    setIsRunning(false);
  };

  // Simpan perubahan kode.
  const handleCodeChange = (value: string) => {
    if (isSubmitted || isRunning) return;

    setCodes((previous) => ({
      ...previous,
      [activeQuestion.id]: value,
    }));

    // Kode berubah, soal harus diuji ulang.
    setCompletedQuestionIds((previous) => {
      const next = new Set(previous);

      next.delete(activeQuestion.id);

      return next;
    });
  };

  // Navigasi soal (tanpa pindah halaman, skor & jawaban tetap tersimpan).
  const handleStepChange = (index: number) => {
    if (isRunning || isSubmitted) return;

    if (index < 0 || index >= studyCase.questions.length) {
      return;
    }

    const updatedLogs = {
      ...terminalLogsByQuestion,
      [activeQuestion.id]: terminalOutput,
    };
    setTerminalLogsByQuestion(updatedLogs);

    const targetQuestion = studyCase.questions[index];

    setActiveIndex(index);

    setTerminalOutput(targetQuestion ? (updatedLogs[targetQuestion.id] ?? "") : "");

    outputAccumulatorRef.current = "";
  };

  const handlePrevQuestion = () => {
    handleStepChange(activeIndex - 1);
  };

  const handleNextQuestion = () => {
    handleStepChange(activeIndex + 1);
  };

  // Submit jawaban setelah selesai.
  const handleSubmit = () => {
    if (isRunning || isSubmitted) return;

    // Cari data hasil berdasarkan kategori dan materi.
    const resultTemplate = practiceStudyCaseResultData.find((item) => item.category === studyCase.category && item.itemId === studyCase.itemId);

    if (!resultTemplate) {
      appendTerminalOutput("Data hasil penilaian untuk materi ini belum tersedia.");
      return;
    }

    const completedIds = Array.from(completedQuestionIds);
    const computedResult = buildStudyCaseResult({
      template: resultTemplate,
      totalQuestions: studyCase.questions.length,
      completedCount: completedIds.length,
      wrongAttemptsByQuestion,
    });

    // Buat data hasil submit.
    const submission: StoredPracticeStudyCaseResult = {
      ...computedResult,
      studySet: studyCase.studySet,
      nextStudySet: studyCase.nextStudySet,
      nextMaterialHref: studyCase.nextMaterialHref,
      submittedAt: new Date().toISOString(),
      completedQuestionIds: completedIds,
    };

    // Simpan hasil ke sessionStorage & cookie.
    const saved = saveStudyCaseResult(submission);
    if (!saved) {
      appendTerminalOutput("Hasil tidak dapat disimpan pada sesi browser ini.");
      return;
    }

    setIsSubmitted(true);

    // Buka halaman hasil.
    const resultPath = studyCase.studySet
      ? `/practice/${studyCase.category}/${studyCase.itemId}/study-case/${studyCase.studySet}/result`
      : `/practice/${studyCase.category}/${studyCase.itemId}/study-case/result`;
    router.push(resultPath);
  };

  // Hasil Studi Kasus
  const handleSendMessage = (message: string) => {
    setChatMessages((previous) => [
      ...previous,
      { id: `sandbox-user-${Date.now()}`, role: "user", text: message },
      {
        id: `sandbox-ai-${Date.now()}`,
        role: "bot",
        text: "Coba periksa kembali instruksi soal dan terminal. Kamu bisa meminta hint bila petunjuk untuk soal ini sudah terbuka.",
      },
    ]);
  };

  const agentPanel = (
    <AIAgent
      questionId={activeQuestion.id}
      questionType="fill_blank"
      questionContext={`${activeQuestion.title}: ${activeQuestion.description}`}
      status={getMockStatus(wrongAttemptsByQuestion[activeQuestion.id] ?? 0, isSubmitted || completedQuestionIds.has(activeQuestion.id))}
      isSubmitting={isRunning}
      onRequestHint={mockRequestHint}
      isOpen={isAgentOpen}
      onClose={() => {
        setIsAgentOpen(false);
        setIsAgentExpanded(false);
      }}
      isExpanded={isAgentExpanded}
      onToggleExpand={() => setIsAgentExpanded((previous) => !previous)}
      chatMessages={chatMessages}
      onSendMessage={handleSendMessage}
    />
  );

  return (
    <div className="mx-auto flex min-h-[calc(100vh-81px)] max-w-[1440px] flex-col">
      <div className="flex flex-1 flex-col xl:flex-row">
        {isAgentOpen && !isAgentExpanded && (
          <aside className="w-full shrink-0 px-5 pt-10 xl:w-[352px] xl:pb-6 xl:pl-8 xl:pr-5 xl:pt-[47px]">
            <div className="h-[500px] max-h-[calc(100vh-140px)] w-full">{agentPanel}</div>
          </aside>
        )}

        <main className={`min-w-0 flex-1 px-5 pb-6 pt-10 xl:pb-6 xl:pr-[52px] xl:pt-[47px] ${isAgentOpen ? "xl:pl-0" : "xl:pl-[63px]"}`}>
          {/* Header */}
          <SandboxHeader
            category={studyCase.category}
            itemId={studyCase.itemId}
            moduleLabel={studyCase.moduleLabel}
            title={studyCase.title}
            description={studyCase.description}
            isSubmitted={isSubmitted}
            studySet={studyCase.studySet}
          />

          {/* Panel Soal dan Editor */}
          <div className="mt-10 grid min-w-0 grid-cols-1 items-stretch gap-8 lg:grid-cols-[331px_minmax(0,1fr)] lg:gap-[38px]">
            {/* Panel Soal */}
            <SandboxQuestionPanel
              questions={studyCase.questions}
              activeIndex={activeIndex}
              onStepChange={handleStepChange}
              disabled={isRunning || isSubmitted}
              completedQuestionIds={completedQuestionIds}
              actualOutput={actualOutputsByQuestion[activeQuestion.id]}
              hasTested={Object.prototype.hasOwnProperty.call(actualOutputsByQuestion, activeQuestion.id)}
              isPassed={completedQuestionIds.has(activeQuestion.id)}
              studySet={studyCase.studySet}
              testCaseResults={testCaseResultsByQuestion[activeQuestion.id]}
            />

            {/* Editor dan Terminal */}
            <section className="flex h-[476px] min-w-0 flex-col">
              {/* Code Editor */}
              <div className="flex h-[279px] shrink-0 flex-col overflow-hidden rounded-t-[5px] bg-[#0D1117]">
                <SandboxEditorToolbar language={studyCase.language} filename={studyCase.filename} />

                <div className="min-h-0 flex-1">
                  <SandboxCodeEditor language={studyCase.language} value={currentCode} onChange={handleCodeChange} readOnly={isSubmitted || isRunning} />
                </div>
              </div>

              {/* Terminal */}
              <SandboxTerminal language={studyCase.language} output={terminalOutput} isRunning={isRunning} />
            </section>
          </div>

          {/* Tombol Aksi */}
          <SandboxActions
            isRunning={isRunning}
            isSubmitted={isSubmitted}
            isLastQuestion={activeIndex === studyCase.questions.length - 1}
            hasPrevQuestion={activeIndex > 0}
            onRun={handleRun}
            onPrev={handlePrevQuestion}
            onNext={handleNextQuestion}
            onSubmit={handleSubmit}
          />
        </main>
      </div>

      {/* Footer */}
      {isAgentExpanded && isAgentOpen && <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setIsAgentExpanded(false)} aria-hidden="true" />}

      {isAgentExpanded && isAgentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="h-[90vh] w-full max-w-5xl rounded-2xl shadow-2xl">{agentPanel}</div>
        </div>
      )}

      <footer className="flex h-[100px] shrink-0 items-end border-t border-[#D4D4D8] bg-white px-8 pb-2 md:h-[132px] md:px-12">
        <button
          type="button"
          onClick={() => setIsAgentOpen((previous) => !previous)}
          aria-label={isAgentOpen ? "Tutup asisten AI" : "Buka asisten AI"}
          className="flex h-[84px] w-[99px] items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-active md:h-[116px]"
        >
          <Image src="/icons/Kabi.svg" alt="" width={80} height={80} className="shrink-0" />
        </button>
      </footer>
    </div>
  );
}
