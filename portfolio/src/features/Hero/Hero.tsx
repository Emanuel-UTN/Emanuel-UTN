// src/features/Hero/Hero.tsx
export const Hero = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-start py-20">
      <p className="text-blue-600 font-semibold tracking-wide uppercase mb-3">
        Hola, mi nombre es
      </p>
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-4">
        [Emanuel Scrosati].
      </h1>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-500 mb-6">
        Construyo soluciones mediante software.
      </h2>
      <p className="max-w-2xl text-lg text-gray-600 mb-10 leading-relaxed">
        Soy estudiante de Ingeniería en Sistemas radicado en Córdoba, Argentina. 
        Me especializo en diseñar arquitecturas eficientes, resolver problemas complejos 
        y transformar lógica estructurada en aplicaciones con impacto real. 
        Actualmente en búsqueda de una pasantía para aportar valor y seguir creciendo.
      </p>
      
      <div className="flex gap-4">
        <a 
          href="#proyectos" 
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          Ver mis proyectos
        </a>
        <a 
          href="https://github.com/Emanuel-UTN" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-8 py-3 bg-white text-gray-900 border border-gray-300 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          GitHub
        </a>
      </div>
    </section>
  );
};