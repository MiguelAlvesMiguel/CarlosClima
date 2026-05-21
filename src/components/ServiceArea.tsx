import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const locations = [
  "Tavira",
  "Faro",
  "Olhão",
  "Loulé",
  "Vila Real de Santo António",
  "Castro Marim",
  "Albufeira",
  "Portimão",
  "Lagos",
];

export default function ServiceArea() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
              Cobertura
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              Assistência em todo o{" "}
              <span className="text-gradient-brand">Algarve</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Estamos sediados em Tavira e prestamos serviços de instalação,
              manutenção e assistência técnica em todo o Algarve.
            </p>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-bg border border-brand-primary/20 text-brand-dark font-semibold text-sm rounded-full hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {loc}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-md mx-auto"
          >
            <div className="absolute inset-0 gradient-brand rounded-full opacity-20 blur-3xl" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <iframe
                title="Mapa Algarve"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-9.0%2C36.95%2C-7.35%2C37.4&amp;layer=mapnik&amp;marker=37.127%2C-7.65"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            <div className="absolute -top-3 -right-3 glass rounded-2xl px-5 py-3 shadow-xl">
              <div className="text-xs font-semibold text-brand-navy/70 uppercase tracking-wider">
                Sediados em
              </div>
              <div className="text-xl font-extrabold text-gradient-brand">
                Tavira
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
