export type ChallengeTopic =
  | "variables"
  | "conditions"
  | "loops"
  | "functions"
  | "arrays"
  | "objects"
  | "events"
  | "loops-arrays"
  | "functions-params"
  | "conditions-arrays";

export interface ChallengeItem {
  id: string;
  title: string;
  topic: ChallengeTopic;
  story: string;
  prompt: string;
  starterCode: string;
  hints: string[];
  tests: string[];
  solution: string;
}

export interface ChallengePack {
  version: number;
  language: "javascript";
  items: ChallengeItem[];
}

export interface ExecutionResult {
  passed: boolean;
  testResults: Array<{ test: string; passed: boolean; error?: string }>;
}

export interface SandboxRunner {
  execute(code: string, tests: string[]): ExecutionResult;
}

export interface LessonEngineConfig {
  maxExecutionMs: number;
  allowConsole: boolean;
}

export interface ChallengeProgress {
  challengeId: string;
  completed: boolean;
  stars: number;
  hintsUsed: number;
  lastPlayedAt: string;
}
