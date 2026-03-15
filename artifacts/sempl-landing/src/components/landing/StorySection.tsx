import { motion } from "framer-motion";
import { SearchX, CheckCircle2 } from "lucide-react";

export function StorySection() {
  return (
    <section className="py-24 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Why We Built Sempl</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
              <SearchX className="text-red-400 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white/90">The Problem</h3>
            <p className="text-lg text-white/60 leading-relaxed">
              People store important documents on their phones—but when they actually need them, they can't find them. Searching through messy folders, multiple photo albums, and old email attachments in stressful moments is a problem we all face.
            </p>
            
            {/* Abstract visual of messy files */}
            <div className="mt-8 relative h-40 rounded-2xl border border-white/10 bg-white/5 overflow-hidden flex items-center justify-center p-8">
              <div className="absolute w-24 h-32 border border-white/20 bg-white/5 rounded-xl -rotate-12 translate-x-8 opacity-50" />
              <div className="absolute w-24 h-32 border border-white/20 bg-white/5 rounded-xl rotate-6 -translate-x-12 opacity-50" />
              <div className="absolute w-24 h-32 border border-white/20 bg-white/5 rounded-xl -rotate-6 translate-y-4 opacity-50" />
              <span className="text-white/40 font-medium z-10 bg-black/50 px-4 py-2 rounded-lg backdrop-blur-md">Where is it?</span>
            </div>
          </motion.div>

          {/* Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <CheckCircle2 className="text-emerald-400 w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white/90">The Solution</h3>
            <p className="text-lg text-white/60 leading-relaxed">
              Sempl was built to change that. One physical key, one tap, instant access. Your documents are always exactly where you need them—organized, secure, and ready the moment you need them.
            </p>

            {/* Abstract visual of clean vault */}
            <div className="mt-8 relative h-40 rounded-2xl border border-primary/20 bg-primary/5 overflow-hidden flex items-center justify-center p-8">
              <div className="w-48 h-32 border border-primary/40 bg-primary/10 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.2)] flex flex-col p-4 gap-3 relative z-10 backdrop-blur-md">
                <div className="w-full h-3 bg-white/20 rounded-full" />
                <div className="w-3/4 h-3 bg-white/20 rounded-full" />
                <div className="mt-auto w-full flex justify-between">
                  <div className="w-8 h-8 rounded bg-primary/40" />
                  <div className="w-8 h-8 rounded bg-primary/40" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
