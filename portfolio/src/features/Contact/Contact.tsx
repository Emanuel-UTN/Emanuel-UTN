import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

export const Contact = () => {
  const { t } = useTranslation();

  const formspreeUrl = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`;

  return (
    <section id="contacto" className="py-24 scroll-mt-16 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          {t('contact.sectionTitle')}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
          {t('contact.subtitle')}
        </p>

        <form 
          action={formspreeUrl}
          method="POST" 
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-left"
        >
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {t('contact.name')}
            </label>
            <input 
              type="text" 
              name="name" 
              id="name" 
              required
              placeholder={t('contact.namePlaceholder')}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input 
              type="email" 
              name="email" 
              id="email" 
              required
              placeholder={t('contact.emailPlaceholder')}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            />
          </div>

          <div className="mb-8">
            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {t('contact.message')}
            </label>
            <textarea 
              name="message" 
              id="message" 
              rows={5} 
              required
              placeholder={t('contact.messagePlaceholder')}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
            ></textarea>
          </div>

          <Button type="submit" variant="primary" className="w-full">
            {t('contact.submitBtn')}
          </Button>
        </form>
      </div>
    </section>
  );
};