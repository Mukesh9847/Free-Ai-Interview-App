import { Suspense } from "react";
import { db } from "@/lib/db";
import { interviews } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { InterviewRoom } from "@/components/interview/room/InterviewRoom";

async function InterviewRoomWrapper({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = Number(id);

  // 1. Fetch the interview from Neon
  const interviewData = await db.select().from(interviews).where(eq(interviews.id, numericId));
  
  if (!interviewData[0]) {
    return <div className="text-white text-center mt-10">Interview not found.</div>;
  }

  const interview = interviewData[0];

  // 2. Pass ALL the props to InterviewRoom
  return (
    <InterviewRoom 
      interviewId={numericId} 
      role={interview.role} 
      level={interview.level} 
      techstack={interview.techstack} 
    />
  );
}

export default function InterviewPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="h-[85vh]">
      <Suspense fallback={<div className="flex items-center justify-center h-full text-white">Loading Interview...</div>}>
        <InterviewRoomWrapper params={params} />
      </Suspense>
    </div>
  );
}