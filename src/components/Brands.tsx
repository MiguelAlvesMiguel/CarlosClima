import { motion } from "framer-motion";

const brandLogos = [
  { name: "Magnus", src: "/assets/magnus-1.png" },
  { name: "Fiamma", src: "/assets/fiamma.jpg" },
  { name: "UNOX", src: "/assets/UNOX.png" },
  { name: "Univerbar", src: "/assets/univerbar-logo-600x315-1.png" },
  { name: "Sammic", src: "/assets/sammic.png" },
  { name: "Haier", src: "/assets/Haier-Logo.png" },
  { name: "Daikin", src: "/assets/DAIKIN_logo.svg_-2.png" },
  { name: "CORECO", src: "/assets/Brand_-CORECO.jpg" },
];

export default function Brands() {
  const loop = [...brandLogos, ...brandLogos];
  return (
    <section
      id="marcas"
      className="py-24 bg-gradient-to-b from-white to-brand-bg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Marcas
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Trabalhamos com{" "}
            <span className="text-gradient-brand">marcas de confiança</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Selecionamos equipamentos profissionais de marcas reconhecidas pela
            qualidade, eficiência e durabilidade.
          </p>
        </motion.div>

        <div className="hidden md:block relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />
          <div className="overflow-hidden">
            <div className="flex marquee-track animate-marquee gap-6">
              {loop.map((b, i) => (
                <div
                  key={i}
                  className="shrink-0 w-48 h-32 bg-white rounded-2xl shadow-md border border-slate-100 hover:border-brand-primary hover:shadow-xl transition-all flex items-center justify-center p-6"
                >
                  <img
                    src={b.src}
                    alt={b.name}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:hidden grid grid-cols-2 gap-4">
          {brandLogos.map((b) => (
            <div
              key={b.name}
              className="aspect-[3/2] bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center p-5"
            >
              <img
                src={b.src}
                alt={b.name}
                loading="lazy"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
