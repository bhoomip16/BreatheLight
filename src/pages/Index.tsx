import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import BackgroundAtmosphere from "@/components/BackgroundAtmosphere";
import ThoughtInput from "@/components/ThoughtInput";
import MoodSlider from "@/components/MoodSlider";
import RadialEmotionSpectrum from "@/components/RadialEmotionSpectrum";
import AIInsightPanel from "@/components/AIInsightPanel";
import RiskDial from "@/components/RiskDial";
import EmotionalTrendGraph from "@/components/EmotionalTrendGraph";
import EmotionTimeline from "@/components/EmotionTimeline";
import SupportEngine from "@/components/SupportEngine";
import { analyzeText, analyzeMoodOnly, defaultEmotionState, type EmotionState } from "@/lib/emotionEngine";

type AppPhase = "idle" | "analyzing" | "revealed";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
};

const Index = () => {
  const [phase, setPhase] = useState<AppPhase>("idle");
  const [moodScore, setMoodScore] = useState(5);
  const [emotionState, setEmotionState] = useState<EmotionState>(defaultEmotionState);
  const [lastText, setLastText] = useState("");

  const handleMoodChange = useCallback((value: number) => {
    setMoodScore(value);
    if (lastText) {
      // Re-analyze with new mood
      setEmotionState(analyzeText(lastText, value));
    } else if (phase === "idle") {
      // Mood-only preview — partially reveal dashboard
      setEmotionState(analyzeMoodOnly(value));
    }
  }, [lastText, phase]);

  const handleAnalyze = useCallback((text: string) => {
    if (text === "") {
      setPhase("idle");
      setLastText("");
      setEmotionState(defaultEmotionState);
      return;
    }
    setLastText(text);
    setPhase("analyzing");

    setTimeout(() => {
      const result = analyzeText(text, moodScore);
      setEmotionState(result);
      setPhase("revealed");
    }, 3000);
  }, [moodScore]);

  const dashboardOpacity = phase === "idle" ? 0.45 : phase === "analyzing" ? 0.7 : 1;
  const aiState = phase === "idle" ? "awaiting" as const : phase === "analyzing" ? "analyzing" as const : "complete" as const;

  return (
    <div className="min-h-screen relative noise-overlay">
      <BackgroundAtmosphere />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-12">
        {/* Header */}
        <motion.header
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="micro-label">BreatheLight</span>
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground/90">
            Emotional Intelligence Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {phase === "idle"
              ? "Begin by sharing how you feel"
              : phase === "analyzing"
              ? "Processing your emotional landscape…"
              : <>Live analysis · <span className="font-mono-data">Confidence {emotionState.confidence}%</span></>}
          </p>
        </motion.header>

        {/* Input Zone: Journal + Mood Slider */}
        <motion.div
          className="mb-6 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ThoughtInput
            onAnalyze={handleAnalyze}
            isAnalyzing={phase === "analyzing"}
            isComplete={phase === "revealed"}
          />
          {phase !== "revealed" && (
            <motion.div
              className="glass-surface p-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <MoodSlider value={moodScore} onChange={handleMoodChange} disabled={phase === "analyzing"} />
            </motion.div>
          )}
        </motion.div>

        {/* Dashboard */}
        <motion.div
          animate={{ opacity: dashboardOpacity, filter: phase === "idle" ? "blur(1px)" : "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="grid grid-cols-12 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={item}
              className="col-span-12 lg:col-span-8 glass-surface-elevated p-8 flex items-center justify-center"
            >
              <RadialEmotionSpectrum scores={emotionState.scores} />
            </motion.div>

            <motion.div variants={item} className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <AIInsightPanel state={aiState} keywords={emotionState.keywords} insight={emotionState.insight} />
              <RiskDial level={emotionState.riskLevel} />
            </motion.div>

            <motion.div variants={item} className="col-span-12 lg:col-span-8">
              <EmotionalTrendGraph currentScores={emotionState.scores} />
            </motion.div>

            <motion.div variants={item} className="col-span-12 lg:col-span-4">
              <SupportEngine message={emotionState.supportMessage.message} tone={emotionState.supportMessage.tone} />
            </motion.div>

            <motion.div variants={item} className="col-span-12">
              <EmotionTimeline currentScores={emotionState.scores} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mood slider in revealed state — compact inline */}
        {phase === "revealed" && (
          <motion.div
            className="mt-6 glass-surface p-4 max-w-md mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <MoodSlider value={moodScore} onChange={handleMoodChange} />
          </motion.div>
        )}

        <motion.footer
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="micro-label" style={{ opacity: 0.4 }}>
            {phase === "revealed"
              ? `Emotion Analysis Confidence: ${emotionState.confidence}% · ${emotionState.keywords.length} Detected Patterns · Session Active`
              : "Awaiting emotional input to begin analysis"}
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
