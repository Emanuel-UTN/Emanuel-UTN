import { useTranslation } from 'react-i18next';

export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="min-h-[calc(100vh-64px)] flex flex-col justify-center items-start py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col justify-center items-start">
                        {/* Saludo inicial: Más pequeño, espaciado y vibrante */}
                        <p className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">
                            {t('hero.greeting')}
                        </p>
                        
                        {/* Nombre: Efecto de degradado para que destaque */}
                        <h1 className="text-5xl md:text-7xl font-extrabold text-gradient tracking-tight mb-4 pb-2">
                            {"[Emanuel Scrosati]"}
                        </h1>
                        
                        {/* Subtítulo: Mayor contraste para legibilidad */}
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-700 dark:text-gray-300 mb-6">
                            {t('hero.subtitle')}
                        </h2>
                        
                        {/* Descripción: Ancho máximo controlado y mejor altura de línea */}
                        <p className="max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                            {t('hero.description')}
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end mt-10 lg:mt-0">
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 group">
                            {/* Efecto de luz difuminada de fondo */}
                            <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-3xl transform -translate-y-4 translate-x-4"></div>
                            
                            {/* Contenedor de la imagen */}
                            <img 
                                src="/profile.jpg" 
                                alt="Emanuel Scrosati"
                                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-gray-800 rotate-2 group-hover:rotate-0 transition-transform duration-300"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};