import { motion } from "framer-motion";
import { Lock, SmartphoneNfc, FolderOpen } from "lucide-react";

export function HowItWorksSection() {
  const cards = [
    {
      icon: Lock,
      title: "Store",
      desc: "Securely upload your important documents in the Sempl app. Encrypted and safe.",
      color: "from-purple-500/20 to-purple-500/0",
      iconColor: "text-purple-400"
    },
    {
      icon: SmartphoneNfc,
      title: "Tap",
      desc: "Tap the Sempl keychain on the back of your phone. NFC technology does the rest.",
      color: "from-blue-500/20 to-blue-500/0",
      iconColor: "text-blue-400",
      anim: true
    },
    {
      icon: FolderOpen,
      title: "Access",
      desc: "Instantly view your documents anytime, anywhere. No searching required.",
      color: "from-emerald-500/20 to-emerald-500/0",
      iconColor: "text-emerald-400"
    }
  ];

  return (
    <section id="how-it-works" className="py-32 bg-black/50 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How Sempl Works</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative rounded-3xl border border-white/10 bg-white/[0.02] p-8 overflow-hidden group hover:border-white/20 transition-colors"
            >
              <div className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b ${card.color} opacity-50`} />
              
              <div className="relative z-10">
                <div className="h-16 flex items-center mb-6">
                  {card.anim ? (
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 rounded-full blur animate-ping" />
                      <card.icon className={`w-12 h-12 ${card.iconColor} relative z-10`} />
                    </div>
                  ) : (
                    <card.icon className={`w-12 h-12 ${card.iconColor}`} />
                  )}
                </div>
                
                <h3 className="text-2xl font-display font-semibold text-white mb-4">{card.title}</h3>
                <p className="text-white/60 leading-relaxed text-lg">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
