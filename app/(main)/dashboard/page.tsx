import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { interviews } from "@/lib/db/schema";
import { InterviewCard } from "@/components/interview/card/InterviewCard";
import { CreateInterviewModal } from "@/components/interview/create/CreateInterviewButton";

async function RecentInterviews() {
  const dbInterviews = await db
    .select()
    .from(interviews)
    .orderBy(desc(interviews.createdAt));

  if (dbInterviews.length === 0) {
    return (
      <div className="col-span-full p-8 text-center border border-white/10 rounded-2xl bg-white/5">
        <p className="text-neutral-400">
          No interviews yet. Create one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {dbInterviews.map((interview) => (
        <Link href={`/interview/${interview.id}`} key={interview.id}>
          <InterviewCard {...interview} />
        </Link>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="flex flex-col items-center min-h-[70vh] pt-9 md:pt-8 px-4 gap-12 w-full max-w-4xl mx-auto">
      {/* First Section: Hero Banner */}
      <section className="w-full flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8 p-10 md:p-14 rounded-3xl border border-white/10 bg-black shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <Image
            src="/design-logos/Interviewlogo.png"
            alt="AI Interviewer Logo"
            width={110}
            height={110}
            className="object-cover flex-shrink-0"
          />
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Make yourself ready for your{" "}
              <span className="text-white">AI Interview</span>
            </h1>
            <p className="text-neutral-400 text-base max-w-lg">
              Practice real-world technical interviews with our AI interviewer.
            </p>
          </div>
        </div>

        {/* ✅ FIXED: Hero button opens the Create Modal */}
        <CreateInterviewModal
          triggerText="Start Interview"
          className="w-full md:w-auto flex-shrink-0 px-8 py-6 text-lg rounded-full bg-white text-black hover:bg-neutral-200 transition-all hover:scale-105"
        />
      </section>

      {/* Second Section: The Real Database Data */}
      <section className="w-full space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Your Interviews</h2>
          <CreateInterviewModal />
        </div>

        <Suspense
          fallback={
            <div className="col-span-full p-8 text-center border border-white/10 rounded-2xl bg-white/5 animate-pulse">
              <p className="text-neutral-400">
                Loading interviews from Neon...
              </p>
            </div>
          }
        >
          <RecentInterviews />
        </Suspense>
      </section>
    </main>
  );
}
