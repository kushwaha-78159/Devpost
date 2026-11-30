import { describe, expect, it } from "vitest";
import { calculateMastery, getRecommendation, scoreAttempt } from "./mastery";

const now = new Date().toISOString();

describe("adaptive learning engine", () => {
  it("scores a quiz from actual selected answers", () => {
    expect(scoreAttempt([{ selected: 0, correct: 0 }, { selected: 2, correct: 1 }])).toBe(50);
  });

  it("calculates topic mastery from attempts and orders weak topics first", () => {
    const mastery = calculateMastery([{ id: "a", title: "demo", completedAt: now, answers: [
      { topic: "Inheritance", correct: false, difficulty: "standard", answeredAt: now },
      { topic: "Cell division", correct: true, difficulty: "standard", answeredAt: now },
    ] }]);
    expect(mastery[0]).toMatchObject({ topic: "Inheritance", mastery: 0, status: "Needs practice" });
    expect(mastery[1]).toMatchObject({ topic: "Cell division", mastery: 100, status: "Strong" });
  });

  it("recommends practice for the weakest topic", () => {
    const recommendation = getRecommendation([{ topic: "Inheritance", subject: "Biology", mastery: 35, status: "Needs practice" }]);
    expect(recommendation.topic).toBe("Inheritance");
    expect(recommendation.title).toContain("Strengthen");
  });
});
