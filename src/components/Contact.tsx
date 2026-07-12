import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Instagram, MapPin, Clock, Phone, Send, CheckCircle2 } from "lucide-react";
import { getWhatsAppUrl, LOCATION_ADDRESS, INSTAGRAM_URL, servicesList } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form handle compilation
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !service) return;

    // Structured text compilation that triggers upon submit
    const textMessage = `Olá Cris Pires! Me chamo *${name}* (Contato: ${phone}).\nTenho interesse no serviço: *${service}*.\n\n*Mensagem:* ${message || "Sem dúvidas adicionais, aguardo contato para marcar!"}`;
    
    // Set success visibility
    setIsSubmitted(true);

    // After a minor wait, relocate them to WhatsApp
    setTimeout(() => {
      const waUrl = getWhatsAppUrl(textMessage);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 1800);
  };

  return (
    <section id="contato" className="bg-brand-sand relative">
      {/* 1. SEÇÃO DE CHAMADA PARA AÇÃO (CTA) */}
      <div className="py-20 lg:py-24 relative overflow-hidden bg-brand-stone text-white rounded-b-[60px] shadow-lg">
        {/* Abstract golden rotating graphics */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] aspect-square rounded-full border border-brand-gold/10 opacity-40 animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] aspect-square rounded-full border border-dashed border-brand-gold/10 opacity-30 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse" }} />
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-brand-lilac/10 blur-3.5xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-gold-light leading-tight">
              Pronta para iniciar sua jornada de equilíbrio e transformação?
            </h2>
            <p className="font-sans text-brand-lilac-light/75 text-sm sm:text-base max-w-xl mx-auto">
              Agende seu atendimento personalizado ou tire suas dúvidas sobre os níveis disponíveis da Formação em Reiki.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={getWhatsAppUrl("Olá Cris, estou pronta para escolher meu atendimento de equilíbrio e transformação!")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-brand-gold hover:bg-brand-gold-dark text-brand-stone font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 fill-brand-stone" />
              Falar pelo WhatsApp
            </a>
            
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/15 text-white font-medium border border-white/20 px-8 py-4 rounded-full transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Instagram className="w-5 h-5" />
              Siga no Instagram
            </a>
          </motion.div>
        </div>
      </div>

      {/* 2. SEÇÃO DE CONTATO */}
      <div className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Info Details Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-gold-dark uppercase block">
                Canais de Atendimento
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-brand-stone font-semibold">
                Estarei honrada em acolher sua energia
              </h3>
              <p className="font-sans text-brand-stone/70 text-sm">
                Entre em contato pelos fones disponíveis, siga nas redes sociais para conteúdos diários, ou preencha o formulário eletrônico de agendamento ao lado.
              </p>
            </div>

            <div className="space-y-5">
              
              {/* Card Address */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-lilac-light/25 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-brand-sand/50 flex items-center justify-center text-brand-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-sm text-brand-stone font-serif">Presencial em Santa Maria, RS</h4>
                  <p className="text-xs text-brand-stone/60 leading-relaxed mt-1">
                    {LOCATION_ADDRESS}
                  </p>
                </div>
              </div>

              {/* Card Timing schedule */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-lilac-light/25 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-brand-sand/50 flex items-center justify-center text-brand-lilac shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-sm text-brand-stone font-serif">Horários de Harmonização</h4>
                  <p className="text-xs text-brand-stone/60 leading-relaxed mt-1">
                    Segunda a Sexta: 08:30 às 19:30 <br />
                    Sábados alternados: 09:00 às 13:00 <br />
                    <span className="text-brand-gold-dark font-medium font-sans text-[10px] uppercase tracking-wider block mt-1">
                      (Apenas Atendimentos Agendados)
                    </span>
                  </p>
                </div>
              </div>

              {/* Social Contacts list */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-lilac-light/25 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-brand-sand/50 flex items-center justify-center text-brand-gold shrink-0">
                  <MessageSquare className="w-5 h-5 shadow-xs" />
                </div>
                <div>
                  <h4 className="font-medium text-sm text-brand-stone font-serif">Atendimento Direto</h4>
                  <p className="text-xs text-brand-stone/60 leading-relaxed mt-1">
                    WhatsApp: (55) 9702-8768
                  </p>
                  <a
                    href={getWhatsAppUrl("Olá Cris, gostaria de conversar de forma profissional.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] text-brand-gold hover:text-brand-lilac-dark font-semibold mt-2 transition-colors"
                  >
                    Conversar Agora
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Form Side Right Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-brand-lilac-light/20 shadow-lg relative">
            <h4 className="font-serif text-xl sm:text-2xl text-brand-stone font-semibold mb-6">
              Solicitar Agendamento
            </h4>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form-contact"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Input Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-name" className="text-xs font-semibold text-brand-stone/60 uppercase tracking-wider">
                        Seu nome completo
                      </label>
                      <input
                        type="text"
                        id="form-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Mariana Silva"
                        required
                        className="w-full bg-brand-sand text-brand-stone text-sm px-4 py-3 rounded-xl border border-brand-lilac-light/30 focus:outline-none focus:border-brand-gold transition-colors"
                      />
                    </div>

                    {/* Input Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-phone" className="text-xs font-semibold text-brand-stone/60 uppercase tracking-wider">
                        WhatsApp ou Telefone
                      </label>
                      <input
                        type="tel"
                        id="form-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ex: (55) 99999-9999"
                        required
                        className="w-full bg-brand-sand text-brand-stone text-sm px-4 py-3 rounded-xl border border-brand-lilac-light/30 focus:outline-none focus:border-brand-gold transition-colors"
                      />
                    </div>
                  </div>

                  {/* Dropdown service selected */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-service" className="text-xs font-semibold text-brand-stone/60 uppercase tracking-wider">
                      Serviço ou Curso de interesse
                    </label>
                    <select
                      id="form-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      required
                      className="w-full bg-brand-sand text-brand-stone text-sm px-4 py-3.5 rounded-xl border border-brand-lilac-light/30 focus:outline-none focus:border-brand-gold transition-colors"
                    >
                      <option value="">Selecione uma opção...</option>
                      <optgroup label="Cursos e Capacitações">
                        <option value="Formação Reiki Nível 1">Reiki Nível 1 — Despertar</option>
                        <option value="Formação Reiki Nível 2">Reiki Nível 2 — Expansão</option>
                        <option value="Formação Reiki Nível 3A">Reiki Nível 3A — Mestre Interior</option>
                        <option value="Formação Reiki Nível 3B / Mestrado">Reiki Nível 3B — Mestrado</option>
                      </optgroup>
                      <optgroup label="Serviços Individuais">
                        {servicesList.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title} ({srv.duration || "Consultar"})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  {/* Input Message description */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-message" className="text-xs font-semibold text-brand-stone/60 uppercase tracking-wider">
                      Sua Mensagem ou Dúvida (Opcional)
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Espaço para descrever sua intenção ou tirar dúvidas sobre o atendimento/agendamentos..."
                      className="w-full bg-brand-sand text-brand-stone text-sm px-4 py-3 rounded-xl border border-brand-lilac-light/30 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                    />
                  </div>

                  {/* Button trigger */}
                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md relative group overflow-hidden"
                  >
                    <span>Enviar Cuidado e Agendar</span>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="form-thanks"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-16 space-y-6 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-lilac-light/40 flex items-center justify-center text-brand-lilac-dark">
                    <CheckCircle2 className="w-10 h-10 text-brand-gold" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xl text-brand-stone font-semibold">
                      Agendamento Iniciado!
                    </h5>
                    <p className="font-sans text-sm text-brand-stone/70 max-w-sm mt-2">
                      Sua solicitação de agendamento foi preparada com carinho. Você será redirecionada para o WhatsApp de <strong>Cris Pires</strong> em instantes...
                    </p>
                  </div>

                  <div className="w-24 h-1 bg-brand-lilac-light rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.6 }}
                      className="h-full bg-brand-gold"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
