import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedPhone } from "@/components/AnimatedPhone";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 mask-image:linear-gradient(to_bottom,transparent,black,transparent)" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 text-center lg:text-left pt-12 lg:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-white/80 w-fit mx-auto lg:mx-0 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            The future of document storage
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1]">
            <span className="text-gradient">One Tap Access to Your </span>
            <br />
            <span className="text-gradient-blue relative inline-block">
              Important Documents
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-1 bg-primary/50 blur-[2px]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Store your essential documents securely and access them instantly with the Sempl NFC Key. No searching through folders or multiple apps.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Button size="lg" glow className="group">
              Activate Your Sempl Key
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="ghost">
              See how it works
            </Button>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          <AnimatedPhone />
        </motion.div>
      </div>
    </section>
  );
}
