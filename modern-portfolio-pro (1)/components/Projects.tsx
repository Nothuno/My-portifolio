
import React from 'react';
import ScrollReveal from './ScrollReveal';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6 text-center mb-16">
        <ScrollReveal>
          <h2 className="text-4xl font-bold mb-4">Meus Trabalhos</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Uma seleção de projetos recentes onde apliquei meus conhecimentos de design e desenvolvimento para criar valor real.
          </p>
        </ScrollReveal>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 100}>
            <div className="glass-card group rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-500">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <a href={project.link} className="p-4 bg-white rounded-full text-black hover:bg-violet-500 hover:text-white transition-colors">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                     </svg>
                   </a>
                </div>
              </div>
              <div className="p-8 text-left">
                <div className="flex gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full border border-violet-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <a href={project.link} className="inline-flex items-center text-sm font-bold text-white uppercase tracking-widest group-hover:gap-4 gap-2 transition-all">
                  Ver Detalhes 
                  <span className="text-violet-500">→</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
