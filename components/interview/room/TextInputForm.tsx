"use client";

import { Button } from "@/components/ui/button";

type TextInputFormProps = {
  textInput: string;
  setTextInput: (value: string) => void;
  handleTextSubmit: (e: React.FormEvent) => void;
  isProcessing: boolean;
  isRecording: boolean;
};

export function TextInputForm({
  textInput,
  setTextInput,
  handleTextSubmit,
  isProcessing,
  isRecording,
}: TextInputFormProps) {
  return (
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
  );
}