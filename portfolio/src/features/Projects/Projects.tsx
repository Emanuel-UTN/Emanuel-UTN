import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { projectsData, type Project } from '../../data/projects';
import { Button } from '../../components/ui/Button';
import { getTechBadge } from '../../data/skills';
import { Badge } from '../../components/ui/Badge';
import { SiGithub } from 'react-icons/si';
import { FiExternalLink } from 'react-icons/fi';

export const Projects = () => {
  const { t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  // Evita que el fondo haga scroll cuando el modal está abierto
  const toggleModal = (project: Project | null) => {
    setSelectedProject(project);
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  return (
    <section id="proyectos" className="py-24 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-12">
          {t('projects.sectionTitle')}
        </h2>

        {/* Grilla de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div 
              key={project.id} 
              className="card-container cursor-pointer flex flex-col group"
              onClick={() => toggleModal(project)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.images[0]} 
                  alt={t(`projects.items.${project.id}.title`)} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {t(`projects.items.${project.id}.title`)}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                  {t(`projects.items.${project.id}.shortDescription`)}
                </p>
                
                {/* CONTENEDOR INFERIOR EN COLUMNA */}
                <div className="mt-auto flex flex-col gap-4">
                  
                  {/* Fila 1: Etiquetas (Tags) */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => {
                      const config = getTechBadge(tag);
                      return (
                        <Badge key={tag} colorClass={config.colorClass} icon={config.icon}>
                          {config.name}
                        </Badge>
                      );
                    })}
                  </div>
                  
                  {/* Fila 2: Enlaces (Demo y GitHubs) - Alineados a la derecha */}
                  <div className="flex items-center justify-end gap-3 -mr-2">
                    
                    {/* Link a la Demo o Itch.io */}
                    {project.demoUrl && (
                      <a 
                        href={project.demoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-2"
                        aria-label="Demo"
                        title={t('projects.viewDemo')}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiExternalLink className="w-6 h-6" />
                      </a>
                    )}

                    {/* Link a GitHub Clásico */}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2"
                        aria-label="GitHub"
                        title={t('projects.viewGithub')}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <SiGithub className="w-6 h-6" />
                      </a>
                    )}

                    {/* Links a Múltiples Repos (Frontend y Backend) */}
                    {project.githubUrls && project.githubUrls.map((repo, index) => (
                      <a 
                        key={index}
                        href={repo.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-2"
                        aria-label={`GitHub ${repo.name}`}
                        title={repo.name}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <SiGithub className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:block">
                          {repo.name}
                        </span>
                      </a>
                    ))}
                    
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      {/* Ventana Modal a Pantalla Completa */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity">
          {/* Fondo clickeable para cerrar */}
          <div className="absolute inset-0" onClick={() => toggleModal(null)}></div>
          
          <div className="relative bg-white dark:bg-gray-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => toggleModal(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* IMAGEN DE PORTADA FIJA */}
            <div className="w-full h-64 sm:h-96">
              <img 
                src={selectedProject.images[0]} 
                alt={`${t(`projects.items.${selectedProject.id}.title`)} - Portada`} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t(`projects.items.${selectedProject.id}.title`)}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map(tag => {
                    const config = getTechBadge(tag);
                    return (
                      <Badge key={tag} colorClass={config.colorClass} icon={config.icon}>
                        {config.name}
                      </Badge>
                    );
                  })}
              </div>

              <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
                  {t(`projects.items.${selectedProject.id}.shortDescription`)}
                </p>

                {/* Obtenemos el array de párrafos usando returnObjects: true */}
                {(t(`projects.items.${selectedProject.id}.longDescription`, { returnObjects: true }) as string[]).map((paragraph, index) => {
                  
                  // Si el texto empieza con un guion, lo mostramos como un item de lista
                  if (paragraph.trim().startsWith('-')) {
                    return (
                      <li key={index} className="ml-6 mb-2 list-disc marker:text-blue-500">
                        {paragraph.replace('-', '').trim()}
                      </li>
                    );
                  }
                
                  // Si el texto empieza con /b, lo mostramos en negrita
                  else if (paragraph.trim().startsWith('/b')) {
                    return (
                        <p key={index} className='font-bold leading-relaxed mb-4'>
                            {paragraph.replace('/b', '').trim()}
                        </p>
                    )
                  }

                  // Si es un texto normal, lo mostramos como párrafo
                  return (
                    <p key={index} className="leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* GALERÍA DE IMÁGENES SECUNDARIAS */}
              {selectedProject.images.length > 1 && (
                <div className="mt-12 mb-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-800 pb-2">
                    {t('projects.imagesTitle')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Iteramos omitiendo la primera imagen (la de portada) */}
                    {selectedProject.images.slice(1).map((img, idx) => (
                      <div 
                        key={idx} 
                        className="cursor-pointer overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 group/gallery"
                        onClick={() => setFullscreenImage(img)}
                      >
                        <img 
                          src={img} 
                          alt={`Detalle ${idx + 1}`} 
                          // w-full y h-auto mantienen la relación de aspecto original
                          className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300 opacity-90 group-hover:opacity-100"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 flex gap-4">
                {selectedProject.githubUrl && (
                  <Button
                    variant="secondary"
                    href={selectedProject.githubUrl}
                    icon={
                      <SiGithub />
                    }
                  >
                    GitHub
                  </Button>
                )}
                {selectedProject.githubUrls && selectedProject.githubUrls.map((repo, index) => (
                  < Button key={index} title={repo.name} variant="secondary" href={repo.url} icon={<SiGithub/>}>
                    {repo.name}
                  </Button>
                ))}
                {selectedProject.demoUrl && (
                  <Button variant='outline' href={selectedProject.demoUrl} icon={<FiExternalLink/>}>
                    Demo
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* VISOR DE IMAGEN A PANTALLA COMPLETA (Z-index mayor al del modal) */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4 sm:p-8 animate-in fade-in duration-200 cursor-zoom-out"
          onClick={() => setFullscreenImage(null)}
        >
          <button 
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full transition-all"
            onClick={(e) => {
              e.stopPropagation();
              setFullscreenImage(null);
            }}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <img 
            src={fullscreenImage} 
            alt="Vista en pantalla completa" 
            className="max-w-full max-h-full object-contain rounded-md"
            onClick={(e) => e.stopPropagation()} // Evita que al hacer clic en la foto se cierre
          />
        </div>
      )}
      </div>
    </section>
  );
};