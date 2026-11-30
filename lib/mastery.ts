export type Difficulty = "beginner" | "standard" | "advanced";

export type AnswerRecord = {
  topic: string;
  correct: boolean;
  difficulty: Difficulty;
  answeredAt: string;
};

export type QuizAttempt = {
  id: string;
  title: string;
  completedAt: string;
  answers: AnswerRecord[];
};

export type TopicMastery = {
  topic: string;
  subject: string;
  mastery: number;
  status: "Strong" | "Building" | "Needs practice";
};

const difficultyWeight: Record<Difficulty, number> = { beginner: 0.85, standard: 1, advanced: 1.2 };

export function calculateMastery(attempts: QuizAttempt[]): TopicMastery[] {
  const grouped = new Map<string, { points: number; weights: number }>();
  for (const attempt of attempts) {
    for (const answer of attempt.answers) {
      const current = grouped.get(answer.topic) ?? { points: 0, weights: 0 };
      const ageDays = Math.max(0, (Date.now() - new Date(answer.answeredAt).getTime()) / 86_400_000);
      const recencyWeight = Math.max(0.62, 1 - ageDays / 120);
      const weight = difficultyWeight[answer.difficulty] * recencyWeight;
      current.points += (answer.correct ? 100 : 0) * weight;
      current.weights += weight;
      grouped.set(answer.topic, current);
    }
  }
  return [...grouped.entries()].map(([topic, value]) => {
    const mastery = value.weights === 0 ? 0 : Math.round(value.points / value.weights);
    const status: TopicMastery["status"] = mastery >= 82 ? "Strong" : mastery >= 60 ? "Building" : "Needs practice";
    return { topic, subject: "Biology", mastery, status };
  }).sort((a, b) => a.mastery - b.mastery);
}

export function getRecommendation(topics: TopicMastery[]): { topic: string; title: string; detail: string; action: string } {
  const weakest = topics[0];
  if (!weakest) return { topic: "Genetics", title: "Start with a quick baseline", detail: "Take a short quiz so EduMind can map what you already know.", action: "Take a baseline quiz" };
  if (weakest.mastery < 60) return { topic: weakest.topic, title: `Strengthen ${weakest.topic}`, detail: "Try a clear explanation, then a short beginner quiz to rebuild confidence in this concept.", action: "Practice this concept" };
  if (weakest.mastery < 82) return { topic: weakest.topic, title: `Keep building ${weakest.topic}`, detail: "A five-minute retrieval session can help move this concept into long-term memory.", action: "Review and practice" };
  return { topic: weakest.topic, title: "Keep your momentum", detail: "Your current topics are looking strong. Try a mixed challenge to check retention.", action: "Try a mixed challenge" };
}

export function scoreAttempt(answers: Array<{ selected: number; correct: number }>): number {
  if (!answers.length) return 0;
  return Math.round(answers.reduce((sum, answer) => sum + Number(answer.selected === answer.correct), 0) / answers.length * 100);
}
