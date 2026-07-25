import { useState, useEffect } from 'react';

export const useScrollSpy = (sectionIds: string[], offset = 100) => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          // Convertimos a coordenadas relativas al documento
          const elementTop = top + window.scrollY;
          const elementBottom = bottom + window.scrollY;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(id);
            return; // Encontramos la sección activa, salimos del bucle
          }
        }
      }
      
      // Si estamos en la parte superior (Hero), no hay sección activa en el Navbar
      if (window.scrollY < offset) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Ejecutar una vez al inicio
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
};