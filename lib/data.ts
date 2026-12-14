export interface Interview {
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
}

// 1. Interviews ready to be taken (No score yet)
export const availableInterviews: Interview[] = [
  {
    id: 1,
    userId: "user1",
    company: "insta",
    role: "Full Stack Developer",
    type: "Technical",
    techstack: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    level: "Mid-Level",
    questions: ["Explain Event Loop in Node.js", "What is Server-Side Rendering?"],
    createdAt: new Date(),
  },
  {
    id: 2,
    userId: "user1",
    company: "tiktok",
    role: "Frontend Developer",
    type: "System Design",
    techstack: ["React", "TypeScript", "Tailwind CSS"],
    level: "Junior",
    questions: ["Design a infinite video scroll component", "How does Virtual DOM diffing work?"],
    createdAt: new Date(),
  },
];

// 2. Completed / Past Interviews (Has scores)
export const dummyInterviews: Interview[] = [
  {
    id: 1,
    userId: "user1",
    company: "facebook",
    role: "Frontend Developer",
    type: "Technical",
    techstack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    level: "Junior",
    questions: ["What is React?", "Explain useEffect hook"],
    score: 85,
    finalAssessment: "Great job on React questions! Your understanding of hooks is solid.",
    createdAt: new Date(),
  },
  {
    id: 2,
    userId: "user1",
    company: "tiktok",
    role: "Backend Developer",
    type: "System Design",
    techstack: ["Node.js", "PostgreSQL"],
    level: "Mid-Level",
    questions: ["Design a URL Shortener", "How to scale database queries?"],
    score: 62,
    finalAssessment: "Good database concepts, but review connection pooling and indexing strategies.",
    createdAt: new Date(),
  },
];