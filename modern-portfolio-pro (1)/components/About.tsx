
import React from 'react';
import ScrollReveal from './ScrollReveal';
import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="w-12 h-1 bg-violet-500 inline-block"></span>
              Sobre Mim
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Sou um entusiasta de tecnologia com mais de 5 anos de experiência transformando ideias complexas em interfaces elegantes. Meu foco é sempre no usuário final, garantindo que cada linha de código contribua para uma jornada fluida.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Atualmente trabalho com as tecnologias mais modernas do mercado, sempre buscando o equilíbrio perfeito entre design criativo e código limpo e escalável.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
              Minhas Habilidades
            </h2>
            <div className="space-y-6">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-300">{skill.name}</span>
                    <span className="text-violet-500">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-violet-500 transition-all duration-1000" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
