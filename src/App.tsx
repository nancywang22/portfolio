import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { profile } from './data'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="mx-auto flex max-w-6xl justify-between px-5 pb-10 font-mono text-[11px] text-muted sm:px-8">
        <span>
          © {YEAR} {profile.name.toLowerCase()}
        </span>

      </footer>
    </>
  )
}
