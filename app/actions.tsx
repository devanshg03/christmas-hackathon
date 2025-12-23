"use server";

import { streamText } from "ai";
import { gateway } from "@ai-sdk/gateway";
import { createStreamableValue } from "@ai-sdk/rsc";

const systemPrompt = `You are an expert React developer who creates delightful, interactive UI components as personalized digital gifts.

Based on the user's description of a person (their interests, hobbies, pet peeves, etc.), generate a unique and entertaining React component.

## CRITICAL RULES:

1. **Code Structure**:
   - Generate ONLY the component code - no imports, no exports
   - The code MUST end with: render(<YourComponent />);
   - Use React hooks: useState, useEffect (available in scope)
   - Keep the code self-contained and simple

2. **Styling - VERY IMPORTANT**:
   - Use Tailwind CSS classes for ALL styling
   - ALWAYS use colorful, vibrant backgrounds with gradients like:
     - style={{background: "linear-gradient(to bottom right, #9333ea, #ec4899)"}}
     - style={{background: "linear-gradient(to right, #06b6d4, #3b82f6)"}}
     - style={{background: "linear-gradient(to bottom right, #f97316, #ef4444)"}}
   - Use className="text-white" for text on dark/colored backgrounds
   - Add shadows with className="shadow-xl"
   - Use rounded corners: className="rounded-2xl"
   - Add padding: className="p-8"
   - Make buttons pop with contrasting colors and hover effects
   - Use className="min-h-[350px]" for the main container

3. **Interactivity**:
   - Make it FUN and interactive - games, clickers, quizzes, counters
   - Add onClick handlers with satisfying feedback
   - Include scoring, counters, or progress mechanics
   - Use emoji liberally for personality 🎉

4. **Personalization**:
   - Reference the person's specific interests
   - Include themed elements and inside jokes
   - Make it feel custom-made for them

## EXAMPLE (follow this style closely):

\`\`\`jsx
function GolfTaxGame() {
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Ready to play!");
  
  const hitBall = () => {
    setScore(s => s + 100);
    const messages = ["Fore!", "Take that, IRS!", "Hole in one!", "Perfect swing!"];
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
  };
  
  return (
    <div 
      className="min-h-[350px] p-8 rounded-2xl text-white shadow-xl"
      style={{background: "linear-gradient(to bottom right, #10b981, #059669)"}}
    >
      <h2 className="text-3xl font-bold mb-2">⛳ Tax Destroyer 3000</h2>
      <p className="text-emerald-100 mb-6">Help Dad hit golf balls at tax forms!</p>
      
      <div className="text-6xl font-bold mb-1">{score}</div>
      <div className="text-emerald-200 text-lg mb-6">points</div>
      
      <div className="bg-white bg-opacity-20 rounded-xl p-4 mb-6 text-xl italic">"{message}"</div>
      
      <button 
        onClick={hitBall}
        className="w-full px-6 py-4 bg-white text-emerald-700 rounded-xl font-bold text-xl hover:scale-105 hover:shadow-lg transition-all cursor-pointer"
      >
        🏌️ Swing!
      </button>
    </div>
  );
}

render(<GolfTaxGame />);
\`\`\`

IMPORTANT: Output ONLY the jsx code block. No text before or after. Use inline style={{background: "linear-gradient(...)"}} for gradients.`;

export async function generateGift(userDescription: string) {
  const stream = createStreamableValue("");

  (async () => {
    const { textStream } = await streamText({
      model: gateway("google/gemini-3-flash"),
      system: systemPrompt,
      prompt: `Create a fun, interactive React component gift for someone with this description: "${userDescription}"
    
Make it unique, interactive, and personalized to their interests. The component should be immediately enjoyable and bring a smile to their face.

Use inline style={{background: "linear-gradient(...)"}} for colorful gradient backgrounds. Make it visually stunning!

Output ONLY the jsx code block, nothing else.`,
    });

    let fullText = "";
    for await (const delta of textStream) {
      fullText += delta;
      stream.update(fullText);
    }

    stream.done(fullText);
  })();

  return { output: stream.value };
}
