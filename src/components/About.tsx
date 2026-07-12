import { motion } from "motion/react";
import { Heart, Compass, Sparkles, Activity, GraduationCap } from "lucide-react";
import { differentiatorsList } from "../data";

// Small utility to map icon name to Lucide components
const IconResolver = ({ name, className }: { name: string; className: string }) => {
  switch (name) {
    case "Heart":
      return <Heart className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export default function About() {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Abstract circles for a premium, artistic depth */}
      <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-brand-lilac-light/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-brand-gold-light/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text/Bio Description Side */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-10 h-[1.5px] bg-brand-gold" />
              <span className="text-xs font-bold tracking-widest text-brand-gold uppercase">
                Conecte-se com a Essência
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-stone font-medium leading-tight">
              Acolhimento e sabedoria terapêutica para a sua caminhada de evolução
            </h2>
            
            <p className="font-sans text-brand-stone/75 leading-relaxed text-base sm:text-lg">
              Com sensibilidade, acolhimento e experiência em práticas terapêuticas e energéticas, a profissional oferece atendimentos voltados ao equilíbrio emocional, espiritual e físico.
            </p>
            
            <p className="font-sans text-brand-stone/70 leading-relaxed text-sm sm:text-base">
              Cada sessão é conduzida com cuidado, respeito e intenção voluntária de cura, proporcionando um espaço seguro de privacidade para autoconhecimento, restauração energética e reconexão íntima das suas forças essenciais.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-brand-lilac-light/30">
              <div>
                <span className="block font-serif text-3xl font-semibold text-brand-lilac-dark">100%</span>
                <span className="text-xs text-brand-stone/60 uppercase tracking-widest">Atendimento Humanizado</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-semibold text-brand-gold-dark">Todos</span>
                <span className="text-xs text-brand-stone/60 uppercase tracking-widest">Níveis de Reiki Usui</span>
              </div>
            </div>
          </div>

          {/* Cards Stack Side */}
          <div className="lg:col-span-6">
            <div className="space-y-4">
              <span className="block text-center lg:text-left text-xs font-semibold tracking-wider text-brand-stone/50 uppercase mb-2">
                Nossos Diferenciais de Atendimento
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {differentiatorsList.map((diff, idx) => (
                  <motion.div
                    key={diff.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-2xl bg-brand-sand border border-brand-lilac-light/25 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-brand-lilac-dark border border-brand-lilac-light/40 shadow-xs mb-3.5">
                      <IconResolver name={diff.iconName} className="w-5 h-5 text-brand-gold-dark" />
                    </div>
                    <h3 className="font-sans font-semibold text-sm sm:text-base text-brand-stone mb-1.5">
                      {diff.title}
                    </h3>
                    <p className="font-sans text-xs text-brand-stone/70 leading-relaxed">
                      {diff.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
