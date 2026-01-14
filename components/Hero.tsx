
import React from 'react';
import ScrollReveal from './ScrollReveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),rgba(0,0,0,0))]">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <ScrollReveal className="order-2 md:order-1">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Olá, eu sou <br />
            {/* TROQUE SEU NOME NA LINHA ABAIXO */}
            <span className="text-violet-500">Seu Nome</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
            {/* TROQUE SUA DESCRIÇÃO CURTA ABAIXO */}
            Desenvolvedor Frontend Sênior especializado em criar experiências digitais 
            modernas, responsivas e de alto desempenho.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 neon-glow"
            >
              Ver meus trabalhos
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 border border-white/10 hover:border-white/30 text-white font-semibold rounded-full transition-all duration-300"
            >
              Falar comigo
            </a>
          </div>
        </ScrollReveal>
        
        <ScrollReveal className="order-1 md:order-2 flex justify-center" delay={200}>
          <div className="relative group">
            <div className="absolute -inset-1 bg-violet-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            {/* TROQUE O LINK DA SUA FOTO NO 'src' ABAIXO */}
            <img 
              src="https://picsum.photos/seed/profile/400/400" 
              alt="Profile" 
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-black ring-2 ring-violet-500/20 shadow-2xl"
            />
          </div>
        </ScrollReveal>
      </div>

      {/* Indicador de Scroll Animado */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">Scroll</span>
        <div className="w-[20px] h-[35px] border-2 border-gray-600 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-violet-500 rounded-full scroll-indicator"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
