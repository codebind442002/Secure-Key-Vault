import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Carry Your Important Documents the <span className="text-primary">Smarter Way</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mb-10">
            Fast. Secure. Always Accessible.
          </p>
          <Button size="lg" glow className="text-lg px-12 py-6 rounded-2xl">
            Activate Your Sempl Key
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
