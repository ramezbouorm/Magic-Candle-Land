import type { ExecutionResult, SandboxRunner } from "../lesson-engine/types";

export class QuickJsRunner implements SandboxRunner {
  execute(_code: string, tests: string[]): ExecutionResult {
    return {
      passed: false,
      testResults: tests.map((test) => ({
        test,
        passed: false,
        error: "QuickJS runner not wired yet.",
      })),
    };
  }
}
