import { createContext, useContext, useState } from "react";
import { Question } from "../types";
import { initialQuestions } from "../data/initialQuestions";

type QuestionContextType = {
  questions: Question[];
  addQuestion: (q: Question) => void;
  updateQuestion: (q: Question) => void;
  addComment: (questionId: string, content: string, author: string) => void;
};

const QuestionContext = createContext<QuestionContextType | undefined>(undefined);

export const QuestionProvider = ({ children }: { children: React.ReactNode }) => {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);

  const addQuestion = (q: Question) =>
    setQuestions((prev) => [q, ...prev]);

  const updateQuestion = (updated: Question) =>
    setQuestions((prev) =>
      prev.map((q) => (q.id === updated.id ? updated : q))
    );

  const addComment = (questionId: string, content: string, author: string) =>
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              comments: [
                ...q.comments,
                {
                  id: Date.now().toString(),
                  content,
                  author,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : q
      )
    );

  return (
    <QuestionContext.Provider
      value={{ questions, addQuestion, updateQuestion, addComment }}
    >
      {children}
    </QuestionContext.Provider>
  );
};

export const useQuestions = () => useContext(QuestionContext)!;
