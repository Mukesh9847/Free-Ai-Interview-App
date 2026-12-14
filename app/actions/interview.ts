'use server'

import { db } from '@/lib/db';
import { eq } from 'drizzle-orm';
import { interviews } from '@/lib/db/schema';
import { revalidatePath } from 'next/cache';

export async function createInterviewAction(title: string, company: string, techStack: string) {
  try {
    //  dashboard needs an array, so we convert the string
    const techArray = techStack.split(',').map(tech => tech.trim().toLowerCase());

    await db.insert(interviews).values({
      userId: "user_123", 
      role: title, 
      company: company.toLowerCase(), 
      techstack: techArray, 
      type: "Technical", 
      level: "Junior", 
      questions: [], 
    });

    revalidatePath('/dashboard');
    return { success: true };
  } catch (error) {
    console.error("DB Error:", error);
    return { success: false };
  }
}


export async function saveInterviewScore(id: number | string, score: number, feedback: string) {
  try {
    const numericId = Number(id);
    
    if (isNaN(numericId)) {
      throw new Error("Invalid Interview ID provided");
    }

    //  Run the update
    await db.update(interviews)
      .set({ 
        score: score, 
        finalAssessment: feedback,
        finalized: true 
      })
      .where(eq(interviews.id, numericId));

    // Refresh the dashboard cache
    revalidatePath('/dashboard');
    return { success: true };

    } catch (error) {
    console.error("🚨 DATABASE UPDATE FAILED:", error);
    throw new Error(error instanceof Error ? error.message : "Unknown DB error");
  }
}