import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 md:py-4 backdrop-blur-2xl bg-black/40 border-b border-white/5"
    >
      {/* Brand Logo - Minimalist Professional Arrow */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-9 h-9 md:w-10 md:h-10 bg-white/[0.03] border border-white/10 rounded-xl flex items-center justify-center relative group overflow-hidden">
          <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 text-brand">
            <path d="M23 6L13.5 15.5L8.5 10.5L1 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 6H23V12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-xl md:text-2xl font-display font-black tracking-tighter uppercase italic text-white leading-none">FIT<span className="text-brand">SYNC</span></span>
      </div>
      
      {/* Navigation Links - Hidden on small mobile to avoid clutter */}
      <div className="hidden sm:flex items-center gap-8 md:gap-16 text-[10px] md:text-[11px] uppercase font-black tracking-[0.3em] md:tracking-[0.4em] text-white/40">
        <a href="#features" className="hover:text-brand transition-colors cursor-pointer whitespace-nowrap">Funcionalidades</a>
        <a href="#features" className="hover:text-brand transition-colors cursor-pointer whitespace-nowrap">Evolução</a>
      </div>

      {/* Action Button - Professional Semi-Transparent Style */}
      <div className="flex items-center shrink-0">
        <a 
          href="https://pay.cakto.com.br/m3oumjh"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative px-6 md:px-8 py-2.5 md:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black transition-all uppercase tracking-[0.2em] overflow-hidden whitespace-nowrap block"
        >
          <div className="relative z-10 flex items-center gap-2 text-white/70 group-hover:text-white transition-colors">
            COMEÇAR AGORA
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </a>
      </div>
    </motion.nav>
  );
}
