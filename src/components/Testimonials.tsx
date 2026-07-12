import { motion } from "motion/react";
import { TestimonialsColumn, TestimonialItem } from "./ui/testimonials-columns-1";

const testimonials: TestimonialItem[] = [
  {
    name: "Mariana Souza",
    role: "Cliente de Reiki & Massagem",
    text: "Minha sessão de Reiki com a Cris foi uma experiência transformadora. Desde o primeiro instante em que entrei, me senti profundamente acolhida, respeitada e em plena paz. Saí me sentindo leve como há anos não sentia, com a mente serena e uma clareza revigorante.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "MS"
  },
  {
    name: "Juliana Mendes",
    role: "Empresária e Cliente de Limpeza",
    text: "O atendimento de Limpeza Energética trouxe uma leveza instantânea tanto para minha casa quanto para minha energia pessoal. A atmosfera do lar mudou por completo: as plantas reviveram, o sono da minha família melhorou e sinto que a prosperidade voltou a fluir livremente.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "JM"
  },
  {
    name: "Ricardo Fonseca",
    role: "Aluno da Formação em Reiki Usui",
    text: "Concluí todos os três níveis de formação em Reiki com a Cris Pires e posso afirmar que foi o melhor investimento que fiz na minha caminhada de autoconhecimento. A didática dela é completa, sensível, séria e muito profunda. Recomendo de olhos fechados!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "RF"
  },
  {
    name: "Gabriela Vasconcellos",
    role: "Cliente de Barras de Access",
    text: "As sessões de Barras de Access com a Cris abriram portas na minha mente que eu nem sabia que estavam fechadas. Consegui me libertar de padrões repetitivos e crenças limitantes sobre carreira. Sinto uma libertação indescritível e duradoura.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "GV"
  },
  {
    name: "Ana Laura B.",
    role: "Arquiteta e Cliente Regular",
    text: "As sessões de massagem e alinhamento dos chakras com a Cris são como um bálsamo para o corpo e a mente. Sinto que minha energia vital foi restaurada por completo, trazendo muito foco para o meu dia de trabalho.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "AL"
  },
  {
    name: "Mateus R.",
    role: "Diretor de Empresa Tecnológica",
    text: "Fazer a limpeza empresarial com a Cris destravou os negócios aqui na empresa. O ambiente ficou leve, produtivo e com uma harmonia nítida e renovada entre todos os colaboradores.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "MR"
  },
  {
    name: "Beatriz Gomes",
    role: "Psicóloga Clínica",
    text: "Sempre saio da consulta espiritual com uma clareza incrível sobre minhas escolhas de vida. A sensibilidade, escuta e intuição da Cris são incomparáveis e complementam demais o meu próprio bem-estar.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "BG"
  },
  {
    name: "Luciana S.",
    role: "Terapeuta Holística Iniciante",
    text: "Fiz a sintonização do Reiki Nível 2 e foi maravilhoso. A Cris tem uma didática amorosa, material excelente e nos acompanha de perto em todo o processo de adaptação e fluxo de energia.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "LS"
  },
  {
    name: "Pedro Henrique",
    role: "Designer de Interfaces",
    text: "A massagem relaxante combinada com Reiki é uma experiência que todos deveriam se dar de presente. Um acolhimento sincero e uma paz imensurável que se sente logo ao fechar a porta do consultório.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
    initials: "PH"
  }
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 lg:py-28 bg-[#F8F5F1] relative overflow-hidden">
      {/* Radiant backdrops style */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-lilac-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase font-sans">
              Relatos Sinceros
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-stone font-medium min-h-[48px]">
            Depoimentos & Vivências
          </h2>
          
          <p className="font-sans text-brand-stone/70 text-sm sm:text-base max-w-xl mx-auto">
            Histórias reais de quem vivenciou as terapias energéticas e as sintonizações sob a condução de Cris Pires.
          </p>
        </motion.div>

        {/* Highlight scrolling columns with nice fading gradient mask */}
        <div 
          style={{ 
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)", 
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)" 
          }}
          className="flex justify-center gap-6 mt-10 max-h-[640px] overflow-hidden"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={18} />
        </div>

      </div>
    </section>
  );
}
