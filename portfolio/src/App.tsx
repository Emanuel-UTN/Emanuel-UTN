import { Hero } from "./features/Hero/Hero"

function App() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 text-center">
          <Hero/>
        </div>
      </div>
    </main>
  )
}

export default App
