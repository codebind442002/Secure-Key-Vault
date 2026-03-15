import { motion } from "framer-motion";
import { CarFront, Plane, BatteryMedium, ShieldPlus } from "lucide-react";

export function UseCasesSection() {
  const cases = [
    {
      icon: CarFront,
      title: "Traffic Stop",
      desc: "Show your vehicle documents instantly when stopped by police without digging through your glovebox.",
      color: "bg-orange-500/10 text-orange-500 border-orange-500/20"
    },
    {
      icon: Plane,
      title: "Airport Security",
      desc: "Access travel documents and boarding passes without fumbling through bags or searching emails.",
      color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
    },
    {
      icon: BatteryMedium,
      title: "Dead Battery",
      desc: "Access docs from a friend's or official's phone even when yours is completely dead using your PIN.",
      color: "bg-red-500/10 text-red-500 border-red-500/20"
    },
    {
      icon: ShieldPlus,
      title: "Emergency Contacts",
      desc: "Share critical medical info and contacts with emergency responders instantly via NFC tap.",
      color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
    }
  ];

  return (
    <section id="use-cases" className="py-24 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for Real Life Moments</h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">Because emergencies don't wait for you to find the right folder.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {cases.map((scenario, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-6 p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-colors"
            >
              <div className={`p-4 rounded-2xl border ${scenario.color} shrink-0`}>
                <scenario.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{scenario.title}</h3>
                <p className="text-white/60">{scenario.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
