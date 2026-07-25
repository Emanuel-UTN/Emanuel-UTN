import { useTranslation } from 'react-i18next';

export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="min-h-[80vh] flex flex-col justify-center items-start py-20">
            {/* Saludo inicial: Más pequeño, espaciado y vibrante */}
            <p className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">
                {t('hero.greeting')}
            </p>
            
            {/* Nombre: Efecto de degradado para que destaque */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-gradient tracking-tight mb-4 pb-2">
                {"{Emanuel Scrosati}"}
            </h1>
            
            {/* Subtítulo: Mayor contraste para legibilidad */}
            <h2 className="text-3xl md:text-5xl font-bold text-gray-700 dark:text-gray-300 mb-6">
                {t('hero.subtitle')}
            </h2>
            
            {/* Descripción: Ancho máximo controlado y mejor altura de línea */}
            <p className="max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                {t('hero.description')}
            </p>
        </section>
    );
};