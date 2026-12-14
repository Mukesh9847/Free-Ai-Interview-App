# AI Voice Interviewer

AI Voice Interviewer is a Next.js technical-interview practice app. It creates interview sessions, accepts spoken or typed answers, sends the conversation to Groq, converts the AI response to speech with ElevenLabs, and stores the interview result in PostgreSQL.

## Features

- Create an interview for a role, target company, and comma-separated tech stack.
- Run up to five candidate-answer turns.
- Answer by microphone or text.
- Transcribe speech with Groq Whisper.
- Generate follow-up interview questions with Groq's `openai/gpt-oss-120b` model.
- Play AI responses using ElevenLabs text-to-speech.
- Finish the interview and generate a score from 0 to 100 plus brief feedback.
- Store interview details, scores, and final assessments in PostgreSQL.
- View saved interviews on the dashboard.

## Tech Stack

- Next.js 16.4.5 App Router
- React 19.3.0
- TypeScript
- Tailwind CSS 4
- shadcn/ui and Radix UI
- React Hook Form and Zod
- Drizzle ORM and Drizzle Kit
- Neon PostgreSQL
- Groq Whisper and chat-completion APIs
- ElevenLabs text-to-speech API

## Prerequisites

- Node.js
- npm
- A PostgreSQL database, such as Neon
- A Groq API key
- An ElevenLabs API key
- A browser with microphone access enabled for voice interviews

## Environment Variables

Create `.env.local` in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE"
GROQ_API_KEY="your-groq-api-key"
ELEVENLABS_API_KEY="your-elevenlabs-api-key"
```

`.env.local` is ignored by Git. Never commit API keys or database credentials.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add the environment variables described above.

3. Push the Drizzle schema to PostgreSQL:

   ```bash
   npx drizzle-kit push
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

The root route redirects to `/sign-in`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Application Routes

| Route | Purpose |
| --- | --- |
| `/sign-in` | Sign-in form UI |
| `/sign-up` | Sign-up form UI |
| `/dashboard` | Create and list saved interviews |
| `/interview/:id` | Open an interview session and save its evaluation |

## Database

The database schema is defined in `lib/db/schema.ts`. It contains an `interviews` table with:

- Numeric interview ID
- User ID
- Role
- Company
- Interview type and level
- Tech stack
- Questions
- Optional score
- Optional final assessment
- Finalized status
- Creation timestamp

The app currently writes and reads these records through Drizzle. Database access is configured in `lib/db/index.ts`, and Drizzle Kit is configured in `drizzle.config.ts`.

## Voice Interview Flow

1. The dashboard creates an interview with a role, company, and tech stack.
2. The interview page loads the record from PostgreSQL.
3. The candidate speaks or types an answer.
4. Recorded audio is sent to Groq Whisper for transcription.
5. The transcript and interview context are sent to the Groq chat-completion API.
6. ElevenLabs converts the generated response to MP3 audio.
7. After five candidate turns, the app requests an interview evaluation.
8. The score and feedback are saved to PostgreSQL.

Voice transcription and AI playback require working Groq and ElevenLabs API credentials. Microphone recording also requires browser permission and HTTPS or `localhost`.

## Current Limitations

- Authentication UI exists, but submitted credentials are not persisted or verified.
- Sign-in and sign-up are currently demonstrations that redirect in the browser.
- Interview actions use the hard-coded user ID `user_123`; they do not currently use an authenticated user.
- The dashboard does not filter interviews by user.
- Saved interview questions are not populated by a dedicated question-generation step.
- API and database errors are not all presented with a complete user-facing error state.

## Project Structure

```text
app/
  (auth)/              Sign-in and sign-up routes
  (main)/              Dashboard and interview routes
  actions/             Server actions for AI, speech, and database operations
components/
  interview/           Interview creation and session components
  ui/                  Shared UI components
lib/
  db/                  Drizzle database setup and schema
public/
  design-logos/        Images used by the interface
```
