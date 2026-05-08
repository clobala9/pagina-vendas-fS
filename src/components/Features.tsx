import { motion } from 'motion/react';
import { Youtube } from 'lucide-react';

const features = [
  {
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    title: "Treinos Inteligentes",
    description: "Planilhas completas para hipertrofia, definição e emagrecimento, adaptadas à sua ficha pessoal."
  },
  {
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop",
    title: "Nutrição Estratégica",
    description: "Planos alimentares e receitas detalhadas com modo de preparo para otimizar sua meta real."
  },
  {
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
    title: "Evolução Visual",
    description: "Acompanhe seu progresso com fotos e metas claras, veja sua transformação dia após dias."
  },
  {
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop",
    title: "Progresso Semanal",
    description: "Gráfico intuitivo de rendimento nos exercícios e disciplina na alimentação."
  },
  {
    image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=1000&auto=format&fit=crop",
    title: "Impulso Motivacional",
    description: "Mensagens exclusivas para manter o foco total. Inicie seu treino com a mentalidade certa."
  },
  {
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1000&auto=format&fit=crop",
    title: "Execução Perfeita",
    description: "Acesso direto a tutoriais no YouTube para garantir que cada movimento seja feito corretamente."
  },
  {
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop",
    title: "Ritmo de Treino",
    description: "Playlists integradas com Spotify para você treinar com a trilha sonora ideal."
  },
  {
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1000&auto=format&fit=crop",
    title: "Objetivo Direto",
    description: "Fichas personalizadas que geram treinos específicos baseados nos seus dados e biotipo."
  }
];

export default function Features() {
  return (
    <section id="features" className="bg-black overflow-hidden relative border-t border-white/5">
      <div className="container mx-auto px-6 pt-12 pb-8">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-7xl font-display font-black mb-6 leading-none italic uppercase tracking-tighter text-white">
              Tudo o que você precisa <br />
              <span className="text-brand">Em um só lugar</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto text-sm md:text-base uppercase tracking-[0.3em] font-medium font-mono">
              Abaixo algumas funcionalidades do aplicativo
            </p>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full bg-white/5 gap-[1px] border-t border-b border-white/10">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="relative h-[250px] md:h-[320px] overflow-hidden group bg-black"
          >
            <img 
              src={feature.image} 
              alt={feature.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
            </div>
            <div className="absolute inset-0 flex flex-col p-6 text-center z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-full h-full flex flex-col items-center"
              >
                <div className="flex-1 flex flex-col justify-center transform transition-all duration-500 group-hover:-translate-y-4 px-2">
                  <div className="mb-3 h-1 w-8 bg-brand mx-auto rounded-full shadow-[0_0_15px_rgba(255,107,0,0.8)] group-hover:w-16 transition-all duration-500" />
                  <h3 className="text-2xl md:text-3xl font-display font-black text-white italic uppercase tracking-tighter leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] group-hover:text-brand transition-colors duration-500">
                    {feature.title}
                  </h3>
                </div>
                <div className="w-full">
                  <p className="text-white font-black text-[9px] md:text-[10px] leading-tight max-w-[240px] mx-auto uppercase tracking-[0.15em] pt-3 border-t border-white/10 group-hover:border-brand/30 transition-colors duration-500">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </div>
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-brand transition-all duration-300 opacity-30 group-hover:opacity-100 group-hover:w-4 group-hover:h-4" />
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-brand transition-all duration-300 opacity-30 group-hover:opacity-100 group-hover:w-4 group-hover:h-4" />
          </motion.div>
        ))}
      </div>

      {/* Banner Profissional: Ver como funciona */}
      <div className="py-10 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-3xl py-6 md:py-8 bg-white/[0.03] border border-white/10 rounded-2xl md:rounded-3xl relative overflow-hidden flex items-center justify-center group"
          >
            {/* Minimalist branding element */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand rounded-full opacity-50" />
            
            <span className="text-xl md:text-2xl font-display font-black text-white/90 uppercase italic tracking-wider">
              Ver como funciona
            </span>

            {/* Subtle interactive hint */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-brand transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Seção de Oferta Ultra-Compacta Profissional */}
      <div className="py-6 bg-black relative">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="relative glass rounded-3xl p-[1px] group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            
            <div className="bg-surface/90 backdrop-blur-3xl rounded-[1.4rem] px-8 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shimmer">
              <div className="text-center md:text-left flex-1 relative z-10">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
                  <span className="text-brand text-[8px] font-black uppercase tracking-[0.4em]">Oferta Vitalícia</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-black text-white uppercase italic tracking-tighter leading-none mb-2">
                  A Oferta Termina <span className="text-brand">Hoje</span>
                </h2>
                <p className="text-white/30 text-[9px] uppercase font-bold tracking-[0.2em]">Pagamento seguro • Acesso imediato</p>
              </div>
              
              <div className="flex flex-col items-center md:items-end relative z-10">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-white/20 text-xs line-through">R$ 59,99</span>
                  <div className="text-white text-4xl md:text-5xl font-display font-black tracking-tighter leading-none text-brand">
                    R$ 19,90
                  </div>
                </div>

                <a 
                  href="https://pay.cakto.com.br/m3oumjh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto px-10 py-4 bg-brand hover:bg-brand-light text-white text-[10px] font-black rounded-lg transition-all shadow-xl shadow-brand/20 uppercase tracking-[0.2em] transform hover:-translate-y-1 active:translate-y-0 text-center block"
                >
                  Garantir meu acesso
                </a>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-white/20 text-[8px] uppercase tracking-[0.3em] font-black italic">Aproveite o preço promocional de lançamento por tempo limitado</p>
        </div>
      </div>
    </section>
  );
}
