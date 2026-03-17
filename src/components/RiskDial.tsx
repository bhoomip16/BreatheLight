import { motion } from "framer-motion";
import { Shield } from "lucide-react";

interface RiskDialProps {
  level: "low" | "medium" | "high";
}

const config = {
  low: { label: "Low Risk", color: "text-accent-teal", bg: "bg-accent-teal/10", arc: 0.25 },
  medium: { label: "Moderate", color: "text-risk-medium", bg: "bg-risk-medium/10", arc: 0.55 },
  high: { label: "Elevated", color: "text-risk-high", bg: "bg-risk-high/10", arc: 0.85 },
};

const RiskDial = ({ level }: RiskDialProps) => {
  const c = config[level];
  const circumference = 2 * Math.PI * 35;
  const dashOffset = circumference * (1 - c.arc);

  return (
    <div className="glass-surface p-6 hover-lift">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-4 h-4 text-primary" />
        <span className="micro-label">Risk Assessment</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r="35" fill="none" stroke="hsl(240 15% 90%)" strokeWidth="4" />
            <motion.circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke={level === "low" ? "hsl(170 40% 60%)" : level === "medium" ? "hsl(40 70% 55%)" : "hsl(25 80% 60%)"}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 1.2, ease: [0.32, 0, 0.67, 0] }}
            />
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-xs font-medium ${c.color}`}>
            {Math.round(c.arc * 100)}%
          </span>
        </div>

        <div>
          <p className={`text-sm font-medium ${c.color}`}>{c.label}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {level === "low" ? "No concerning patterns detected" : level === "medium" ? "Some patterns worth noting" : "Consider reaching out for support"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RiskDial;
