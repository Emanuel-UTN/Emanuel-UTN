import { Navbar } from './components/layout/Navbar';
import { About } from './features/About/About';
import { Hero } from './features/Hero/Hero';
import { Projects } from './features/Projects/Projects';
import { Contact } from './features/Contact/Contact';
import { Footer } from './components/layout/Footer';
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </div>

      <Footer />
      <Analytics />

    </main>
  )
}

export default App