import type { AnswerRecord, QuizAttempt, TopicMastery } from "./mastery";

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

export const demoAttempts: QuizAttempt[] = [
  { id: "seed-1", title: "Genetics baseline", completedAt: daysAgo(12), answers: [
    { topic: "DNA & genes", correct: true, difficulty: "standard", answeredAt: daysAgo(12) },
    { topic: "Mendelian inheritance", correct: false, difficulty: "standard", answeredAt: daysAgo(12) },
    { topic: "Gene expression", correct: false, difficulty: "beginner", answeredAt: daysAgo(12) },
    { topic: "Cell division", correct: true, difficulty: "standard", answeredAt: daysAgo(12) },
    { topic: "Mendelian inheritance", correct: false, difficulty: "standard", answeredAt: daysAgo(12) },
  ] },
  { id: "seed-2", title: "Cell biology check-in", completedAt: daysAgo(7), answers: [
    { topic: "Cell division", correct: true, difficulty: "advanced", answeredAt: daysAgo(7) },
    { topic: "DNA & genes", correct: true, difficulty: "standard", answeredAt: daysAgo(7) },
    { topic: "Mendelian inheritance", correct: false, difficulty: "beginner", answeredAt: daysAgo(7) },
    { topic: "Gene expression", correct: true, difficulty: "standard", answeredAt: daysAgo(7) },
    { topic: "Cell division", correct: true, difficulty: "standard", answeredAt: daysAgo(7) },
  ] },
  { id: "seed-3", title: "Inheritance practice", completedAt: daysAgo(2), answers: [
    { topic: "Mendelian inheritance", correct: false, difficulty: "standard", answeredAt: daysAgo(2) },
    { topic: "Mendelian inheritance", correct: true, difficulty: "beginner", answeredAt: daysAgo(2) },
    { topic: "Gene expression", correct: true, difficulty: "standard", answeredAt: daysAgo(2) },
    { topic: "DNA & genes", correct: true, difficulty: "advanced", answeredAt: daysAgo(2) },
    { topic: "Cell division", correct: true, difficulty: "standard", answeredAt: daysAgo(2) },
  ] },
];

export const demoMastery: TopicMastery[] = [
  { topic: "Mendelian inheritance", subject: "Biology", mastery: 35, status: "Needs practice" },
  { topic: "Gene expression", subject: "Biology", mastery: 64, status: "Building" },
  { topic: "DNA & genes", subject: "Biology", mastery: 78, status: "Building" },
  { topic: "Cell division", subject: "Biology", mastery: 92, status: "Strong" },
];

export const quizQuestions = [
  { id: "q1", topic: "DNA & genes", difficulty: "beginner" as const, question: "What is the primary role of DNA in a cell?", options: ["Store genetic instructions", "Produce cellular energy", "Digest waste", "Transport oxygen"], correct: 0, explanation: "DNA stores the genetic instructions cells use to build and maintain an organism." },
  { id: "q2", topic: "Mendelian inheritance", difficulty: "beginner" as const, question: "If an organism has two different alleles for a trait, it is…", options: ["Homozygous", "Heterozygous", "A phenotype", "A mutation"], correct: 1, explanation: "Heterozygous means the two alleles for a gene are different." },
  { id: "q3", topic: "Mendelian inheritance", difficulty: "standard" as const, question: "In a simple dominant/recessive cross (Aa × Aa), what fraction of offspring is expected to be aa?", options: ["One in four", "One in two", "Three in four", "All offspring"], correct: 0, explanation: "The Punnett square gives AA, Aa, Aa and aa, so one of four outcomes is aa." },
  { id: "q4", topic: "Gene expression", difficulty: "standard" as const, question: "Which molecule carries a copied message from DNA toward protein synthesis?", options: ["mRNA", "ATP", "Lipid", "Cellulose"], correct: 0, explanation: "Messenger RNA carries a transcribed copy of genetic information to the ribosome." },
  { id: "q5", topic: "Cell division", difficulty: "beginner" as const, question: "Which process makes two genetically similar body cells?", options: ["Mitosis", "Meiosis", "Fertilization", "Transcription"], correct: 0, explanation: "Mitosis divides one body cell into two daughter cells with the same chromosome number." },
];

export type StudyTask = { id: string; title: string; subject: string; minutes: number; time: string; topic: string };
export const defaultStudyTasks: StudyTask[] = [
  { id: "task-1", title: "Review dominant & recessive alleles", subject: "Biology", minutes: 20, time: "4:00 PM", topic: "Mendelian inheritance" },
  { id: "task-2", title: "Practice a quick retrieval quiz", subject: "Biology", minutes: 15, time: "4:30 PM", topic: "Gene expression" },
  { id: "task-3", title: "Revise the structure of DNA", subject: "Biology", minutes: 15, time: "5:00 PM", topic: "DNA & genes" },
];

export const flashcards = [
  { front: "What is an allele?", back: "One of two or more alternative forms of a gene at a specific location on a chromosome.", topic: "Mendelian inheritance" },
  { front: "What does heterozygous mean?", back: "Having two different alleles for a particular gene.", topic: "Mendelian inheritance" },
  { front: "Where does transcription happen in a eukaryotic cell?", back: "In the nucleus, where an RNA copy is made from a DNA template.", topic: "Gene expression" },
  { front: "What is a genotype?", back: "The combination of alleles an organism has for a gene or set of genes.", topic: "DNA & genes" },
];

export function answersForAttempt(results: Array<{ questionId: string; selected: number }>): AnswerRecord[] {
  return results.flatMap((result) => {
    const question = quizQuestions.find((item) => item.id === result.questionId);
    if (!question) return [];
    return [{ topic: question.topic, correct: result.selected === question.correct, difficulty: question.difficulty, answeredAt: new Date().toISOString() }];
  });
}
