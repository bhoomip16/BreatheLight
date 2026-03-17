import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { EmotionScores } from "@/lib/emotionEngine";

interface EmotionTimelineProps {
  currentScores: EmotionScores;
}

const EmotionTimeline = ({ currentScores }: EmotionTimelineProps) => {
  const dominant = (Object.entries(currentScores) as [keyof EmotionScores, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const colorMap: Record<keyof EmotionScores, string> = {
    sadness: "hsl(210 70% 75%)",
    anxiety: "hsl(270 50% 70%)",
    anger: "hsl(25 80% 65%)",
    loneliness: "hsl(240 30% 70%)",
    hope: "hsl(170 40% 60%)",
  };

  const timePoints = [
    { time: "Earlier", emotions: dominant.map(([k]) => k) },
    { time: "Recent", emotions: dominant.map(([k]) => k).reverse() },
    { time: "Now", emotions: dominant.map(([k]) => k) },
  ];

  return (
    <div className="glass-surface p-6 hover-lift">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-4 h-4 text-primary" />
        <span className="micro-label">Emotion Timeline</span>
      </div>

      <div className="relative flex items-center justify-between">
        {/* Connecting line */}
        <div className="absolute top-4 left-8 right-8 h-px bg-border" />

        {timePoints.map((tp, i) => (
          <motion.div
            key={tp.time}
            className="relative flex flex-col items-center gap-2 z-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.15 }}
          >
            <div className="flex gap-1">
              {tp.emotions.slice(0, 2).map((emotion, j) => (
                <motion.div
                  key={`${emotion}-${j}`}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colorMap[emotion] }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, delay: j * 0.5, repeat: Infinity }}
                />
              ))}
            </div>
            <span className="micro-label mt-1">{tp.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EmotionTimeline;
