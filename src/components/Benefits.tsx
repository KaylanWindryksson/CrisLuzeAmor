import { motion } from "motion/react";
import { Moon, HeartHandshake, Eye, Sun, Compass, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { benefitsList } from "../data";

const BenefitIcon = ({ iconName, className }: { iconName: string; className: string }) => {
  switch (iconName) {
    case "Moon":
      return <Moon className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "Eye":
      return <Eye className={className} />;
    case "Sun":
      return <Sun className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Leaf":
      return <Leaf className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 lg:py-28 bg-brand-sand/30 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-xs font-bold tracking-widest text-brand-gold uppercase">
              Alinhamento Integral
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-stone font-medium">
            Benefícios dos Atendimentos Energéticos
          </h2>
          
          <p className="font-sans text-brand-stone/70 text-sm sm:text-base max-w-xl mx-auto">
            Integração sutil de bem-estar corporal e alinhamento mental. Experimente os efeitos positivos de desacelerar e recalibrar suas energias.
          </p>
        </div>

        {/* Bento/Grid style representation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitsList.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group bg-white rounded-3xl p-6 border border-brand-lilac-light/20 shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Card visual hover background glow */}
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />
              
              <div className="space-y-4 relative z-10">
                {/* Glowing icon frame */}
                <div className="w-11 h-11 rounded-full bg-brand-lilac-light/40 flex items-center justify-center text-brand-lilac-dark group-hover:bg-brand-gold-light/40 group-hover:text-brand-gold-dark transition-colors duration-300">
                  <BenefitIcon iconName={benefit.iconName} className="w-5 h-5" />
                </div>

                <h3 className="font-serif text-base sm:text-lg font-medium text-brand-stone group-hover:text-brand-gold-dark transition-colors duration-200">
                  {benefit.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-brand-stone/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Background abstract layout bubble */}
              <div className="absolute -bottom-6 -right-6 w-16 h-16 rounded-full bg-brand-lilac-light/10 opacity-60 group-hover:scale-150 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Holistic Disclaimer Callout */}
        <div className="mt-12 text-center">
          <p className="text-[11px] sm:text-xs text-brand-stone/40 italic font-sans max-w-2xl mx-auto">
            * Nota de acolhimento ético: As práticas integrativas e vibracionais são complementares e não substituem tratamentos médicos convencionais de saúde integral, funcionando em sublime alinhamento terapêutico.
          </p>
        </div>

      </div>
    </section>
  );
}
