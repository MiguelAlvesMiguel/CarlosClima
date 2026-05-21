import { motion } from "framer-motion";
import { Wind, Snowflake, ChefHat, Check } from "lucide-react";

const services = [
  {
    icon: Wind,
    title: "Climatização & Ar Condicionado",
    text: "Instalação e manutenção de sistemas de climatização para habitação, comércio, escritórios, restaurantes e hotelaria.",
    bullets: ["Murais", "Multisplit", "Consolas", "Cassetes", "Condutas"],
    image:
      "https://images.pexels.com/photos/3964692/pexels-photo-3964692.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    icon: Snowflake,
    title: "Refrigeração Comercial e Industrial",
    text: "Câmaras frigoríficas, vitrinas refrigeradas, armários, bancadas, unidades condensadoras e soluções completas de frio.",
    bullets: [
      "Câmaras de conservação",
      "Câmaras de congelação",
      "Vitrinas refrigeradas",
      "Máquinas de gelo",
      "Centrais frigoríficas",
    ],
    image:
      "https://images.pexels.com/photos/29409104/pexels-photo-29409104.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    icon: ChefHat,
    title: "Equipamentos para Hotelaria e Restauração",
    text: "Equipamentos profissionais para restaurantes, cafés, pastelarias, hotéis, bares, talhos, lavandarias e comércio alimentar.",
    bullets: [
      "Fornos",
      "Lavagem profissional",
      "Preparação alimentar",
      "Cozinha industrial",
      "Frio alimentar",
    ],
    image:
      "https://images.pexels.com/photos/5779775/pexels-photo-5779775.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Serviços
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Soluções técnicas para empresas,{" "}
            <span className="text-gradient-brand">hotelaria e comércio</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Três áreas de especialidade que cobrem todas as necessidades técnicas
            do seu negócio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-100"
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl gradient-brand shadow-lg flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold mb-3 text-brand-navy">
                  {s.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {s.text}
                </p>
                <ul className="space-y-2">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm text-brand-navy/80"
                    >
                      <Check className="w-4 h-4 text-brand-primary flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
