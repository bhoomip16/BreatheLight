import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThoughtInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
  isComplete: boolean;
}

const ThoughtInput = ({ onAnalyze, isAnalyzing, isComplete }: ThoughtInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) {
      onAnalyze(text.trim());
    }
  };

  const handleReset = () => {
    setText("");
    onAnalyze("");
  };

  return (
    <div className="glass-surface-elevated p-8">
      <div className="mb-4">
        <h2 className="text-lg font-display font-medium text-foreground/90">
          Share your thoughts
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          This space is private and judgment-free.
        </p>
      </div>

      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isAnalyzing}
          placeholder="Write freely. The words are yours; the patterns are here to help you see."
          className="w-full min-h-[140px] bg-white/30 backdrop-blur-sm border border-white/20 rounded-[16px] p-5 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/30 resize-none font-body text-sm leading-relaxed transition-all duration-300 breath-pulse disabled:opacity-50"
        />
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="micro-label">
          {text.length > 0 ? `${text.split(/\s+/).filter(Boolean).length} words` : "Awaiting input"}
        </span>

        <div className="flex gap-3">
          {isComplete && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
              New reflection
            </Button>
          )}

          <motion.div
            animate={text.length > 10 && !isAnalyzing ? { boxShadow: ["0 0 0 0 hsl(270 50% 60% / 0)", "0 0 20px 4px hsl(270 50% 60% / 0.2)", "0 0 0 0 hsl(270 50% 60% / 0)"] } : {}}
            transition={{ duration: 3, repeat: Infinity }}
            className="rounded-lg"
          >
            <Button
              onClick={handleSubmit}
              disabled={text.trim().length < 3 || isAnalyzing}
              className="bg-primary/90 hover:bg-primary text-primary-foreground rounded-lg px-6"
            >
              {isAnalyzing ? (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Analyzing…
                </motion.span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-1" />
                  Analyze Thoughts
                </>
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ThoughtInput;
