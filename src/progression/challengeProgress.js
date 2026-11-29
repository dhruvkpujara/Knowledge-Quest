export const PROGRESS_SCHEMA_VERSION = 1;
export const CHALLENGES_PER_LEVEL = 5;

export function createEmptyProgress() {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    completedChallengeIds: [],
    completedLevels: []
  };
}

export function normalizeProgress(value) {
  if (!value || value.version !== PROGRESS_SCHEMA_VERSION) return createEmptyProgress();
  const completedChallengeIds = Array.isArray(value.completedChallengeIds)
    ? [...new Set(value.completedChallengeIds.filter((id) => typeof id === "string"))]
    : [];
  const completedLevels = Array.isArray(value.completedLevels)
    ? [...new Set(value.completedLevels.filter((id) => typeof id === "string"))]
    : [];
  return { version: PROGRESS_SCHEMA_VERSION, completedChallengeIds, completedLevels };
}

export function recordChallengeCompletion(progress, challengeId) {
  if (typeof challengeId !== "string" || !challengeId.trim()) {
    throw new TypeError("A stable challenge ID is required.");
  }
  const current = normalizeProgress(progress);
  const alreadyCompleted = current.completedChallengeIds.includes(challengeId);
  if (alreadyCompleted) return { progress: current, added: false };
  return {
    progress: {
      ...current,
      completedChallengeIds: [...current.completedChallengeIds, challengeId]
    },
    added: true
  };
}

export function isLevelReady(progress, levelChallengeIds) {
  if (!Array.isArray(levelChallengeIds) || levelChallengeIds.length !== CHALLENGES_PER_LEVEL) {
    return false;
  }
  const completed = new Set(normalizeProgress(progress).completedChallengeIds);
  return levelChallengeIds.every((id) => completed.has(id));
}
