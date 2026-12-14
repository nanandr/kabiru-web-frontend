export type SandboxLanguage = "python" | "javascript";

export type StudyCaseCategory = "algoritma" | "pemrograman";

export interface StudyCaseTestCase {
  id: string;
  label: string;
  inputDisplay: string;
  preambleCode?: string;
  inputOverrides?: Record<string, string>;
  testCode?: string;
  expectedOutput: string;
}

export interface StudyCaseTestCaseResult {
  id: string;
  label: string;
  inputDisplay: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  error?: string;
}

export interface PracticeStudyCaseQuestion {
  id: string;
  title: string;
  description: string;
  expectedOutput: string;
  starterCode: string;
  testCases?: StudyCaseTestCase[];
}

export interface PracticeStudyCase {
  id: string;
  category: StudyCaseCategory;
  itemId: string;
  studySet?: string;
  nextStudySet?: string;
  nextMaterialHref?: string;
  moduleLabel: string;
  title: string;
  description: string;
  language: SandboxLanguage;
  filename: string;
  questions: PracticeStudyCaseQuestion[];
}

export interface SandboxQuestionPanelProps {
  questions: PracticeStudyCaseQuestion[];
  activeIndex: number;
  onStepChange: (index: number) => void;
  disabled?: boolean;
  completedQuestionIds?: Set<string>;
  actualOutput?: string;
  hasTested?: boolean;
  isPassed?: boolean;
  studySet?: string;
  testCaseResults?: StudyCaseTestCaseResult[];
}

export interface SandboxCodeEditorProps {
  language: SandboxLanguage;
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}

export interface SandboxTerminalProps {
  language: SandboxLanguage;
  output: string;
  isRunning: boolean;
}

export interface SandboxActionsProps {
  isRunning: boolean;
  isSubmitted: boolean;
  isLastQuestion: boolean;
  hasPrevQuestion: boolean;
  onRun: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export interface SandboxHeaderProps {
  category: StudyCaseCategory;
  itemId: string;
  moduleLabel: string;
  title: string;
  description: string;
  isSubmitted: boolean;
  studySet?: string;
}

export interface SandboxStepsProps {
  questions: PracticeStudyCaseQuestion[];
  activeIndex: number;
  onStepChange: (index: number) => void;
  disabled?: boolean;
  completedQuestionIds?: Set<string>;
}
