
import React from 'react';
import ScrollReveal from './ScrollReveal';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-8">Vamos Criar algo Incrível?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg">
            Estou sempre aberto a novos projetos, colaborações ou apenas um café virtual. 
            Conecte-se comigo através das redes sociais abaixo.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-20">
            {SOCIAL_LINKS.map((social) => (
              <a 
                key={social.name}
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 flex items-center justify-center rounded-full glass-card hover:bg-violet-600 hover:text-white transition-all duration-300 transform hover:-translate-y-2 group"
                title={social.name}
              >
                <span className="text-gray-400 group-hover:text-white transition-colors font-bold uppercase text-[10px] tracking-tighter">
                  {social.name}
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} - Desenvolvido com ❤️ por <span className="text-white font-medium">Seu Nome</span>
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-gray-500 hover:text-violet-500 uppercase tracking-widest">Política de Privacidade</a>
            <a href="#" className="text-xs text-gray-500 hover:text-violet-500 uppercase tracking-widest">Termos de Uso</a>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
