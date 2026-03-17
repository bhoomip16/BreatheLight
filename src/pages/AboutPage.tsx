import { motion } from "framer-motion";
import { Brain, PenTool, BarChart3, Shield, Heart, Sparkles } from "lucide-react";
import BackgroundAtmosphere from "@/components/BackgroundAtmosphere";

const steps = [
  { icon: PenTool, title: "Input Text", description: "Share your thoughts in a private, judgment-free space" },
  { icon: Brain, title: "AI Analyzes", description: "Our emotion engine detects patterns across 5 dimensions" },
  { icon: BarChart3, title: "Insights Generated", description: "Receive visual emotional fingerprints and trend analysis" },
];

const features = [
  { icon: Brain, title: "Multi-Emotion Detection", description: "Simultaneously detects sadness, anxiety, anger, loneliness, and hope from natural language." },
  { icon: BarChart3, title: "Trend Analysis", description: "Track emotional patterns over time with smooth visual curves and historical data." },
  { icon: Shield, title: "Risk Monitoring", description: "Non-alarming risk assessment using warm amber indicators, never harsh red alerts." },
  { icon: Sparkles, title: "AI Insights", description: "Thoughtful, empathetic interpretations that mirror your emotional landscape." },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutPage = () => {
  return (
    <div className="min-h-screen relative noise-overlay">
      <BackgroundAtmosphere />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        {/* Intro */}
        <motion.section
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="micro-label mb-4 block">About</span>
          <h1 className="text-3xl md:text-4xl font-display font-medium text-foreground/90 mb-4">
            About BreatheLight
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            BreatheLight is an AI-powered mental health awareness tool designed to help individuals understand their emotions through text. It combines emotional sensitivity with data-driven insights.
          </p>
        </motion.section>

        {/* How it works */}
        <motion.section
          className="mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-display font-medium text-foreground/80 text-center mb-8">
            How It Works
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-4">
            {steps.map((step, i) => (
              <motion.div key={step.title} variants={item} className="flex-1 w-full">
                <div className="glass-surface p-6 text-center hover-lift h-full">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="micro-label mb-2 block">Step {i + 1}</span>
                  <h3 className="font-display font-medium text-foreground/90 text-sm mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block text-center text-muted-foreground/30 text-2xl mt-3">→</div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          className="mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-display font-medium text-foreground/80 text-center mb-8">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="glass-surface p-6 hover-lift"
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
          </div>
        </motion.section>

        {/* Disclaimer */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="glass-surface-subtle p-6 text-center border-risk-high/20">
            <Shield className="w-5 h-5 text-risk-high mx-auto mb-3" />
            <p className="text-sm text-foreground/70 font-medium mb-1">Important Disclaimer</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This is an AI-based awareness tool, not a medical or clinical diagnosis tool. If you are experiencing a mental health crisis, please contact a qualified professional or helpline.
            </p>
          </div>
        </motion.section>

        {/* Closing */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Heart className="w-5 h-5 text-primary mx-auto mb-3" />
          <p className="text-sm text-foreground/60 italic leading-relaxed max-w-md mx-auto">
            "Built with the intention to support awareness, not replace care. Your emotions deserve to be understood."
          </p>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutPage;
