import { useRoute } from './lib/router'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Practice } from './pages/Practice'
import { Attorneys } from './pages/Attorneys'
import { Testimonials } from './pages/Testimonials'
import { About } from './pages/About'
import { Contact } from './pages/Contact'

export default function App() {
  const route = useRoute()

  return (
    <div className="flex min-h-screen flex-col bg-brand text-ink">
      <Header />
      <main className="flex-1">
        {route.name === 'home' && <Home />}
        {route.name === 'practice' && <Practice />}
        {route.name === 'attorneys' && <Attorneys />}
        {route.name === 'testimonials' && <Testimonials />}
        {route.name === 'about' && <About />}
        {route.name === 'contact' && <Contact practice={route.practice} />}
      </main>
      <Footer />
    </div>
  )
}
