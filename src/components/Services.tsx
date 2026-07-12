import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Layers,
  Compass,
  Home,
  Briefcase,
  BrainCircuit,
  Activity,
  Smile,
  Clock,
  ExternalLink,
} from "lucide-react";
import { servicesList, getWhatsAppUrl } from "../data";
import { Service } from "../types";

// Icon mapper for high-quality representation
const ServiceIcon = ({ iconName, className }: { iconName: string; className: string }) => {
  switch (iconName) {
    case "Layers":
      return <Layers className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "BrainCircuit":
      return <BrainCircuit className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Smile":
      return <Smile className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");

  // Grouping categories dynamically
  const categories = [
    { id: "todos", name: "Todos" },
    { id: "cura", name: "Cura & Espiritualidade" },
    { id: "ambientes", name: "Ambientes" },
    { id: "massagens", name: "Massagens & Corporal" },
  ];

  const filterServices = (service: Service) => {
    if (selectedCategory === "todos") return true;
    if (selectedCategory === "cura") {
      return ["Reiki", "Cartas", "Espiritual", "Access"].includes(service.category);
    }
    if (selectedCategory === "ambientes") {
      return service.category === "Limpeza";
    }
    if (selectedCategory === "massagens") {
      return service.category === "Massagem";
    }
    return true;
  };

  const filteredServices = servicesList.filter(filterServices);

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-brand-sand/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-xs font-bold tracking-widest text-brand-gold uppercase">
              Rituais de Reequilíbrio
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-stone font-medium min-h-[48px]">
            Serviços Terapêuticos e Espirituais
          </h2>
          <p className="font-sans text-brand-stone/70 text-sm sm:text-base max-w-2xl mx-auto">
            Escolha a técnica ideal para o seu momento de vida. Atendimentos profundos focados na harmonização dos campos bioenergéticos, mente e corpo físico.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "bg-brand-lilac-dark text-white shadow-md shadow-brand-lilac/25"
                  : "bg-white text-brand-stone/75 border border-brand-lilac-light/30 hover:border-brand-lilac hover:text-brand-stone"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Services Grid with Framer Motion Layout Transitions */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true, margin: "-50px" }}
                key={service.id}
                className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white border border-brand-lilac-light/20 shadow-xs hover:shadow-lg transition-all duration-300"
              >
                {/* Background soft color glow effect */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-[100px] bg-brand-lilac-light/10 group-hover:bg-brand-gold-light/20 transition-colors duration-500 z-0 rounded-tr-3xl" />
                
                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between">
                    {/* Badge */}
                    <span className="text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-brand-lilac-light/30 text-brand-lilac-dark uppercase tracking-wider">
                      {service.categoryLabel}
                    </span>
                    
                    {/* Duration badge */}
                    {service.duration && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-sans text-brand-stone/50 font-medium">
                        <Clock className="w-3.5 h-3.5 text-brand-gold-dark" />
                        {service.duration}
                      </span>
                    )}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-brand-sand border border-brand-gold-light/40 flex items-center justify-center text-brand-gold-dark group-hover:scale-110 transition-transform duration-300">
                    <ServiceIcon iconName={service.iconName} className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-brand-stone font-medium group-hover:text-brand-lilac-dark transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-brand-stone/70 leading-relaxed mt-2.5">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action Button inside card */}
                <div className="relative z-10 pt-6 mt-6 border-t border-brand-lilac-light/20 flex items-center justify-between">
                  <span className="text-xs text-brand-stone/50 font-medium">
                    Santa Maria, RS
                  </span>
                  
                  <a
                    href={getWhatsAppUrl(`Olá Cris! Gostaria de agendar o serviço de: ${service.title}. Pode me passar os horários disponíveis?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold-dark group-hover:text-brand-lilac-dark transition-colors duration-200"
                  >
                    Agendar Sessão
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
