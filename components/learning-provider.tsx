"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { calculateMastery, type QuizAttempt, type TopicMastery } from "@/lib/mastery";
import { demoAttempts, defaultStudyTasks, type StudyTask } from "@/lib/seed";

type LearningContextValue = {
  name: string;
  mastery: TopicMastery[];
  attempts: QuizAttempt[];
  tasks: StudyTask[];
  doneTasks: string[];
  reviewedCards: number;
  ready: boolean;
  accuracy: number;
  xp: number;
  recordAttempt: (attempt: QuizAttempt) => void;
  toggleTask: (id: string) => void;
  reviewCard: () => void;
  setName: (name: string) => void;
  resetDemo: () => void;
};
type StoredState = { name: string; attempts: QuizAttempt[]; doneTasks: string[]; reviewedCards: number };
const KEY = "edumind-demo-state-v1";
const LearningContext = createContext<LearningContextValue | null>(null);

function readInitial(): StoredState {
  return { name: "Alex Morgan", attempts: demoAttempts, doneTasks: [], reviewedCards: 0 };
}

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(readInitial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setState({ ...readInitial(), ...JSON.parse(saved) as Partial<StoredState> });
      const profile = localStorage.getItem("edumind-demo-profile-v1");
      if (profile) setState((current) => ({ ...current, name: JSON.parse(profile).name || current.name }));
    } catch { localStorage.removeItem(KEY); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(state)); }, [state, ready]);
  const mastery = useMemo(() => calculateMastery(state.attempts), [state.attempts]);
  const totalAnswers = state.attempts.flatMap((attempt) => attempt.answers);
  const accuracy = totalAnswers.length ? Math.round(totalAnswers.filter((answer) => answer.correct).length / totalAnswers.length * 100) : 0;
  const recordAttempt = (attempt: QuizAttempt) => setState((current) => ({ ...current, attempts: [attempt, ...current.attempts] }));
  const toggleTask = (id: string) => setState((current) => ({ ...current, doneTasks: current.doneTasks.includes(id) ? current.doneTasks.filter((task) => task !== id) : [...current.doneTasks, id] }));
  const reviewCard = () => setState((current) => ({ ...current, reviewedCards: current.reviewedCards + 1 }));
  const setName = (name: string) => setState((current) => ({ ...current, name }));
  const resetDemo = () => { localStorage.removeItem(KEY); localStorage.removeItem("edumind-demo-profile-v1"); setState(readInitial()); };
  const value = { name: state.name, mastery, attempts: state.attempts, tasks: defaultStudyTasks, doneTasks: state.doneTasks, reviewedCards: state.reviewedCards, ready, accuracy, xp: 240 + state.attempts.length * 10 + state.reviewedCards * 5 + state.doneTasks.length * 15, recordAttempt, toggleTask, reviewCard, setName, resetDemo };
  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) throw new Error("useLearning must be used inside LearningProvider");
  return context;
}
