import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { FileText, Shield, CreditCard, HeartPulse } from "lucide-react";

export function AnimatedPhone() {
  const controls = useAnimation();
  const [isTapped, setIsTapped] = useState(false);

  useEffect(() => {
    const sequence = async () => {
      // Loop forever
      while (true) {
        setIsTapped(false);
        // Reset state
        await controls.start("hidden");
        
        // Wait a bit
        await new Promise(r => setTimeout(r, 1000));
        
        // Bring in the key
        await controls.start("keyApproach");
        
        // Tap moment
        setIsTapped(true);
        await new Promise(r => setTimeout(r, 300)); // Ripple effect duration
        
        // Reveal documents
        await controls.start("docsReveal");
        
        // Hold the view
        await new Promise(r => setTimeout(r, 4000));
        
        // Key leaves
        await controls.start("keyLeave");
      }
    };

    sequence();
  }, [controls]);

  const docVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    docsReveal: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.15, type: "spring", stiffness: 300, damping: 24 }
    })
  };

  const keyVariants = {
    hidden: { x: 100, y: -50, opacity: 0, scale: 0.8 },
    keyApproach: { 
      x: 0, 
      y: 0, 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    },
    keyLeave: {
      x: 100,
      y: -50,
      opacity: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="relative w-full max-w-[320px] aspect-[1/2] mx-auto z-10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-primary/20 blur-[100px] rounded-full -z-20 pointer-events-none" />

      {/* The Phone Body */}
      <div className="absolute inset-0 rounded-[40px] border-[6px] border-[#1a1a24] bg-gradient-to-b from-[#0a0a0f] to-[#050508] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
        
        {/* Notch / Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1a1a24] rounded-full z-20 flex items-center justify-between px-2">
          <div className="w-2 h-2 rounded-full bg-white/10" />
          <div className="w-2 h-2 rounded-full bg-white/10" />
        </div>

        {/* Screen Content */}
        <div className="relative h-full w-full p-6 pt-16 flex flex-col gap-4 z-10">
          
          <motion.div 
            animate={controls}
            variants={{
              hidden: { opacity: 1 },
              docsReveal: { opacity: 0 }
            }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 animate-pulse">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <p className="text-white/40 text-sm">Ready to scan<br/>Tap Sempl Key</p>
          </motion.div>

          <div className="flex-1 flex flex-col gap-3 justify-end pb-4">
            {[
              { icon: CreditCard, title: "Driver's License", color: "text-blue-400", bg: "bg-blue-400/10" },
              { icon: FileText, title: "Passport", color: "text-purple-400", bg: "bg-purple-400/10" },
              { icon: HeartPulse, title: "Medical ID", color: "text-red-400", bg: "bg-red-400/10" }
            ].map((doc, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={docVariants}
                animate={controls}
                initial="hidden"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 backdrop-blur-md shadow-lg"
              >
                <div className={`w-10 h-10 rounded-full ${doc.bg} flex items-center justify-center`}>
                  <doc.icon className={`w-5 h-5 ${doc.color}`} />
                </div>
                <div>
                  <div className="h-2 w-16 bg-white/20 rounded mb-2" />
                  <div className="text-sm font-medium text-white">{doc.title}</div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Glossy Reflection */}
        <div className="absolute top-0 left-[-50%] w-[200%] h-[30%] bg-gradient-to-b from-white/[0.03] to-transparent -rotate-12 pointer-events-none z-30" />
      </div>

      {/* The Physical Key + Tap Effect */}
      <motion.div 
        className="absolute top-1/3 -right-12 z-30 flex items-center"
        variants={keyVariants}
        initial="hidden"
        animate={controls}
      >
        {isTapped && (
          <div className="absolute right-12 w-24 h-24 -translate-y-1/2 top-1/2">
            <div className="absolute inset-0 rounded-full border-2 border-primary animate-[ping_1s_cubic-bezier(0,0,0.2,1)_1]" />
            <div className="absolute inset-2 rounded-full border-2 border-primary/50 animate-[ping_1s_cubic-bezier(0,0,0.2,1)_1_150ms]" />
          </div>
        )}
        
        <div className="w-14 h-20 rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-600 shadow-2xl flex items-center justify-center relative">
          <div className="absolute top-2 w-6 h-2 rounded-full bg-black/40 border border-white/10" />
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-black/20">
            <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
