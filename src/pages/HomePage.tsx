import { motion } from "framer-motion";
import { Brain, TrendingUp, Shield, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BackgroundAtmosphere from "@/components/BackgroundAtmosphere";

const features = [
  {
    icon: Brain,
    title: "Multi-Emotion Detection",
    description: "Detects sadness, anxiety, anger, loneliness, and hope from your words.",
  },
  {
    icon: TrendingUp,
    title: "Emotion Timeline",
    description: "Track emotional patterns and see how your feelings evolve over time.",
  },
  {
    icon: Shield,
    title: "Risk Monitoring",
    description: "Gentle, non-alarming risk assessment using warm amber indicators.",
  },
  {
    icon: Sparkles,
    title: "AI Insights",
    description: "Thoughtful interpretations that mirror your emotions, never judge.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
};

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative noise-overlay">
      <BackgroundAtmosphere />

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.32, 0, 0.67, 0] }}
          >
            <div className="flex justify-center mb-6">
              <motion.div
                className="w-20 h-20 rounded-full"
                style={{
                  background: "radial-gradient(circle, hsl(270 50% 70% / 0.4) 0%, hsl(210 70% 80% / 0.2) 60%, transparent 100%)",
                }}
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.6, 0.9, 0.6],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground/90 mb-5 leading-tight">
              Understand Your Mind,
              <br />
              <span className="text-primary">Gently.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              AI-powered emotional awareness through your words. A calm, intelligent space to reflect and understand.
            </p>

            <div className="flex justify-center gap-4">
              <Button
                onClick={() => navigate("/analyze")}
                className="bg-primary/90 hover:bg-primary text-primary-foreground rounded-xl px-8 py-6 text-base"
              >
                Start Analysis
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="ghost"
                onClick={() => navigate("/about")}
                className="rounded-xl px-6 py-6 text-base text-muted-foreground hover:text-foreground"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Feature Cards */}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="glass-surface p-6 hover-lift cursor-default"
              >
                <feature.icon className="w-5 h-5 text-primary mb-3" />
                <h3 className="font-display font-medium text-foreground/90 text-sm mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Emotional Message */}
        <section className="max-w-3xl mx-auto px-6 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="glass-surface-subtle p-10">
              <p className="text-lg font-display text-foreground/70 leading-relaxed">
                "Your thoughts matter. Awareness is the first step toward understanding yourself."
              </p>
            </div>
          </motion.div>
        </section>

        {/* Dashboard Preview */}
        <section className="max-w-4xl mx-auto px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="glass-surface-elevated p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60 z-10" />
              <div className="blur-[2px] opacity-60">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {["Emotion State", "Risk Level", "Sentiment"].map((label) => (
                    <div key={label} className="glass-surface-subtle p-4 text-center">
                      <span className="micro-label">{label}</span>
                      <div className="h-8 bg-primary/10 rounded-lg mt-2" />
                    </div>
                  ))}
                </div>
                <div className="h-40 bg-primary/5 rounded-[16px]" />
              </div>
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <p className="text-sm text-muted-foreground font-display">
                  See your emotional patterns over time
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto px-6 pb-10 text-center">
          <p className="micro-label" style={{ opacity: 0.4 }}>
            BreatheLight is an AI-based awareness tool, not a clinical diagnosis. Built with intention to support, not replace care.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
