import type { ChallengeItem, ChallengePack } from "./types";

export class ChallengeLoader {
  load(pack: ChallengePack): ChallengeItem[] {
    if (pack.language !== "javascript") {
      throw new Error("Unsupported language.");
    }

    if (!Array.isArray(pack.items) || pack.items.length === 0) {
      throw new Error("Challenge pack is empty.");
    }

    return pack.items.map((item) => ({ ...item }));
  }
}
