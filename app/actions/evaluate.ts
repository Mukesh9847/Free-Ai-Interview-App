'use server'

type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function evaluateInterview(chatHistory: Message[]): Promise<{ score: number, feedback: string }> {
  const gradingPrompt: Message = {
    role: "system",
    content: `You are an expert technical evaluator. Review the interview transcript. 
    Provide a score from 0 to 100 and a brief 2-sentence feedback summary. Return ONLY a 
    valid JSON object with the keys 'score' (number) and 'feedback' (string). Do not include markdown formatting.`
  };

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b',
      messages: [...chatHistory, gradingPrompt],
      temperature: 0.2, 
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Groq API Error:", errorText);
    throw new Error(`Groq Evaluation failed: ${res.status}`);
  }



  const data = await res.json();
  const rawContent = data.choices[0].message.content;
  console.log("Raw AI Response:", rawContent); 

  try {
    // Strip out markdown backticks if the AI added them
    const cleanedContent = rawContent.replace(/```json/g, "").replace(/```/g, "").trim();
    
    //  Parse the clean string
    const parsed = JSON.parse(cleanedContent);
    
    if (typeof parsed.score !== 'number') throw new Error("Score is missing");
    
    return {
      score: parsed.score,
      feedback: parsed.feedback,
    };
  } catch (error) {
    console.error("JSON Parse Error. Raw content was:", rawContent);
    return {
      score: 0,
      feedback: "The AI failed to generate a valid score. Please try again."
    };
  }
}