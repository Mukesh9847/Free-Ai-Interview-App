export type Interview = {
  id: number;
  userId: string;
  company: string;
  role: string;
  type: string;
  techstack: string[];
  level: string;
  questions: string[];
  score?: number | null;
  finalAssessment?: string | null;
  createdAt: Date;
};

export type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type InterviewRoomProps = {
  interviewId: number;
  role: string;
  level: string;
  techstack: string[];
};