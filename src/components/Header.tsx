import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { getWhatsAppUrl, INSTAGRAM_URL } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Cursos", href: "#cursos" },
    { name: "Benefícios", href: "#beneficios" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Contato", href: "#contato" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-sand/85 backdrop-blur-md shadow-sm border-b border-brand-lilac-light/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#inicio");
            }}
            className="flex items-center gap-2.5 sm:gap-3.5 group"
          >
            <img
              src="https://i.imgur.com/wkIyq4L.png"
              alt="Logo Cris Pires"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-logo text-lg sm:text-xl tracking-wider text-brand-stone font-medium leading-none">
                Cris Pires
              </span>
              <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold mt-1">
                Terapias Integrativas
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-9 2xl:gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`text-[11px] xl:text-[12px] font-medium tracking-[0.08em] xl:tracking-[0.15em] uppercase transition-colors duration-200 relative py-1 whitespace-nowrap ${
                  activeSection === link.href.slice(1)
                    ? "text-[#7c3aed]"
                    : "text-brand-stone/60 hover:text-[#7c3aed]"
                }`}
              >
                {link.name}
                {activeSection === link.href.slice(1) && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#D4AF37] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getWhatsAppUrl("Olá Cris! Gostaria de agendar um atendimento terapêutico.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#D4AF37]/45 hover:border-[#D4AF37] text-brand-stone hover:bg-[#D4AF37]/5 text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300 tracking-wider uppercase"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              Agendar Consulta
            </a>
          </div>

          {/* Hamburger Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-stone/80 hover:text-brand-lilac-dark hover:bg-brand-lilac-light/20 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden bg-brand-sand border-b border-brand-lilac-light/35 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    activeSection === link.href.slice(1)
                      ? "bg-brand-lilac-light/30 text-brand-lilac-dark border-l-4 border-brand-gold"
                      : "text-brand-stone/80 hover:bg-brand-lilac-light/10 hover:text-brand-gold-dark"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-4">
                <a
                  href={getWhatsAppUrl("Olá Cris! Gostaria de agendar um atendimento terapêutico.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full justify-center inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Agendar Consulta
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
