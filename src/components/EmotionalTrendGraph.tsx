import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import type { EmotionScores } from "@/lib/emotionEngine";

interface EmotionalTrendGraphProps {
  currentScores: EmotionScores;
}

const EmotionalTrendGraph = ({ currentScores }: EmotionalTrendGraphProps) => {
  // Generate mock historical data points ending with current scores
  const points = 7;
  const emotions: { key: keyof EmotionScores; color: string; label: string }[] = [
    { key: "sadness", color: "hsl(210 70% 75%)", label: "Sadness" },
    { key: "hope", color: "hsl(170 40% 60%)", label: "Hope" },
    { key: "anxiety", color: "hsl(270 50% 70%)", label: "Anxiety" },
  ];

  const generatePath = (finalValue: number, variance: number) => {
    const vals: number[] = [];
    for (let i = 0; i < points; i++) {
      if (i === points - 1) {
        vals.push(finalValue);
      } else {
        vals.push(Math.max(0.05, Math.min(0.95, finalValue + (Math.random() - 0.5) * variance)));
      }
    }

    const w = 500;
    const h = 120;
    const stepX = w / (points - 1);

    return vals
      .map((v, i) => {
        const x = i * stepX;
        const y = h - v * h;
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  };

  return (
    <div className="glass-surface p-6 hover-lift">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span className="micro-label">Emotional Trend</span>
        </div>
        <div className="flex gap-3">
          {emotions.map((e) => (
            <div key={e.key} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: e.color }} />
              <span className="text-[10px] text-muted-foreground">{e.label}</span>
            </div>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 500 120" className="w-full" preserveAspectRatio="none">
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((y) => (
          <line
            key={y}
            x1={0}
            y1={120 - y * 120}
            x2={500}
            y2={120 - y * 120}
            stroke="hsl(240 15% 88%)"
            strokeWidth={0.5}
          />
        ))}

        {emotions.map((e) => (
          <motion.path
            key={e.key}
            d={generatePath(currentScores[e.key], 0.2)}
            fill="none"
            stroke={e.color}
            strokeWidth={2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        ))}
      </svg>

      <div className="flex justify-between mt-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"].map((day) => (
          <span key={day} className="text-[9px] text-muted-foreground/60">{day}</span>
        ))}
      </div>
    </div>
  );
};

export default EmotionalTrendGraph;
