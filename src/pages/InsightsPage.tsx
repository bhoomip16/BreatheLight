import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Brain, Activity, PieChart } from "lucide-react";
import BackgroundAtmosphere from "@/components/BackgroundAtmosphere";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
};

const emotionData = [
  { label: "Sadness", value: 35, color: "hsl(210 70% 75%)" },
  { label: "Anxiety", value: 25, color: "hsl(270 50% 70%)" },
  { label: "Hope", value: 55, color: "hsl(170 40% 60%)" },
  { label: "Anger", value: 15, color: "hsl(25 80% 65%)" },
  { label: "Loneliness", value: 20, color: "hsl(240 30% 70%)" },
];

const InsightsPage = () => {
  return (
    <div className="min-h-screen relative noise-overlay">
      <BackgroundAtmosphere />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-12">
        <motion.header
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="micro-label">Insights Dashboard</span>
          </div>
          <h1 className="text-2xl font-display font-medium text-foreground/90">
            Emotional Patterns & Trends
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Long-term analysis of your emotional landscape
          </p>
        </motion.header>

        <motion.div
          className="grid grid-cols-12 gap-5"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Top stats */}
          {[
            { label: "Total Analyses", value: "24", sub: "sessions" },
            { label: "Avg Sentiment", value: "Neutral", sub: "balanced" },
            { label: "Risk Trend", value: "Low", sub: "stable" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="col-span-12 md:col-span-4 glass-surface p-5 hover-lift"
            >
              <span className="micro-label">{stat.label}</span>
              <p className="text-2xl font-display font-medium text-foreground/90 mt-2">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
            </motion.div>
          ))}

          {/* Emotional Trend Graph */}
          <motion.div variants={item} className="col-span-12 lg:col-span-8 glass-surface-elevated p-6 hover-lift">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="micro-label">Emotional Trend</span>
            </div>
            <svg viewBox="0 0 500 150" className="w-full" preserveAspectRatio="none">
              {[0.25, 0.5, 0.75].map((y) => (
                <line key={y} x1={0} y1={150 - y * 150} x2={500} y2={150 - y * 150} stroke="hsl(240 15% 88%)" strokeWidth={0.5} />
              ))}
              <motion.path
                d="M 0 100 C 50 80, 100 110, 150 90 C 200 70, 250 50, 300 65 C 350 80, 400 40, 500 55"
                fill="none"
                stroke="hsl(170 40% 60%)"
                strokeWidth={2.5}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <motion.path
                d="M 0 60 C 50 70, 100 50, 150 80 C 200 100, 250 85, 300 95 C 350 70, 400 90, 500 75"
                fill="none"
                stroke="hsl(210 70% 75%)"
                strokeWidth={2}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
              />
              <motion.path
                d="M 0 120 C 50 110, 100 130, 150 115 C 200 100, 250 120, 300 105 C 350 110, 400 95, 500 100"
                fill="none"
                stroke="hsl(270 50% 70%)"
                strokeWidth={1.5}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
              />
            </svg>
            <div className="flex justify-between mt-3">
              {["Week 1", "Week 2", "Week 3", "Week 4"].map((w) => (
                <span key={w} className="text-[9px] text-muted-foreground/50">{w}</span>
              ))}
            </div>
            <div className="flex gap-4 mt-3">
              {[
                { label: "Hope", color: "hsl(170 40% 60%)" },
                { label: "Sadness", color: "hsl(210 70% 75%)" },
                { label: "Anxiety", color: "hsl(270 50% 70%)" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-[10px] text-muted-foreground">{l.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Emotion Distribution */}
          <motion.div variants={item} className="col-span-12 lg:col-span-4 glass-surface p-6 hover-lift">
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="w-4 h-4 text-primary" />
              <span className="micro-label">Emotion Distribution</span>
            </div>
            <div className="flex items-center justify-center py-4">
              <svg viewBox="0 0 120 120" className="w-28 h-28">
                <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(240 15% 90%)" strokeWidth="10" />
                <motion.circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="hsl(170 40% 60%)"
                  strokeWidth="10"
                  strokeDasharray={`${55 * 3.14} ${100 * 3.14}`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  initial={{ strokeDashoffset: 314 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5 }}
                />
                <motion.circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="hsl(210 70% 75%)"
                  strokeWidth="10"
                  strokeDasharray={`${35 * 3.14} ${100 * 3.14}`}
                  strokeLinecap="round"
                  transform="rotate(108 60 60)"
                  initial={{ strokeDashoffset: 314 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                />
                <text x="60" y="58" textAnchor="middle" dominantBaseline="middle" fontSize="11" fill="hsl(240 10% 30%)" fontFamily="Outfit">55%</text>
                <text x="60" y="72" textAnchor="middle" fontSize="8" fill="hsl(240 8% 50%)" fontFamily="Plus Jakarta Sans">Non-Depression</text>
              </svg>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent-teal" />
                <span className="text-[10px] text-muted-foreground">Non-Depression</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent-blue" />
                <span className="text-[10px] text-muted-foreground">Depression</span>
              </div>
            </div>
          </motion.div>

          {/* Multi-Emotion Frequency */}
          <motion.div variants={item} className="col-span-12 lg:col-span-7 glass-surface p-6 hover-lift">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-primary" />
              <span className="micro-label">Multi-Emotion Frequency</span>
            </div>
            <div className="space-y-3">
              {emotionData.map((emotion) => (
                <div key={emotion.label} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-20 text-right">{emotion.label}</span>
                  <div className="flex-1 h-5 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: emotion.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${emotion.value}%` }}
                      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground w-10">{emotion.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Pattern Insight */}
          <motion.div variants={item} className="col-span-12 lg:col-span-5 glass-surface-elevated p-6 hover-lift">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <span className="micro-label">Pattern Detected</span>
            </div>
            <div className="space-y-4">
              <div className="glass-surface-subtle p-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  "Higher stress observed during evenings. Hope levels peak mid-week."
                </p>
              </div>
              <div className="glass-surface-subtle p-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  "Loneliness indicators have decreased 12% compared to last week."
                </p>
              </div>
              <div className="glass-surface-subtle p-4">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  "Overall emotional trajectory is positive. Consistency in journaling supports clarity."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Emotion Timeline */}
          <motion.div variants={item} className="col-span-12 glass-surface p-6 hover-lift">
            <span className="micro-label mb-4 block">Daily Emotion Timeline</span>
            <div className="relative flex items-center justify-between">
              <div className="absolute top-4 left-8 right-8 h-px bg-border/50" />
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                <motion.div
                  key={day}
                  className="relative flex flex-col items-center gap-2 z-10"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                >
                  <motion.div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{
                      backgroundColor: ["hsl(210 70% 75%)", "hsl(270 50% 70%)", "hsl(170 40% 60%)", "hsl(170 40% 60%)", "hsl(25 80% 65%)", "hsl(210 70% 75%)", "hsl(170 40% 60%)"][i],
                    }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                  />
                  <span className="micro-label">{day}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <footer className="mt-10 text-center">
          <p className="micro-label" style={{ opacity: 0.4 }}>
            Insights generated from 24 analysis sessions · Data is for awareness only
          </p>
        </footer>
      </div>
    </div>
  );
};

export default InsightsPage;
