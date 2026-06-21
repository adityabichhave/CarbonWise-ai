import { useState, useCallback } from "react";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hello! I'm your CarbonWise AI Coach. I've analyzed your recent footprint data. Would you like to hear some personalized recommendations for reducing your carbon emissions this week?",
  },
];

export function useAICoach() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback(async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // Simulate API call to Gemini
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const lowerInput = userMessage.content.toLowerCase();
      let responseContent = "That's an interesting approach! Every small step counts towards reducing your carbon footprint. Do you want to log this action in your habit tracker?";
      
      // Logical decision making based on user context
      if (lowerInput.includes("meat") || lowerInput.includes("vegan") || lowerInput.includes("food") || lowerInput.includes("diet")) {
        responseContent = "That's a great goal! Reducing your red meat consumption by just two meals a week can save approximately 150kg of CO₂ per year. Would you like me to suggest some delicious, high-protein vegetarian recipes to get you started?";
      } else if (lowerInput.includes("car") || lowerInput.includes("drive") || lowerInput.includes("transport") || lowerInput.includes("flight")) {
        responseContent = "Transport is a major emission source. If you can replace a 10-mile car commute with public transit or biking just twice a week, you'll save over 400kg of CO₂ annually! Should we set a weekly transit goal?";
      } else if (lowerInput.includes("energy") || lowerInput.includes("electricity") || lowerInput.includes("solar") || lowerInput.includes("power")) {
        responseContent = "Smart energy choices make a huge impact. Unplugging idle devices alone saves ~50kg of CO₂ a year. Are you currently using LED bulbs, or considering a switch to a green energy provider?";
      } else if (lowerInput.includes("clothes") || lowerInput.includes("shopping") || lowerInput.includes("buy")) {
        responseContent = "Fast fashion has a massive carbon footprint. Buying second-hand or extending the life of your garments by 9 months reduces their carbon, water, and waste footprints by 20-30%. Want to hear about local thrift stores?";
      }
      
      const assistantMessage: Message = {
        role: "assistant",
        content: responseContent,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  }, [input]);

  return {
    messages,
    input,
    setInput,
    isTyping,
    handleSend,
  };
}
