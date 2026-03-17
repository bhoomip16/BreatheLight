import { motion } from "framer-motion";
import { Brain, Tag } from "lucide-react";

interface AIInsightPanelProps {
  state: "awaiting" | "analyzing" | "complete";
  keywords: string[];
  insight: string;
}

const AIInsightPanel = ({ state, keywords, insight }: AIInsightPanelProps) => {
  return (
    <div className="glass-surface p-6 hover-lift">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-4 h-4 text-primary" />
        <span className="micro-label">AI Insight</span>
      </div>

      {state === "awaiting" && (
        <p className="text-sm text-muted-foreground">Awaiting your thoughts to begin analysis…</p>
      )}

      {state === "analyzing" && (
        <motion.p
          className="text-sm text-muted-foreground"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Processing emotional landscape…
        </motion.p>
      )}

      {state === "complete" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-3"
        >
          <p className="text-sm text-foreground/80 leading-relaxed">{insight}</p>

          {keywords.length > 0 && (
            <div>
              <div className="flex items-center gap-1 mb-2">
                <Tag className="w-3 h-3 text-muted-foreground" />
                <span className="micro-label">Detected Patterns</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 text-[11px] font-medium bg-primary/10 text-primary rounded-full"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default AIInsightPanel;
