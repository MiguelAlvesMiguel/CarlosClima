import { Phone, Mail, MapPin } from "lucide-react";

const Facebook = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 17 22 12z"/>
  </svg>
);
const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(45,165,221,0.15),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="bg-white/95 rounded-2xl p-4 inline-block mb-5">
              <img
                src="/assets/logo.png"
                alt="Carlos Clima"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Comércio e assistência de equipamentos hoteleiros. Frio industrial
              e climatização no Algarve.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-brand-primary">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><a href="#hero" className="hover:text-brand-primary">Início</a></li>
              <li><a href="#servicos" className="hover:text-brand-primary">Serviços</a></li>
              <li><a href="#produtos" className="hover:text-brand-primary">Produtos</a></li>
              <li><a href="#marcas" className="hover:text-brand-primary">Marcas</a></li>
              <li><a href="#projetos" className="hover:text-brand-primary">Projetos</a></li>
              <li><a href="#contactos" className="hover:text-brand-primary">Contactos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-brand-primary">
              Contactos
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary" />
                <a href="tel:+351919110970" className="hover:text-white">91 911 0970</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-primary" />
                <a href="mailto:geral@carlosclima.pt" className="hover:text-white">geral@carlosclima.pt</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-primary" />
                Tavira, Algarve
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-brand-primary">
              Siga-nos
            </h4>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-primary border border-white/20 flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-primary border border-white/20 flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-white/50 mt-6">
              Horário: Seg–Sex 9h00–18h30
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
          <p>© 2026 Carlos Clima Unipessoal, Lda. Todos os direitos reservados.</p>
          <p>
            Website demo criado por{" "}
            <a
              href="https://nexosolutions.co"
              target="_blank"
              rel="noreferrer"
              className="text-brand-primary hover:underline"
            >
              Nexo Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
