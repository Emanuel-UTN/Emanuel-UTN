import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';
import { getTechBadge, skillsData } from '../../data/skills';
import { Badge } from '../../components/ui/Badge';

export const About = () => {
  const { t, i18n } = useTranslation();

  const cvPath = `/cv/cv-${i18n.language}.pdf`;

  const getLanguageFlag = (langName: string) => {
    const lowerLang = langName.toLowerCase();
    
    if (lowerLang.includes('español') || lowerLang.includes('spanish')) {
      // Bandera de España (SVG)
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-4 h-4 rounded-full object-cover">
          <mask id="es-mask">
            <circle cx="256" cy="256" r="256" fill="white" />
          </mask>
          <g mask="url(#es-mask)">
            <rect width="512" height="512" fill="#c60b1e" />
            <rect y="128" width="512" height="256" fill="#ffc400" />
          </g>
        </svg>
      );
    }
    
    if (lowerLang.includes('inglés') || lowerLang.includes('english')) {
      // Bandera de Reino Unido (SVG)
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-4 h-4 rounded-full object-cover">
          <mask id="uk-mask">
            <circle cx="256" cy="256" r="256" fill="white" />
          </mask>
          <g mask="url(#uk-mask)">
            <rect width="512" height="512" fill="#012169" />
            <path d="M0 0l512 512m0-512L0 512" stroke="#fff" strokeWidth="120" />
            <path d="M0 0l512 512m0-512L0 512" stroke="#c8102e" strokeWidth="70" />
            <path d="M256 0v512M0 256h512" stroke="#fff" strokeWidth="160" />
            <path d="M256 0v512M0 256h512" stroke="#c8102e" strokeWidth="100" />
          </g>
        </svg>
      );
    }
    
    if (lowerLang.includes('italiano') || lowerLang.includes('italian')) {
      // Bandera de Italia (SVG)
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-4 h-4 rounded-full object-cover">
          <mask id="it-mask">
            <circle cx="256" cy="256" r="256" fill="white" />
          </mask>
          <g mask="url(#it-mask)">
            <rect width="512" height="512" fill="#eeeeee" />
            <rect width="170.7" height="512" fill="#009246" />
            <rect x="341.3" width="170.7" height="512" fill="#ce2b37" />
          </g>
        </svg>
      );
    }
    
    // Fallback genérico (Mundo)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    );
  };

  return (
    <section id="sobre-mi" className="py-24 scroll-mt-16 bg-white dark:bg-gray-800/50 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-12">
          {t('about.sectionTitle')}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Columna Izquierda: Biografía */}
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {(t('about.bio', { returnObjects: true }) as string[]).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            
            <div className="pt-6">
              <Button 
                variant="primary" 
                href={cvPath} 
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                }
              >
                {t('about.downloadCv')}
              </Button>
            </div>
          </div>

          {/* Columna Derecha: Skills */}
          <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
            
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 mt-0">
              Frontend
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillsData.front.map(skill => {
                const config = getTechBadge(skill);
                return (
                  <Badge key={skill} colorClass={config.colorClass} icon={config.icon}>
                    {config.name}
                  </Badge>
                );
              })}
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 mt-8">
              Backend
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillsData.back.map(skill => {
                const config = getTechBadge(skill);
                return (
                  <Badge key={skill} colorClass={config.colorClass} icon={config.icon}>
                    {config.name}
                  </Badge>
                );
              })}
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 mt-8">
              Frameworks
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillsData.frameworks.map(skill => {
                const config = getTechBadge(skill);
                return (
                  <Badge key={skill} colorClass={config.colorClass} icon={config.icon}>
                    {config.name}
                  </Badge>
                );
              })}
            </div>

            {/* Los idiomas quedan igual, como no están en el diccionario usarán el color por defecto */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 mt-8">
              {t('about.languagesTitle')}
            </h3>
            <div className="flex flex-wrap gap-3">
              {(t('about.languages', { returnObjects: true }) as string[]).map(lang => (
                <Badge 
                  key={lang} 
                  icon={getLanguageFlag(lang)}
                  colorClass="bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700"
                >
                  {lang}
                </Badge>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};