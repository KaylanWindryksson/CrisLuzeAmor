import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Calendar, Award, Sparkles, BookOpen, GraduationCap, CheckCircle2 } from "lucide-react";
import { reikiLevelsList, getWhatsAppUrl } from "../data";

export default function Courses() {
  const [activeIdx, setActiveIdx] = useState(0);

  const currentLevel = reikiLevelsList[activeIdx];

  // Helper arrays for level step tags
  const levelSteps = [
    { num: "01", name: "Shoden", desc: "Autocura & Despertar" },
    { num: "02", name: "Okuden", desc: "Símbolos & Distância" },
    { num: "03", name: "Shinpiden", desc: "Mestria de Si" },
    { num: "04", name: "Mestrado", desc: "Ensinar & Sintonizar" },
  ];

  return (
    <section id="cursos" className="py-20 lg:py-28 bg-[#faf9f6]/90 relative overflow-hidden">
      {/* Decorative gradient light overlays representing spiritual energy */}
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-brand-gold-light/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 bottom-1/4 w-[500px] h-[500px] rounded-full bg-brand-lilac-light/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 space-y-4"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase font-sans">
              Formações de Luz
            </span>
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-stone font-medium min-h-[48px]">
            Jornada do Reiki Usui Tradicional
          </h2>
          
          <p className="font-sans text-brand-stone/70 text-sm sm:text-base max-w-2xl mx-auto">
            Inicie no despertar sutil e expanda sua consciência de cura. Oferecemos sintonizações individuais sagradas e materiais didáticos completos para apoiar sua evolução reikiana.
          </p>
        </motion.div>

        {/* Dynamic Bento Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Vertical Timeline Selector */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 bg-white/40 border border-brand-lilac-light/15 p-6 rounded-3xl backdrop-blur-xs">
            <div className="mb-4">
              <span className="text-xs font-bold tracking-wider text-brand-stone/40 uppercase block mb-1">
                Progresso na Linhagem
              </span>
              <h3 className="font-serif text-lg text-brand-stone font-semibold">
                Níveis de Aprendizado
              </h3>
            </div>

            {/* Steps picker list */}
            <div className="flex sm:flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-3 sm:gap-2 lg:gap-3.5 pb-2 sm:pb-0 scroller-hidden">
              {reikiLevelsList.map((lvl, index) => {
                const step = levelSteps[index] || { num: `0${index + 1}`, name: "Reiki", desc: "Formação" };
                const isActive = activeIdx === index;
                
                return (
                  <button
                    key={lvl.id}
                    onClick={() => setActiveIdx(index)}
                    className={`flex-1 sm:flex-initial lg:w-full flex items-center gap-4 p-4 text-left rounded-2xl transition-all duration-300 relative border select-none whitespace-nowrap lg:whitespace-normal ${
                      isActive
                        ? "bg-white border-brand-lilac-light/40 shadow-xs ring-1 ring-brand-gold/15"
                        : "bg-transparent border-transparent text-brand-stone/50 hover:bg-white/50 hover:text-brand-stone"
                    }`}
                  >
                    {/* Level Number Circle */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm shrink-0 transition-colors ${
                      isActive 
                        ? "bg-brand-gold-light/45 text-brand-gold-dark font-bold" 
                        : "bg-brand-stone/5 text-brand-stone/55"
                    }`}>
                      {step.num}
                    </div>

                    <div className="flex flex-col min-w-0 pr-2">
                      <span className={`text-[10px] uppercase font-bold tracking-widest transition-colors ${
                        isActive ? "text-[#7c3aed]" : "text-[#7c3aed]/55"
                      }`}>
                        {lvl.level}
                      </span>
                      <span className={`text-sm font-serif font-semibold truncate ${
                        isActive ? "text-brand-stone" : "text-brand-stone/75"
                      }`}>
                        {step.name}
                      </span>
                      <span className="hidden sm:inline lg:inline text-[11px] text-brand-stone/50 truncate font-sans">
                        {step.desc}
                      </span>
                    </div>

                    {/* Right active indicator chevron */}
                    {isActive && (
                      <motion.div 
                        layoutId="activeCursosChevron"
                        className="hidden lg:block ml-auto text-brand-gold-dark"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Informational Callout under picker */}
            <div className="hidden lg:block border-t border-brand-lilac-light/20 pt-5 mt-4 space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-brand-stone">Iniciações Individuais</h4>
                  <p className="font-sans text-[11px] text-brand-stone/60 leading-relaxed mt-0.5">
                    Cada nível passa por um processo privado de sintonização sagrada com a Cris Pires.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-brand-stone">Material Completo</h4>
                  <p className="font-sans text-[11px] text-brand-stone/60 leading-relaxed mt-0.5">
                    Apostila detalhada passo a passo e emissão de certificado profissional oficial.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Active Level Detail Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLevel.id}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white border border-brand-lilac-light/20 p-6 sm:p-10 rounded-[36px] shadow-sm relative overflow-hidden"
              >
                {/* Visual sparkles overlay */}
                <div className="absolute top-8 right-10 text-brand-gold/25 pointer-events-none animate-pulse">
                  <Sparkles className="w-8 h-8" />
                </div>

                {/* Level Title Header */}
                <div className="border-b border-brand-lilac-light/20 pb-6 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lilac/10 text-brand-lilac-dark text-xs font-bold uppercase tracking-wider">
                      {currentLevel.level} — Reiki Tradicional Usui
                    </span>
                    
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-sand border border-brand-gold-light/40 text-xs text-brand-stone/75 font-sans font-medium">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold-dark" />
                      {currentLevel.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-brand-stone font-semibold leading-tight mb-2">
                    {currentLevel.title}
                  </h3>
                  
                  <blockquote className="border-l-2 border-brand-gold pl-4 font-serif text-sm italic text-brand-stone/60 py-0.5 my-3">
                    "{currentLevel.tagline}"
                  </blockquote>
                </div>

                {/* Level detailed description */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-sans text-xs uppercase font-bold tracking-widest text-[#7c3aed]">
                    O Propósito do Nível
                  </h4>
                  <p className="font-sans text-brand-stone/75 text-sm sm:text-base leading-relaxed">
                    {currentLevel.description}
                  </p>
                </div>

                {/* What candidate receives callout box */}
                <div className="bg-[#FAF8F5] border border-[#f0ece6] rounded-2xl p-4 sm:p-5 mb-8 flex flex-col sm:flex-row gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-stone/50 block">Entregues inclusos na inscrição:</span>
                    <p className="font-sans text-xs text-brand-stone/70 mt-1 leading-snug">
                      Ao se formar, você recebe <strong className="text-brand-stone font-semibold">apostila exclusiva diagramada</strong>, material complementar para o nível, sintonização sagrada individual e o <strong className="text-brand-stone font-semibold">certificado de conclusão nacional</strong>.
                    </p>
                  </div>
                </div>

                {/* Syllabus List Block */}
                <div className="space-y-4 border-t border-brand-lilac-light/10 pt-6">
                  <h4 className="font-serif text-base sm:text-lg text-brand-stone font-semibold flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-brand-lilac" />
                    Grade Curricular & Conteúdo Programático
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentLevel.syllabus.map((item, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        key={idx} 
                        className="flex items-start gap-3 bg-[#faf9f6]/40 hover:bg-[#faf9f6]/95 border border-brand-lilac-light/10 hover:border-brand-lilac-light/25 p-3 rounded-xl transition-all duration-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-sans text-xs text-brand-stone/85 leading-tight">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp Registration CTA block */}
                <div className="mt-10 pt-6 border-t border-brand-lilac-light/20 flex flex-col sm:flex-row items-center justify-between gap-5 bg-brand-sand/30 p-5 rounded-2xl">
                  <div className="text-center sm:text-left">
                    <span className="font-sans text-[11px] text-[#7c3aed] font-bold block uppercase tracking-wider">Próximas turmas abertas</span>
                    <p className="font-sans text-xs text-brand-stone/60 mt-0.5">Consulte os horários da iniciação presencial ou online.</p>
                  </div>

                  <a
                    href={getWhatsAppUrl(`Olá Cris! Gostaria de obter informações sobre vagas, valores e próximas turmas da Formação em Reiki Usui: ${currentLevel.level} - ${currentLevel.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-stone hover:bg-brand-stone/95 active:scale-98 text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md shadow-brand-stone/10"
                  >
                    <Award className="w-4 h-4 text-[#D4AF37]" />
                    Quero me inscrever neste nível
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
