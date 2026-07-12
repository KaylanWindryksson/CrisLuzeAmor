import { Sparkles, ArrowUp, Instagram, Heart } from "lucide-react";
import { INSTAGRAM_URL, LOCATION_ADDRESS } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Cursos", href: "#cursos" },
    { name: "Benefícios", href: "#beneficios" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <footer className="bg-brand-stone text-brand-sand/80 pt-16 pb-12 border-t border-brand-lilac/10 relative overflow-hidden">
      
      {/* Delicate ambient layout graphics in footer */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-gold-light/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-brand-sand/10 pb-12">
          
          {/* Logo Name block Left column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex items-center gap-3 group"
            >
              <img
                src="https://i.imgur.com/wkIyq4L.png"
                alt="Logo Cris Pires"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain brightness-0 invert opacity-90 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-logo text-base tracking-widest text-[#fbf9f5] font-medium leading-none">
                  Cris Pires
                </span>
                <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-[#ebd6a3] font-semibold mt-0.5">
                  Terapias Integrativas
                </span>
              </div>
            </a>
            
            <p className="font-sans text-xs sm:text-sm text-brand-sand/65 max-w-sm leading-relaxed">
              Terapias energéticas, espiritualidade e bem-estar. Dedicada a abrir canais de luz, realinhar chakras e resgatar o seu equilíbrio físico-mental original de forma carinhosa e humanizada.
            </p>

            {/* Social Icons list */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-brand-sand/10 hover:bg-brand-gold hover:text-brand-stone flex items-center justify-center text-brand-sand transition-all duration-300"
                aria-label="Instagram de Cris Pires"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links Center column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[#ebd6a3] uppercase">
              Menu de Navegação
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-medium">
              {menuLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="hover:text-brand-gold-light transition-colors py-1 block"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Location details Right column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-[#ebd6a3] uppercase">
              Espaço Físico
            </h4>
            <p className="font-sans text-xs text-brand-sand/60 leading-relaxed max-w-xs">
              {LOCATION_ADDRESS}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sand/10 border border-brand-sand/20 text-[10px] uppercase font-bold tracking-widest text-brand-sand">
              <Sparkles className="w-3 h-3 text-brand-gold-light" />
              Santa Maria — RS
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright metadata with arrow up */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-sand/55 font-sans">
          
          <div className="flex flex-wrap items-center gap-1">
            <span>&copy; {new Date().getFullYear()} <strong>Cris Pires Terapias Holísticas</strong>. Todos os direitos reservados.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              Desenvolvido com <Heart className="w-3 h-3 fill-brand-gold text-brand-gold animate-pulse" /> em Santa Maria
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-gold text-[#fbf9f5] hover:text-brand-stone flex items-center justify-center transition-all duration-300"
            aria-label="Voltar para o topo"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

      </div>
    </footer>
  );
}
