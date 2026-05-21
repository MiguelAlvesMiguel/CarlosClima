import { motion } from "framer-motion";
import { Star, Quote, ExternalLink } from "lucide-react";

const testimonials = [
  {
    text: "Desde o primeiro contacto, demonstraram um nível de profissionalismo e atenção ao cliente que é raro nos dias de hoje. Foram transparentes na explicação das soluções, cumpriram todos os prazos combinados e demonstraram-se sempre disponíveis.",
    name: "HenrY Cl4sher",
    role: "Cliente Verificado",
    photo:
      "https://lh3.googleusercontent.com/a-/ALV-UjVykS5pCyoFlP2F8QS33rr8xemBwBLZmMhNVg1AwUFkX-8drlP_=s120-c-rp-mo-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xNNFdWWnVVa1ZOYUdvdGVsZzBkSFpoTjFWMVMyYxAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOlM4WVZuUkVNaGotelg0dHZhN1V1S2c%7C%7C?hl=en",
  },
  {
    text: "Já chamámos a Carlos Clima umas quantas vezes; problemas que outras empresas diziam não ter reparação. Respondem rápido, trabalham com eficiência e deixam tudo a funcionar como deve ser. Preços justos e sem complicações.",
    name: "Ketlen Araújo",
    role: "Cliente em Tavira",
    photo:
      "https://lh3.googleusercontent.com/a-/ALV-UjWrDhlqu29icJbXcC26Gs05_rsSbxl1r3X1oTxd4q72GwqxNyZy5w=s120-c-rp-mo-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xnd1FWUXdMWFpLZG5WWmVtVnVZelJVU2t0TlRsRRAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOlgwQVQwLXZKdnVZemVuYzRUSktNTlE%7C%7C?hl=en",
  },
  {
    text: "Já chamámos a Carlos Clima algumas vezes e correu sempre bem. São rápidos a responder e deixam tudo a funcionar como deve ser. Sem complicações, serviço direto e eficaz. Quando precisamos, voltamos a ligar.",
    name: "Ruben Pais",
    role: "Cliente Local",
    photo:
      "https://lh3.googleusercontent.com/a/ACg8ocI1LHWvXfbw_RDRSgK7qrB3Nv1fAfgs3j6QS1BJf0EAAw2xLQ=s120-c-rp-mo-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21kRmJYQktiRVl6V1ZOWmFYRkRja1ZJU0VWa1ZFRRAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOmdFbXBKbEYzWVNZaXFDckVISEVkVEE%7C%7C?hl=en",
  },
  {
    text: "Já utilizámos os serviços da Carlos Clima e ficámos satisfeitos. Resposta rápida, trabalho bem feito e sem complicações. Empresa de confiança para quem precisar de climatização ou frio.",
    name: "O Tacho",
    role: "Restauração",
    photo:
      "https://lh3.googleusercontent.com/a-/ALV-UjUEdm7vGxSkvGIYOH9lMMQHwnxloShXgLPq3ALyjmE1Gpj3PXw=s120-c-rp-mo-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25CbWNWVnRObGRtWlV4bU9VZDFkVzVLWTB3MmJuYxAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOnBmcVVtNldmZUxmOUd1dW5KY0w2bnc%7C%7C?hl=en",
  },
  {
    text: "Pessoal bem atento, recomendo. Ótimos profissionais.",
    name: "Veronica Oliveira",
    role: "Local Guide",
    photo:
      "https://lh3.googleusercontent.com/a-/ALV-UjW5sxh5Rjq61efZH4udcdg-JJ7zQPvp3hhx2X5oaIppg2RFPpeDsA=s120-c-rp-mo-ba3-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xOUlNUaDJkV1o0YTJwMloyTlpRVUZ1TlhjeGIwRRAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOlNRSTh2dWZ4a2p2Z2NZQUFuNXcxb0E%7C%7C?hl=en",
  },
  {
    text: "Avaliação 5 estrelas no Google. Serviço profissional e de confiança.",
    name: "Filipa Brito",
    role: "Cliente Google ★★★★★",
    photo:
      "https://lh3.googleusercontent.com/a-/ALV-UjXsjg9-GOu06eNHKILLZ1GVW0XmfE-khPHVCvOxaUDN-ZgwlWXo=s120-c-rp-mo-br100",
    url: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xGek1sVndOVVJCUTA1dFpEQXlTbUZzYlVaSk1rRRAB!2m1!1s0x0:0xfca0b050e02e6b8f!3m1!1s2@1:CAIQACodChtycF9oOlFzMlVwNURBQ05tZDAySmFsbUZJMkE%7C%7C?hl=en",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-brand-soft" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Testemunhos
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            O que dizem os{" "}
            <span className="text-gradient-brand">nossos clientes</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Avaliações reais e verificadas no Google.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="bg-white rounded-3xl p-7 shadow-lg hover:shadow-2xl transition-all border border-white relative flex flex-col"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-primary/15" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-brand-navy/85 text-sm leading-relaxed mb-6 flex-1">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-auto">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={t.photo}
                    alt={t.name}
                    loading="lazy"
                    className="w-11 h-11 rounded-full object-cover border-2 border-brand-primary/20 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-brand-navy text-sm truncate">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {t.role}
                    </div>
                  </div>
                </div>
                <a
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:text-brand-dark whitespace-nowrap"
                  aria-label="Ver avaliação no Google"
                >
                  Google <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/place/?q=place_id:ChIJ0000000000000000000000000000"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white border-2 border-brand-primary/30 text-brand-dark font-semibold px-6 py-3 rounded-full hover:border-brand-primary hover:shadow-lg transition-all"
          >
            Ver todas as opiniões no Google →
          </a>
        </div>
      </div>
    </section>
  );
}
