export type QuestionStatus = "open" | "answered" | "closed";

export type Comment = {
  id: string;
  content: string;
  author: string;
  createdAt: string;
};

export type Question = {
  id: string;
  title: string;
  description: string;
  status: QuestionStatus;
  author: string;
  createdAt: string;
  comments: Comment[];
};
