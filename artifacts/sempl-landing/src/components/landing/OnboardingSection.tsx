import { motion } from "framer-motion";
import { Download, UploadCloud, Key, Zap } from "lucide-react";

export function OnboardingSection() {
  const steps = [
    { icon: Download, title: "Download App", desc: "Get Sempl on iOS or Android" },
    { icon: UploadCloud, title: "Upload Docs", desc: "Securely add your essentials" },
    { icon: Key, title: "Activate Key", desc: "Link your physical NFC device" },
    { icon: Zap, title: "Tap & Access", desc: "Instant access, anywhere" },
  ];

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Received Your Sempl Key? <span className="text-primary">Set It Up in Seconds</span>
          </h2>
          <p className="text-white/60">A frictionless onboarding experience designed for zero headaches.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glow-border p-6 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300 relative">
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-xs font-bold flex items-center justify-center text-white">
                  {i + 1}
                </div>
                <step.icon className="w-6 h-6 text-white/80 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/50">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
