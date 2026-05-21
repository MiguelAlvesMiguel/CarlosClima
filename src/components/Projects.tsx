import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Instalação de Unidade de Ar Condicionado Comercial",
    desc: "Montagem e instalação de sistemas de climatização para espaços comerciais e hotelaria.",
    image:
      "https://images.pexels.com/photos/24828656/pexels-photo-24828656.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Climatização",
  },
  {
    title: "Montagem de Câmara Frigorífica Industrial",
    desc: "Instalação de evaporadores, unidades de frio e soluções completas de refrigeração industrial.",
    image:
      "https://images.pexels.com/photos/31028648/pexels-photo-31028648.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Frio Industrial",
  },
  {
    title: "Assistência Técnica Especializada",
    desc: "Manutenção e reparação de equipamentos de climatização, refrigeração e frio industrial.",
    image:
      "https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=1200",
    tag: "Assistência",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(45,165,221,0.18),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Projetos
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Projetos recentes
          </h2>
          <p className="text-white/70 text-lg">
            Uma amostra do nosso trabalho técnico em todo o Algarve.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden h-[420px] cursor-pointer"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-transparent" />

              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider bg-brand-primary/90 backdrop-blur text-white px-3 py-1.5 rounded-full">
                  {p.tag}
                </span>
              </div>
              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur border border-white/30 flex items-center justify-center text-white group-hover:bg-brand-primary group-hover:border-brand-primary transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-bold text-xl mb-2 leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
