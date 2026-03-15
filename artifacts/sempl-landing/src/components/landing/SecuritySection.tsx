import { motion } from "framer-motion";
import { Shield, LockKeyhole, CloudCog, KeyRound } from "lucide-react";

export function SecuritySection() {
  const badges = [
    { icon: Shield, title: "End-to-End Encryption", desc: "All documents encrypted with AES-256" },
    { icon: LockKeyhole, title: "Secure PIN Protection", desc: "Multi-layer PIN authentication system" },
    { icon: CloudCog, title: "Private Cloud Storage", desc: "Your data is never shared or sold" },
    { icon: KeyRound, title: "You Control Your Data", desc: "Only you can access your documents" }
  ];

  return (
    <section id="security" className="py-32 relative overflow-hidden">
      {/* Heavy Blue Glow Background for Security Feel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-primary/20 border border-primary/30 text-primary">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Your Privacy Comes First</h2>
          <p className="text-xl text-white/70">Built with enterprise-grade security from the ground up.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-8 mb-16">
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-6 rounded-2xl border border-primary/20 bg-card/80 backdrop-blur-sm shadow-[0_4px_20px_rgba(59,130,246,0.05)]"
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
                <badge.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold">{badge.title}</h4>
                <p className="text-sm text-white/60">{badge.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-transparent via-primary/10 to-transparent border-y border-primary/20 text-center text-sm font-medium text-primary/80 tracking-wide uppercase"
        >
          256-BIT ENCRYPTION • SOC 2 COMPLIANT • ZERO-KNOWLEDGE ARCHITECTURE
        </motion.div>
      </div>
    </section>
  );
}
