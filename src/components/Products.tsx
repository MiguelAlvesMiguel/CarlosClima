import { motion } from "framer-motion";

const products = [
  {
    title: "Ar Condicionado",
    desc: "Sistemas split, multisplit, cassete e condutas para climatização total.",
    image:
      "https://images.pexels.com/photos/3964692/pexels-photo-3964692.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Câmaras Frigoríficas",
    desc: "Conservação e congelação industrial à medida do espaço.",
    image:
      "https://images.pexels.com/photos/31028648/pexels-photo-31028648.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Vitrinas Refrigeradas",
    desc: "Exposição refrigerada para pastelarias, charcutarias e comércio.",
    image:
      "https://images.pexels.com/photos/29409104/pexels-photo-29409104.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Cozinha Industrial",
    desc: "Equipamentos profissionais para hotelaria e restauração.",
    image:
      "https://images.pexels.com/photos/5779775/pexels-photo-5779775.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Lavagem Profissional",
    desc: "Máquinas de lavar louça e copos para alto rendimento.",
    image:
      "https://images.pexels.com/photos/10949030/pexels-photo-10949030.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Máquinas de Gelo",
    desc: "Produção contínua de gelo em cubo, escama ou granulado.",
    image:
      "https://images.pexels.com/photos/2909248/pexels-photo-2909248.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Bancadas e Armários Refrigerados",
    desc: "Frio profissional para preparação e armazenamento.",
    image:
      "https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Fornos Profissionais",
    desc: "Fornos a vapor, convecção e mistos UNOX e outras marcas.",
    image:
      "https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "Preparação Alimentar",
    desc: "Picadoras, cortadoras, batedeiras e processadores.",
    image:
      "https://images.pexels.com/photos/8629083/pexels-photo-8629083.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function Products() {
  return (
    <section
      id="produtos"
      className="py-24 bg-gradient-to-b from-brand-bg to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Produtos
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Produtos e{" "}
            <span className="text-gradient-brand">equipamentos profissionais</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Uma gama completa de equipamentos para climatização, frio e
            hotelaria.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-bold text-lg mb-1">{p.title}</h3>
                <p className="text-sm text-white/85 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300">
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
