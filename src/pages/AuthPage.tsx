import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import BackgroundAtmosphere from "@/components/BackgroundAtmosphere";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only — navigate to analyze page
    navigate("/analyze");
  };

  return (
    <div className="min-h-screen relative noise-overlay flex items-center justify-center">
      <BackgroundAtmosphere />

      <motion.div
        className="relative z-10 w-full max-w-md px-6"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.32, 0, 0.67, 0] }}
      >
        <div className="glass-surface-elevated p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <motion.div
                className="w-3 h-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <h1 className="text-2xl font-display font-medium text-foreground/90">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {isLogin ? "Your safe space awaits" : "Begin your journey of self-awareness"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="micro-label mb-1.5 block">Full Name</label>
                <Input
                  type="text"
                  placeholder="Your name"
                  className="bg-white/30 border-white/20 rounded-xl h-11 focus:border-primary/30 placeholder:text-muted-foreground/50"
                />
              </div>
            )}

            <div>
              <label className="micro-label mb-1.5 block">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="bg-white/30 border-white/20 rounded-xl h-11 focus:border-primary/30 placeholder:text-muted-foreground/50"
              />
            </div>

            <div>
              <label className="micro-label mb-1.5 block">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-white/30 border-white/20 rounded-xl h-11 focus:border-primary/30 placeholder:text-muted-foreground/50"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary/90 hover:bg-primary text-primary-foreground rounded-xl h-11"
            >
              {isLogin ? "Continue" : "Create Account"}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border/50" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border/50" />
          </div>

          {/* Google button */}
          <Button
            variant="outline"
            className="w-full rounded-xl h-11 bg-white/20 border-white/20 hover:bg-white/30 text-foreground/80"
            onClick={() => navigate("/analyze")}
          >
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>

          {/* Toggle */}
          <p className="text-center text-sm text-muted-foreground mt-5">
            {isLogin ? "New here? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              {isLogin ? "Create account" : "Sign in"}
            </button>
          </p>

          {/* Trust signals */}
          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <p className="text-[10px] text-muted-foreground/50">
              Your data stays private · This is a safe space
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
