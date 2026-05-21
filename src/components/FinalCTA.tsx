import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-brand" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.18),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(11,37,51,0.3),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Precisa de uma solução de climatização ou frio industrial?
        </h2>
        <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Fale connosco e receba uma proposta ajustada ao seu espaço, ao seu
          equipamento e às necessidades do seu negócio.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contactos"
            className="group inline-flex items-center gap-2 bg-white text-brand-dark font-bold px-8 py-4 rounded-full shadow-2xl hover:scale-105 transition-all"
          >
            Pedir Orçamento
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/351919110970"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border-2 border-white/40 text-white font-bold px-8 py-4 rounded-full hover:bg-white/20 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Falar no WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}
