import { motion } from "framer-motion";
import { Award, Users, Truck, Wrench } from "lucide-react";

const stats = [
  { icon: Award, value: "+20", label: "Anos de experiência" },
  { icon: Users, value: "500+", label: "Clientes satisfeitos" },
  { icon: Truck, value: "9", label: "Concelhos no Algarve" },
  { icon: Wrench, value: "24/7", label: "Assistência técnica" },
];

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 gradient-brand" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_80%,rgba(11,37,51,0.4),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-dark rounded-2xl p-7 text-center text-white border-white/15"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold mb-1 tracking-tight">
                {s.value}
              </div>
              <div className="text-sm text-white/85 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
