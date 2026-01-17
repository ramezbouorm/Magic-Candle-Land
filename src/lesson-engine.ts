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

export interface LessonEngineConfig {
  maxExecutionMs: number;
  allowConsole: boolean;
}

export interface SandboxRunner {
  execute(code: string, tests: string[]): ExecutionResult;
}

export class LessonEngine {
  private readonly config: LessonEngineConfig;
  private readonly runner: SandboxRunner;

  constructor(config: LessonEngineConfig, runner: SandboxRunner) {
    this.config = config;
    this.runner = runner;
  }

  loadPack(pack: ChallengePack): ChallengeItem[] {
    if (pack.language !== "javascript") {
      throw new Error("Unsupported language.");
    }

    return pack.items;
  }

  runChallenge(code: string, challenge: ChallengeItem): ExecutionResult {
    return this.runner.execute(code, challenge.tests);
  }

  getStarterCode(challenge: ChallengeItem): string {
    return challenge.starterCode;
  }

  getHint(challenge: ChallengeItem, index: number): string | undefined {
    return challenge.hints[index];
  }
}

// Example runner stub (wire to quickjs or similar in production)
export class StubRunner implements SandboxRunner {
  execute(_code: string, tests: string[]): ExecutionResult {
    return {
      passed: false,
      testResults: tests.map((test) => ({
        test,
        passed: false,
        error: "Stub runner: not executed.",
      })),
    };
  }
}
