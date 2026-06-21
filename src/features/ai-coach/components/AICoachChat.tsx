import React from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { useAICoach } from "../hooks/useAICoach";

export function AICoachChat() {
  const { messages, input, setInput, isTyping, handleSend } = useAICoach();

  return (
    <div className="flex-1 glass-card rounded-3xl flex flex-col overflow-hidden" role="log" aria-label="Chat messages">
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
              {msg.role === 'user' ? <User className="w-5 h-5" aria-label="User" /> : <Bot className="w-5 h-5" aria-label="AI Coach" />}
            </div>
            <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-secondary/50 border border-border/50 text-foreground rounded-tl-none'}`}>
              <p className="leading-relaxed">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[80%]">
             <div className="w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center bg-secondary text-secondary-foreground">
               <Bot className="w-5 h-5" aria-hidden="true" />
             </div>
             <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 text-foreground rounded-tl-none flex items-center">
               <Loader2 className="w-5 h-5 animate-spin" aria-label="AI is typing" />
             </div>
          </motion.div>
        )}
      </div>

      <div className="p-4 border-t border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask for eco-friendly lifestyle suggestions..."
            className="flex-1 p-4 rounded-full bg-background border border-border focus:border-primary outline-none transition-colors"
            aria-label="Message input"
            disabled={isTyping}
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <Send className="w-5 h-5 ml-1" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
