import type { ChallengeProgress } from "./types";

export interface ProgressStore {
  getProgress(challengeId: string): ChallengeProgress | null;
  saveProgress(progress: ChallengeProgress): void;
}

export class MemoryProgressStore implements ProgressStore {
  private readonly progress = new Map<string, ChallengeProgress>();

  getProgress(challengeId: string): ChallengeProgress | null {
    return this.progress.get(challengeId) ?? null;
  }

  saveProgress(progress: ChallengeProgress): void {
    this.progress.set(progress.challengeId, { ...progress });
  }
}
