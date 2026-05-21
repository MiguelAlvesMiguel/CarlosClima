import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    servico: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nTelefone: ${form.telefone}\nEmail: ${form.email}\nServiço: ${form.servico}\n\n${form.mensagem}`
    );
    window.location.href = `mailto:geral@carlosclima.pt?subject=Pedido de Or%C3%A7amento - ${encodeURIComponent(form.nome)}&body=${body}`;
    setSent(true);
  };

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const contactInfo = [
    { icon: Phone, label: "Telefone", value: "91 911 0970", href: "tel:+351919110970" },
    { icon: Mail, label: "Email", value: "geral@carlosclima.pt", href: "mailto:geral@carlosclima.pt" },
    { icon: MapPin, label: "Localização", value: "Tavira, Algarve", href: "#" },
    { icon: Clock, label: "Horário", value: "Seg–Sex: 9h00–18h30", href: "#" },
  ];

  return (
    <section id="contactos" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
            Contactos
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Fale <span className="text-gradient-brand">connosco</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Estamos à sua disposição para responder rapidamente ao seu pedido.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((c, i) => (
              <motion.a
                key={i}
                href={c.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-slate-100 hover:shadow-xl hover:border-brand-primary/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center shadow-lg shrink-0">
                  <c.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {c.label}
                  </div>
                  <div className="font-bold text-brand-navy">{c.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8 border border-slate-100"
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Field label="Nome" name="nome" value={form.nome} onChange={update("nome")} required />
              <Field label="Telefone" name="telefone" type="tel" value={form.telefone} onChange={update("telefone")} required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <Field label="Email" name="email" type="email" value={form.email} onChange={update("email")} required />
              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                  Serviço pretendido
                </label>
                <select
                  required
                  value={form.servico}
                  onChange={update("servico")}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-white"
                >
                  <option value="">Selecione um serviço</option>
                  <option>Climatização / Ar Condicionado</option>
                  <option>Refrigeração Comercial / Industrial</option>
                  <option>Equipamentos de Hotelaria</option>
                  <option>Assistência Técnica</option>
                  <option>Manutenção</option>
                  <option>Outro</option>
                </select>
              </div>
            </div>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                Mensagem
              </label>
              <textarea
                required
                rows={5}
                value={form.mensagem}
                onChange={update("mensagem")}
                placeholder="Descreva-nos o que precisa…"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full gradient-brand text-white font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="w-5 h-5" /> Enviado
                </>
              ) : (
                <>
                  Enviar Pedido <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
      />
    </div>
  );
}
