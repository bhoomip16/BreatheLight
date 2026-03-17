import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface SupportEngineProps {
  message: string;
  tone: "gentle" | "encouraging" | "grounding";
}

const SupportEngine = ({ message, tone }: SupportEngineProps) => {
  return (
    <motion.div
      className="glass-surface p-6 hover-lift flex flex-col justify-between h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-4 h-4 text-primary" />
          <span className="micro-label">Support · {tone}</span>
        </div>
        <p className="text-sm text-foreground/80 leading-relaxed">{message}</p>
      </div>

      <p className="micro-label mt-4" style={{ opacity: 0.5 }}>
        This is an AI-based awareness tool, not a clinical diagnosis.
      </p>
    </motion.div>
  );
};

export default SupportEngine;
