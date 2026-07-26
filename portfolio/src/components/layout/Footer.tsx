import { useTranslation } from 'react-i18next';
import { SiGithub, SiGmail, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Logo / Nombre en el Footer */}
        <a href="#" className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
          Emanuel<span className="text-blue-600">.dev</span>
        </a>

        {/* Enlaces a Redes */}
        <div className="flex space-x-6 mb-8">
          <a 
            href="https://github.com/Emanuel-UTN" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <SiGithub className="w-6 h-6" />
          </a>
          <a 
            href="https://linkedin.com/in/emanuel-scrosati/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn className="w-6 h-6" />
          </a>
          <a 
            href="mailto:emanuelscrosati@gmail.com" 
            className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
            aria-label="Email"
          >
            <SiGmail className="w-6 h-6" />
          </a>
          <a 
            href="https://wa.me/543541642528?text=Hola%20Emanuel,%20vi%20tu%20portfolio%20y%20me%20gustaría%20contactarte." 
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-green-500 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
            aria-label="WhatsApp"
          >
            <SiWhatsapp className="w-6 h-6" />
          </a>
        </div>

        {/* Textos legales / Copyright */}
        <div className="text-center text-gray-500 dark:text-gray-400 text-sm space-y-2">
          <p>&copy; {currentYear} Emanuel. {t('footer.rights')}</p>
          <p>{t('footer.builtWith')}</p>
        </div>
        
      </div>
    </footer>
  );
};