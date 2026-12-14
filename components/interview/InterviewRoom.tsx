"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { transcribeAudio } from "@/app/actions/transcribe";
import { generateAIResponse } from "@/app/actions/chat";
import { generateSpeech } from "@/app/actions/speak";
import { evaluateInterview } from "@/app/actions/evaluate";
import { saveInterviewScore } from "@/app/actions/interview";
import { toast } from "sonner";
import { ChatBubble } from "./ChatBubble";

type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

type InterviewRoomProps = {
  interviewId: number;
  role: string;
  level: string;
  techstack: string[];
};

export function InterviewRoom({
  interviewId,
  role,
  level,
  techstack,
}: InterviewRoomProps) {
  // STATE
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);

  const systemPrompt = `You are an expert technical interviewer for a ${level} ${role} role. The candidate's tech stack is ${techstack.join(", ")}. 
  Ask one technical question at a time. 
  If the candidate answers correctly, ask a harder follow-up. 
  If they say "I don't know", briefly explain the concept in one sentence, and then move on to a new topic. 
  Keep your responses under three sentences.`;

  const [chatHistory, setChatHistory] = useState<Message[]>([
    {
      role: "system",
      content: systemPrompt,
    },
  ]);

  // REFS & CONSTANTS
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const MAX_QUESTIONS = 5;

  const interviewEnded =
    chatHistory.filter((msg) => msg.role === "user").length >= MAX_QUESTIONS;

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        await processAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert("Microphone access denied");
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }

  async function processAudio(audioBlob: Blob) {
    const currentTurns = chatHistory.filter(
      (msg) => msg.role === "user",
    ).length;
    if (currentTurns >= MAX_QUESTIONS) return;

    setIsProcessing(true);
    try {
      const formData = new FormData();
      const file = new File([audioBlob], "recording.webm", {
        type: "audio/webm",
      });
      formData.append("audio", file);
      const userText = await transcribeAudio(formData);

      const updatedHistory = [
        ...chatHistory,
        { role: "user", content: userText } as Message,
      ];
      setChatHistory(updatedHistory);

      const newTurns = updatedHistory.filter(
        (msg) => msg.role === "user",
      ).length;
      if (newTurns >= MAX_QUESTIONS) return;

      const aiText = await generateAIResponse(updatedHistory);
      setChatHistory([
        ...updatedHistory,
        { role: "assistant", content: aiText } as Message,
      ]);

      const base64Audio = await generateSpeech(aiText);
      const audio = new Audio(`data:audio/mpeg;base64,${base64Audio}`);
      await audio.play();
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleTextSubmit(e: React.FormEvent) {
    e.preventDefault();

    const currentTurns = chatHistory.filter(
      (msg) => msg.role === "user",
    ).length;
    if (!textInput.trim() || currentTurns >= MAX_QUESTIONS) return;

    const usertext = textInput;
    setTextInput("");
    setIsProcessing(true);

    try {
      const updatedHistory = [
        ...chatHistory,
        { role: "user", content: usertext } as Message,
      ];
      setChatHistory(updatedHistory);

      const newTurns = updatedHistory.filter(
        (msg) => msg.role === "user",
      ).length;
      if (newTurns >= MAX_QUESTIONS) return;

      const aiText = await generateAIResponse(updatedHistory);
      setChatHistory([
        ...updatedHistory,
        { role: "assistant", content: aiText } as Message,
      ]);

      const base64Audio = await generateSpeech(aiText);
      const audio = new Audio(`data:audio/mpeg;base64,${base64Audio}`);
      await audio.play();
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleFinishInterview() {
    setIsEvaluating(true);
    try {
      const evaluation = await evaluateInterview(chatHistory);
      await saveInterviewScore(
        interviewId,
        evaluation.score,
        evaluation.feedback,
      );

      toast.success("Interview Saved!", {
        description: `Score: ${evaluation.score}/100. ${evaluation.feedback}`,
        duration: 5000,
      });
    } catch (error) {
      console.error("Full Error:", error);

      toast.error("Evaluation Failed", {
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsEvaluating(false);
    }
  }

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-4">
      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto bg-black border border-white/10 rounded-2xl p-6 mb-4 flex flex-col gap-4 shadow-2xl">
        {/* Welcome Message */}
        <div className="flex justify-start">
          <div className="bg-[#0a0f1d] text-neutral-200 p-4 rounded-2xl rounded-tl-sm border border-white/5 max-w-[80%]">
            <p className="text-xs text-neutral-500 mb-1 font-semibold uppercase tracking-wider">
              AI Interviewer
            </p>
            <p>
              Hello! I am ready to begin your technical interview. Whenever you
              are ready, click the microphone button and tell me a bit about
              yourself.
            </p>
          </div>
        </div>

        {/* Map Chat History */}
        {chatHistory.slice(1).map((msg, index) => (
          <ChatBubble key={index} msg={msg} />
        ))}

        {/* Processing Indicator */}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-[#0a0f1d] text-neutral-400 p-4 rounded-2xl rounded-tl-sm border border-white/5 flex items-center gap-2">
              <span className="animate-pulse">●</span>
              <span className="animate-pulse animation-delay-150">●</span>
              <span className="animate-pulse animation-delay-300">●</span>
              <span className="ml-2 text-sm">
                AI is listening & thinking...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center gap-3 pb-4">
        {interviewEnded ? (
          <div className="w-full flex justify-center">
            <Button
              onClick={handleFinishInterview}
              disabled={isEvaluating}
              className="bg-green-600 hover:bg-green-500 text-white px-8 py-6 text-lg rounded-full"
            >
              {isEvaluating
                ? "AI is evaluating your answers..."
                : "Finish & Generate Score"}
            </Button>
          </div>
        ) : (
          <>
            {/* Mic Button */}
            <Button
              size="lg"
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isProcessing}
              className={`w-14 h-14 rounded-full flex-shrink-0 shadow-xl transition-all ${
                isRecording
                  ? "bg-red-500 hover:bg-red-600 animate-pulse"
                  : "bg-white hover:bg-neutral-200 text-black"
              }`}
            >
              {isRecording ? "🛑" : "🎤"}
            </Button>

            {/* Text Input Form */}
            <form onSubmit={handleTextSubmit} className="flex-1 flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                disabled={isProcessing || isRecording}
                placeholder="Or type your answer here..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 h-14 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/30"
              />
              <Button
                type="submit"
                disabled={isProcessing || !textInput.trim()}
                className="h-14 rounded-full px-6 bg-white text-black"
              >
                Send
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
