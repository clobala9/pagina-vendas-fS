import { Dumbbell, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center orange-glow">
                <Dumbbell className="text-white" size={20} />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter uppercase italic text-white">FIT<span className="text-brand">SYNC</span></span>
            </div>
            <p className="text-white/20 text-[10px] uppercase tracking-[0.2em] font-bold">Domine seu corpo, conquiste sua mente.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-white/40 text-[10px] uppercase font-black tracking-[0.2em]">
            <a href="#" className="hover:text-brand transition-colors">Termos</a>
            <a href="#" className="hover:text-brand transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand transition-colors">Contato</a>
          </div>

          <div className="flex gap-4">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-brand hover:border-brand/40 group transition-all duration-300">
                <Icon size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center">
          <div className="text-white/10 text-[9px] uppercase tracking-[0.4em] font-black">
            © 2026 FitSync. Evolução Constante.
          </div>
        </div>
      </div>
    </footer>
  );
}
