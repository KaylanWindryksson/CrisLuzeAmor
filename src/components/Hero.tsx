import { motion } from "motion/react";
import { Sparkles, ArrowRight, Sun } from "lucide-react";
import { getWhatsAppUrl } from "../data";
import heroBg from "../assets/images/clean_hero_bg_1780104728063.png";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-[#F8F5F1] overflow-hidden pt-24 pb-12 lg:pt-32"
    >
      {/* Premium background image with slow breathing scale animation (Luxury feel) */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none z-0 opacity-65"
        style={{ backgroundImage: `url(${heroBg})` }}
        animate={{
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Softer and optimized gradient overlay mesh (Ensuring readability on the left, clear details on the right) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5F1] via-[#F8F5F1]/85 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#F8F5F1]/90 via-transparent to-[#F8F5F1]/25 pointer-events-none z-0" />
      <div className="absolute inset-x-0 inset-y-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#E8D6FF]/15 via-transparent to-[#FFF6E5]/10 pointer-events-none z-0" />

      {/* Volumetric / Ethereal light rays behind the professional */}
      <div className="absolute right-0 top-1/4 w-[60%] h-[70%] overflow-hidden pointer-events-none z-0 hidden lg:block opacity-[0.22]">
        <svg className="w-full h-full text-[#FFF6E5]" viewBox="0 0 800 600" fill="none">
          <g filter="url(#glow-filter-bg)">
            <path d="M 600,300 L 0,150 L 0,100 Z" fill="currentColor" fillOpacity="0.15" />
            <path d="M 600,300 L 0,350 L 0,280 Z" fill="currentColor" fillOpacity="0.12" />
            <path d="M 600,300 L 200,600 L 50,600 Z" fill="currentColor" fillOpacity="0.18" />
            <path d="M 600,300 L 800,100 L 800,0 Z" fill="currentColor" fillOpacity="0.1" />
          </g>
          <defs>
            <filter id="glow-filter-bg" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="20" result="blur" />
            </filter>
          </defs>
        </svg>
      </div>

      {/* Top Left Leaf Silhouette - Elegant Translucent botanical drawing */}
      <div className="absolute top-[5%] left-[2%] w-72 h-72 text-[#D4AF37] opacity-[0.08] pointer-events-none z-0 select-none hidden sm:block">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.5">
          <path d="M5,5 Q35,25 65,65" />
          <path d="M17,14 C13,1 3,3 11,18 C19,21 24,13 17,14 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M29,23 C26,11 16,9 20,25 C26,29 31,21 29,23 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M41,33 C39,23 30,20 33,35 C39,40 43,32 41,33 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M53,46 C52,38 43,34 45,48 C49,53 55,45 53,46 Z" fill="currentColor" fillOpacity="0.15" />
        </svg>
      </div>

      {/* Bottom Right Leaf Silhouette - Elegant Palm/Fern */}
      <div className="absolute -bottom-12 -right-12 w-80 h-80 text-[#DCC2FF] opacity-[0.25] pointer-events-none z-0 select-none hidden md:block">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.4">
          <path d="M90,90 Q65,65 25,35" />
          <path d="M68,68 Q48,78 28,88" strokeWidth="0.3" />
          <path d="M58,58 Q38,65 18,73" strokeWidth="0.3" />
          <path d="M48,48 Q28,53 8,58" strokeWidth="0.3" />
          <path d="M38,38 Q18,41 -2,44" strokeWidth="0.3" />
          <path d="M78,73 Q58,53 38,33" strokeWidth="0.3" />
          <path d="M68,61 Q51,43 33,25" strokeWidth="0.3" />
          <path d="M58,51 Q43,33 28,15" strokeWidth="0.3" />
        </svg>
      </div>

      {/* Extra Soft Organic Glow Orbs (Breathing Aura Effect) */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.2, 0.3, 0.2],
          x: [0, 8, 0],
          y: [0, -12, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-[#E8D6FF]/25 blur-[120px] pointer-events-none z-0"
      />

      <motion.div
        animate={{
          scale: [1.05, 1, 1.05],
          opacity: [0.15, 0.25, 0.15],
          x: [0, -10, 0],
          y: [0, 12, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2.5
        }}
        className="absolute bottom-[5%] left-[5%] w-[550px] h-[550px] rounded-full bg-[#FFF6E5]/20 blur-[130px] pointer-events-none z-0"
      />

      {/* Fluid Energy Currents flowing from behind the therapist outwards to the left */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <svg className="absolute w-full h-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none">
          {/* Golden Current */}
          <motion.path
            d="M 1050,450 C 850,400 680,520 420,340 C 220,180 120,320 -100,280"
            stroke="#D4AF37"
            strokeWidth="0.75"
            strokeOpacity="0.14"
            fill="none"
            animate={{
              d: [
                "M 1050,450 C 850,400 680,520 420,340 C 220,180 120,320 -100,280",
                "M 1050,450 C 900,430 630,480 430,360 C 230,240 100,280 -100,300",
                "M 1050,450 C 850,400 680,520 420,340 C 220,180 120,320 -100,280"
              ]
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          {/* Lilac Current */}
          <motion.path
            d="M 1050,450 C 920,310 780,210 520,240 C 320,260 170,140 -100,90"
            stroke="#E8D6FF"
            strokeWidth="1.25"
            strokeOpacity="0.22"
            fill="none"
            animate={{
              d: [
                "M 1050,450 C 920,310 780,210 520,240 C 320,260 170,140 -100,90",
                "M 1050,450 C 980,330 730,240 540,210 C 350,180 140,160 -100,110",
                "M 1050,450 C 920,310 780,210 520,240 C 320,260 170,140 -100,90"
              ]
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
          />
          {/* Subtle Pink/Rosé Wave */}
          <motion.path
            d="M 1050,450 C 900,530 720,620 480,580 C 240,540 110,680 -100,600"
            stroke="#DCC2FF"
            strokeWidth="0.5"
            strokeOpacity="0.18"
            fill="none"
          />
        </svg>
      </div>

      {/* Gentle Floating Celestial Particles (Rose-Violet and Soft Gold Elegant Gems) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[
          { id: 1, top: "14%", left: "9%", size: "w-1 h-1", color: "bg-[#D4AF37]/45", delay: 0 },
          { id: 2, top: "24%", left: "86%", size: "w-1.5 h-1.5", color: "bg-[#E8D6FF]/65", delay: 1.8 },
          { id: 3, top: "67%", left: "7%", size: "w-2 h-2", color: "bg-[#D4AF37]/35", delay: 3.5 },
          { id: 4, top: "55%", left: "38%", size: "w-1 h-1", color: "bg-[#E8D6FF]/55", delay: 1.2 },
          { id: 5, top: "18%", left: "73%", size: "w-1.5 h-1.5", color: "bg-[#D4AF37]/40", delay: 2.8 },
          { id: 6, top: "82%", left: "80%", size: "w-2 h-2", color: "bg-[#DCC2FF]/50", delay: 4.5 },
          { id: 7, top: "43%", left: "14%", size: "w-1 h-1", color: "bg-[#D4AF37]/30", delay: 0.5 },
          { id: 8, top: "34%", left: "54%", size: "w-1.5 h-1.5", color: "bg-[#E8D6FF]/45", delay: 2.2 }
        ].map((pt) => (
          <motion.div
            key={pt.id}
            style={{ top: pt.top, left: pt.left }}
            animate={{
              y: [0, -28, 0],
              x: [0, 6, 0],
              opacity: [0.15, 0.65, 0.15],
              scale: [0.9, 1.25, 0.9]
            }}
            transition={{
              duration: 11 + pt.id * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: pt.delay
            }}
            className={`absolute rounded-full ${pt.size} ${pt.color} blur-[0.2px]`}
          />
        ))}

        {/* Delicate stars/sparkles */}
        <motion.div
          animate={{
            scale: [0.8, 1.15, 0.8],
            opacity: [0.12, 0.38, 0.12]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[26%] left-[11%] text-[#D4AF37]/25"
        >
          <Sparkles className="w-4 h-4" />
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.1, 0.28, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          className="absolute bottom-[36%] right-[18%] text-[#E8D6FF]/35"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy Column with Staggered Transition */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left z-10"
          >
            {/* Elegant Tag badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 self-center lg:self-start bg-[#E9D5FF]/30 border border-[#E9D5FF]/50 px-4.5 py-1.5 rounded-full text-[#7c3aed] text-xs font-semibold tracking-wider uppercase mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Espaço Integrativo Cris Pires
            </motion.div>

            {/* 1. Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-stone font-semibold leading-[1.12] tracking-tight mb-5"
            >
              Reconecte sua energia <br className="hidden sm:inline" />
              e encontre{" "}
              <span className="text-[#7c3aed] font-medium relative inline-block">
                equilíbrio interior
                <span className="absolute left-0 right-0 bottom-1 h-2 bg-[#E9D5FF]/50 -z-10 rounded-sm" />
              </span>
            </motion.h1>

            {/* 2. Subtexto */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg md:text-xl text-brand-stone/75 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6"
            >
              Terapias integrativas para restaurar sua harmonia, clareza mental e bem-estar emocional.
            </motion.p>

            {/* 3. Prova social */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 mb-8 text-xs sm:text-sm text-brand-stone/80"
            >
              {/* Avaliação 5 estrelas */}
              <div className="flex items-center gap-1.5 border-r border-brand-stone/15 pr-5 last:border-0 font-sans">
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <span className="font-bold tracking-wide text-brand-stone">5.0</span>
              </div>

              {/* +300 atendimentos realizados */}
              <div className="flex items-center gap-1.5 border-r border-brand-stone/15 pr-5 last:border-0 font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span className="font-medium text-brand-stone/80">
                  <strong className="font-bold text-brand-stone">+300</strong> atendimentos
                </span>
              </div>

              {/* Ambiente seguro e acolhedor */}
              <div className="flex items-center gap-1.5 font-sans">
                <svg className="w-4 h-4 text-[#7c3aed]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="font-medium text-brand-stone/80">Ambiente seguro e acolhedor</span>
              </div>
            </motion.div>

            {/* 4. CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={getWhatsAppUrl("Olá Cris! Gostaria de agendar uma consulta terapêutica.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#e6c24c] to-[#b8952b] hover:from-[#b8952b] hover:to-[#D4AF37] text-white font-semibold px-9 py-4 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.22)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.32)] transition-all duration-300 transform hover:-translate-y-0.5 tracking-wide text-sm font-sans"
              >
                Agendar Atendimento
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                onClick={() => handleScrollTo("#servicos")}
                className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-white text-brand-stone/80 hover:text-brand-stone font-semibold px-8 py-4 rounded-full border border-brand-stone/10 hover:border-brand-stone/25 shadow-sm hover:shadow transition-all duration-300 tracking-wide text-sm font-sans"
              >
                Conhecer Serviços
              </button>
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center relative mt-8 lg:mt-0">
            {/* Elegant luxury spa organic radial glow behind the therapist */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
                opacity: [0.55, 0.75, 0.55]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-tr from-[#E9D5FF]/40 via-[#f2e1a3]/20 to-[#E9D5FF]/30 rounded-full blur-[90px] opacity-75 w-85 h-85 sm:w-[480px] sm:h-[480px] m-auto z-0 pointer-events-none"
            />

            {/* Círculo translúcido dourado/lilás atrás dela */}
            <div className="absolute w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full border-2 border-dashed border-[#D4AF37]/25 bg-gradient-to-tr from-[#FDFBF7]/60 to-[#E9D5FF]/10 backdrop-blur-[3px] m-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none shadow-[inset_0_0_40px_rgba(212,175,55,0.05)]" />

            {/* Professional Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative z-10 max-w-[340px] sm:max-w-[460px] lg:max-w-[500px] xl:max-w-[540px] pointer-events-none select-none"
            >
              <div 
                className="relative overflow-hidden rounded-b-3xl"
                style={{ 
                  maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)" 
                }}
              >
                <img
                  src="https://i.imgur.com/lX0ZV9H.png"
                  alt="Cris Pires"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain filter drop-shadow-[0_15px_40px_rgba(212,175,55,0.18)] transition-transform duration-700 hover:scale-[1.01]"
                />
              </div>

              {/* Float indicators */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-16 -left-3 sm:-left-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-sm border border-[#D4AF37]/20 flex items-center gap-2 z-20"
              >
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span className="text-[10px] font-bold text-brand-stone uppercase tracking-widest">
                   Reiki Usui Master
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-sm border border-[#E9D5FF]/30 flex items-center gap-2 z-20"
              >
                <span className="text-[10px] font-bold text-[#7c3aed] uppercase tracking-widest">
                  ✨ Espaço Integrativo
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Elegant wave separation layout */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
