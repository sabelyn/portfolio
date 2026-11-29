import { Links } from './components/Links.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <Links />
      </main>
    </>
  )
}
