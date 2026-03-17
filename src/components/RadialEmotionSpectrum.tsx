import { motion } from "framer-motion";
import type { EmotionScores } from "@/lib/emotionEngine";

interface RadialEmotionSpectrumProps {
  scores: EmotionScores;
}

const emotions: { key: keyof EmotionScores; label: string; color: string; angle: number }[] = [
  { key: "sadness", label: "Sadness", color: "hsl(210, 70%, 75%)", angle: -90 },
  { key: "anxiety", label: "Anxiety", color: "hsl(270, 50%, 70%)", angle: -18 },
  { key: "anger", label: "Anger", color: "hsl(25, 80%, 65%)", angle: 54 },
  { key: "loneliness", label: "Loneliness", color: "hsl(240, 30%, 70%)", angle: 126 },
  { key: "hope", label: "Hope", color: "hsl(170, 40%, 60%)", angle: 198 },
];

const RadialEmotionSpectrum = ({ scores }: RadialEmotionSpectrumProps) => {
  const cx = 200;
  const cy = 200;
  const maxR = 150;

  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        {/* Background rings */}
        {[0.25, 0.5, 0.75, 1].map((ring) => (
          <circle
            key={ring}
            cx={cx}
            cy={cy}
            r={maxR * ring}
            fill="none"
            stroke="hsl(240 15% 85%)"
            strokeWidth={0.5}
            opacity={0.4}
          />
        ))}

        {/* Emotion arcs */}
        {emotions.map((emotion, i) => {
          const value = scores[emotion.key];
          const r = maxR * Math.max(value, 0.08);
          const rad = (emotion.angle * Math.PI) / 180;
          const endX = cx + Math.cos(rad) * r;
          const endY = cy + Math.sin(rad) * r;

          return (
            <g key={emotion.key}>
              {/* Glow */}
              <motion.circle
                cx={endX}
                cy={endY}
                r={8 + value * 12}
                fill={emotion.color}
                opacity={0.15}
                animate={{ r: [8 + value * 12, 12 + value * 14, 8 + value * 12] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Line from center */}
              <motion.line
                x1={cx}
                y1={cy}
                x2={endX}
                y2={endY}
                stroke={emotion.color}
                strokeWidth={2}
                opacity={0.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.15 }}
              />

              {/* Node */}
              <motion.circle
                cx={endX}
                cy={endY}
                r={5}
                fill={emotion.color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              />

              {/* Label */}
              <text
                x={cx + Math.cos(rad) * (maxR + 20)}
                y={cy + Math.sin(rad) * (maxR + 20)}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="hsl(240 10% 40%)"
                fontSize="10"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="500"
              >
                {emotion.label}
              </text>

              {/* Value */}
              <text
                x={cx + Math.cos(rad) * (maxR + 20)}
                y={cy + Math.sin(rad) * (maxR + 20) + 14}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="hsl(240 8% 50%)"
                fontSize="9"
                fontFamily="monospace"
              >
                {(value * 100).toFixed(0)}%
              </text>
            </g>
          );
        })}

        {/* Center label */}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="hsl(240 10% 30%)"
          fontSize="11"
          fontFamily="Outfit, sans-serif"
          fontWeight="500"
        >
          Emotional
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="hsl(240 10% 30%)"
          fontSize="11"
          fontFamily="Outfit, sans-serif"
          fontWeight="500"
        >
          Fingerprint
        </text>
      </svg>
    </div>
  );
};

export default RadialEmotionSpectrum;
