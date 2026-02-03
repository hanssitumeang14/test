import { Question } from "../types";

export const initialQuestions: Question[] = [
  {
    id: "1",
    title: "What is React Native?",
    description: "How does React Native work internally?",
    status: "open",
    author: "alice",
    createdAt: new Date().toISOString(),
    comments: [],
  },
];
