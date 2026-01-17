# Lesson Engine Architecture (TypeScript)

## Overview
The lesson engine loads JSON challenge packs, provides starter code and hints, and evaluates learner submissions via a sandboxed JavaScript runner. It should be deterministic, offline-first, and safe for kids (no network access in the runner).

## Data Flow
1. **Load challenge pack** from `content/challenges.json`.
2. **Present challenge**: story → prompt → starter code.
3. **Run tests**: submit learner code to sandbox runner, evaluate test expressions.
4. **Return results**: pass/fail per test, then overall completion.
5. **Persist progress** locally.

## Modules
- **ChallengeLoader**
  - Validates schema and normalizes items.
  - Enforces language and required fields.
- **LessonEngine**
  - Exposes `getStarterCode`, `getHint`, `runChallenge`.
- **SandboxRunner**
  - Executes learner code + test expressions in a sandbox (e.g., quickjs).
- **ProgressStore**
  - Saves per-challenge completion, stars, hints used.

## Key Interfaces (TypeScript)
```ts
export interface ChallengeItem {
  id: string;
  title: string;
  topic: string;
  story: string;
  prompt: string;
  starterCode: string;
  hints: string[];
  tests: string[];
  solution: string;
}

export interface SandboxRunner {
  execute(code: string, tests: string[]): {
    passed: boolean;
    testResults: Array<{ test: string; passed: boolean; error?: string }>;
  };
}
```

## Execution Rules
- **Timeout:** 500–1000ms max per run.
- **No network:** sandbox has no external APIs.
- **Deterministic:** random disabled or seeded.
- **Safe output:** only allow whitelisted console methods if needed.

## Milestone Implementation Plan
1. Load JSON pack and render one challenge screen.
2. Wire the runner to execute code + tests.
3. Persist completion state locally.
4. Add hints, star rating, and streak updates.

## Notes
- For the MVP, tests are simple string expressions (e.g., `candleName === "Welcome"`).
- Long-term: support richer tests with fixtures and hidden tests.
