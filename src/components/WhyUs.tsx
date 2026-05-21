import { motion } from "framer-motion";
import { Search, ClipboardList, Wrench, HeadphonesIcon } from "lucide-react";

const items = [
  {
    icon: Search,
    title: "Avaliação no local",
    text: "Analisamos o espaço, as necessidades do negócio e as condições técnicas antes de propor a solução.",
  },
  {
    icon: ClipboardList,
    title: "Proposta personalizada",
    text: "Recomendamos equipamentos adequados ao consumo, utilização e dimensão do espaço.",
  },
  {
    icon: Wrench,
    title: "Instalação profissional",
    text: "Executamos a instalação com foco em eficiência, segurança e durabilidade.",
  },
  {
    icon: HeadphonesIcon,
    title: "Assistência contínua",
    text: "Acompanhamos o cliente com manutenção, reparação e apoio técnico especializado.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 gradient-brand-soft rounded-3xl -z-10" />
            <img
              src="/assets/van.jpg"
              alt="Carrinha Carlos Clima"
              loading="lazy"
              className="w-full rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl px-6 py-4 shadow-xl hidden sm:block">
              <div className="text-3xl font-extrabold text-gradient-brand">+20</div>
              <div className="text-xs font-semibold text-brand-navy/70 uppercase tracking-wider">
                anos no Algarve
              </div>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
                Porquê a Carlos Clima
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-10">
                Experiência técnica que se{" "}
                <span className="text-gradient-brand">nota no resultado</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-5">
              {items.map((it, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl hover:border-brand-primary/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center mb-4 shadow-lg">
                    <it.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-brand-navy mb-2">{it.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {it.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
