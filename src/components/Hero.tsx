import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Award, MapPin, Wrench, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/hero-poster.jpg"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(26,108,146,0.45),transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex justify-center mb-8"
        >
          <img
            src="/assets/logo.png"
            alt="Carlos Clima"
            className="h-32 sm:h-40 lg:h-48 w-auto drop-shadow-[0_8px_30px_rgba(45,165,221,0.55)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6 text-sm font-medium"
        >
          <Star className="w-4 h-4 text-brand-primary fill-brand-primary" />
          +20 anos a climatizar o Algarve
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight mb-6 max-w-4xl mx-auto"
        >
          Frio Industrial, Climatização e{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, #5cc4ee 0%, #2da5dd 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Equipamentos Hoteleiros
          </span>{" "}
          no Algarve
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="text-lg text-white/85 mb-9 max-w-2xl mx-auto leading-relaxed"
        >
          Instalação, manutenção e assistência técnica para empresas, comércio,
          hotelaria e restauração. Soluções eficientes, duradouras e adaptadas
          ao seu espaço.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          <a
            href="#contactos"
            className="group inline-flex items-center gap-2 gradient-brand text-white font-semibold px-7 py-3.5 rounded-full shadow-2xl hover:shadow-brand-primary/40 transition-all hover:scale-105 animate-pulse-soft"
          >
            Pedir Orçamento
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/351919110970"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/25 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Falar no WhatsApp
          </a>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {[
            { icon: Award, label: "+20 anos de experiência" },
            { icon: MapPin, label: "Todo o Algarve" },
            { icon: Wrench, label: "Assistência especializada" },
            { icon: Star, label: "Marcas líderes" },
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className="flex items-center justify-center gap-2 text-sm text-white/90 bg-white/5 backdrop-blur border border-white/15 rounded-xl px-3 py-2.5"
            >
              <b.icon className="w-4 h-4 text-brand-primary shrink-0" />
              <span className="text-xs sm:text-sm">{b.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-brand-bg pointer-events-none" />
    </section>
  );
}
