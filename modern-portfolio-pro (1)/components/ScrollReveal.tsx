
import React, { useEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Quando entra na tela, adiciona a classe active com o delay especificado
          setTimeout(() => {
            if (ref.current) ref.current.classList.add('active');
          }, delay);
        } else {
          // Quando sai da tela (para cima ou para baixo), remove a classe active imediatamente
          if (ref.current) ref.current.classList.remove('active');
        }
      },
      { 
        threshold: 0.1, // Dispara quando 10% do elemento está visível
        rootMargin: "0px 0px -50px 0px" // Pequena margem para a animação começar um pouco antes de sumir totalmente
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
