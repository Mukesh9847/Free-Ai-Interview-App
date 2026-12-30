type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

export function ChatBubble({ msg }: { msg: Message }) {
  // Create a boolean to make the JSX easier to read
  const isUser = msg.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-4 rounded-2xl max-w-[80%] ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-sm"
            : "bg-[#0a0f1d] text-neutral-200 rounded-tl-sm border border-white/5"
        }`}
      >
        <p className="text-xs opacity-50 mb-1 font-semibold uppercase tracking-wider">
          {isUser ? "You" : "AI Interviewer"}
        </p>
        <p>{msg.content}</p>
      </div>
    </div>
  );
}