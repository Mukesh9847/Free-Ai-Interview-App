import { pgTable, text, integer, timestamp, varchar, serial, boolean } from 'drizzle-orm/pg-core';

export const interviews = pgTable('interviews', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(), 
  role: varchar('role', { length: 255 }).notNull(),
  company: varchar('company', { length: 255 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  level: varchar('level', { length: 50 }).notNull(),
  techstack: text('techstack').array().notNull(), 
  questions: text('questions').array().notNull(), 
  score: integer('score'), 
  finalAssessment: text('final_assessment'),
  finalized: boolean('finalized').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});