import { motion } from 'motion/react';
import { ChevronRight, Youtube } from 'lucide-react';

export default function Hero() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-40 pb-20">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" 
            alt="Homem treinando intensamente"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Multi-layered Overlay for readability and atmosphere */}
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
          
          {/* Light accents */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/10 blur-[150px] opacity-30" />
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-brand text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-4 backdrop-blur-md relative z-20"
            >
              <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
              O Futuro do Treino Chegou!
            </motion.div>
 
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-2 text-center w-full px-4"
            >
              <h1 className="text-4xl md:text-7xl font-display font-black leading-none italic uppercase tracking-tighter text-white relative">
                Transforme <br />
                sua <span className="text-brand text-glow-brand">evolução</span>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand/10 blur-[120px] -z-10" />
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/40 text-xs md:text-sm font-black uppercase tracking-[0.4em] mb-4"
            >
              Tudo o que você precisa em seu lugar
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-center"
            >
              <a 
                href="https://pay.cakto.com.br/m3oumjh"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-10 py-5 bg-brand hover:bg-brand-light text-white text-xs font-black rounded-2xl transition-all shadow-[0_15px_40px_rgba(242,125,38,0.3)] uppercase tracking-[0.2em] hover:-translate-y-1 active:translate-y-0 overflow-hidden shrink-0 block"
              >
                <div className="relative z-10 flex items-center gap-2">
                  GARANTIR MEU ACESSO
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
