import { motion } from "framer-motion";

interface MoodSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const moodLabels = ["Very Low", "Low", "Below Avg", "Moderate", "Neutral", "Okay", "Good", "Great", "Very Good", "Excellent", "Peak"];

const MoodSlider = ({ value, onChange, disabled }: MoodSliderProps) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="micro-label">Current Mood</span>
        <span className="text-sm font-display font-medium text-foreground/80">
          {moodLabels[value]} · {value}/10
        </span>
      </div>

      <div className="relative">
        <div
          className="absolute top-1/2 -translate-y-1/2 h-2 rounded-full left-0 right-0"
          style={{
            background: "linear-gradient(to right, hsl(170 40% 60%), hsl(210 70% 75%), hsl(270 50% 60%))",
            opacity: 0.3,
          }}
        />
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={disabled}
          className="relative w-full h-2 appearance-none bg-transparent cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_10px_2px_hsl(270_50%_60%_/_0.3)] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary/40 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-200 [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary/40 [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:bg-transparent"
        />
      </div>

      <div className="flex justify-between">
        {[0, 5, 10].map((tick) => (
          <motion.span
            key={tick}
            className="micro-label"
            animate={{ color: value === tick ? "hsl(270 50% 60%)" : "hsl(240 8% 50%)" }}
          >
            {tick === 0 ? "Low" : tick === 5 ? "Mid" : "High"}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default MoodSlider;
