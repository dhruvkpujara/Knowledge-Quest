export const GAME_CONFIG = Object.freeze({
  title: "Knowledge Quest",
  visualStyle: "stylized-realistic-3d",
  cameraMode: "third-person",
  controls: Object.freeze(["W", "A", "S", "D", "MOUSE"]),
  playerMode: "single-player",
  supportedGrades: Object.freeze([3, 4, 5, 6, 7, 8, 9, 10]),
  challengeCountPerLevel: 5,
  levelCountPerWorld: 10,
  worlds: Object.freeze([
    Object.freeze({ id: "mathematics", label: "Mathematics", selection: "grade" }),
    Object.freeze({ id: "science", label: "Science", selection: "grade" }),
    Object.freeze({ id: "reasoning", label: "Logical Reasoning", selection: "difficulty" }),
    Object.freeze({ id: "coding", label: "Coding", selection: "difficulty" })
  ]),
  difficultyOptions: Object.freeze(["beginner", "intermediate", "advanced"]),
  currency: "Knowledge Coins"
});
