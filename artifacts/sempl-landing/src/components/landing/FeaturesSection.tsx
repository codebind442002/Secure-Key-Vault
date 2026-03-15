import { motion } from "framer-motion";
import { Zap, Smartphone, ShieldAlert, BellRing, WifiOff, Radio } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Instant Document Access",
      desc: "Open your documents instantly without searching folders."
    },
    {
      icon: Smartphone,
      title: "Access Without Your Phone",
      desc: "Retrieve your documents from another phone using your secure PIN."
    },
    {
      icon: ShieldAlert,
      title: "Secure Document Vault",
      desc: "Your documents are encrypted and protected at all times."
    },
    {
      icon: BellRing,
      title: "Smart Reminders",
      desc: "Never miss important renewals, expirations, or updates."
    },
    {
      icon: WifiOff,
      title: "Works Online & Offline",
      desc: "Access your downloaded documents anytime with or without internet."
    },
    {
      icon: Radio,
      title: "NFC Technology",
      desc: "Industry-standard NFC tap technology built into every premium key."
    }
  ];

  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Everything You Need</h2>
          <p className="text-xl text-white/60 max-w-2xl">
            Sempl isn't just a hardware key, it's a comprehensive secure vault designed for modern life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glow-border p-8 rounded-2xl group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                <feat.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feat.title}</h3>
              <p className="text-white/60 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
