import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { useScrollSpy } from '../../hooks/useScrollSpy';

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const activeSection = useScrollSpy(['proyectos', 'sobre-mi', 'contacto']);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(nextLang);
  };

  const getLinkClasses = (sectionId: string) => {
    const baseClasses = "font-medium transition-colors duration-300";
    const isActive = activeSection === sectionId;
    
    return `${baseClasses} ${
      isActive 
        ? "text-blue-600 dark:text-blue-400" // Iluminado
        : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" // Normal
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Nombre */}
          <div className="flex-shrink-0">
            <a href="#" className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              Emanuel<span className="text-blue-600">.dev</span>
            </a>
          </div>

          {/* Enlaces de navegación (Ocultos en móviles muy pequeños, visibles en tablets/desktop) */}
          <div className="hidden sm:flex space-x-8">
            <a href="#proyectos" className={getLinkClasses('proyectos')}>
              {t('navbar.projects')}
            </a>
            <a href="#sobre-mi" className={getLinkClasses('sobre-mi')}>
              {t('navbar.aboutMe')}
            </a>
            <a href="#contacto" className={getLinkClasses('contacto')}>
              {t('navbar.contact')}
            </a>
          </div>

          {/* Controles de Configuración (Idioma y Tema) */}
          <div className="flex items-center space-x-2">
            
            {/* Botón de Idioma */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-2 rounded-md text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors uppercase"
              aria-label="Cambiar idioma"
            >
              {i18n.language === 'es' ? 'ES' : 'EN'}
            </button>

            {/* Separador visual */}
            <div className="h-5 w-px bg-gray-300 dark:bg-gray-700"></div>

            {/* Botón de Modo Oscuro / Claro */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? (
                // Ícono de Sol (Modo Claro)
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                // Ícono de Luna (Modo Oscuro)
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            
          </div>
        </div>
      </div>
    </nav>
  );
};