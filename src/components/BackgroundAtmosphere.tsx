import { motion } from "framer-motion";

const BackgroundAtmosphere = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-background" />

      {/* Aura orbs */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, hsl(270 50% 80% / 0.4) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 10, 0],
          scale: [1, 1.05, 0.98, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[-30%] right-[-15%] w-[60vw] h-[60vw] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, hsl(210 70% 80% / 0.35) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -25, 15, 0],
          y: [0, 20, -15, 0],
          scale: [1, 0.97, 1.03, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[40%] left-[50%] w-[40vw] h-[40vw] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, hsl(170 40% 70% / 0.3) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 20, -10, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default BackgroundAtmosphere;
