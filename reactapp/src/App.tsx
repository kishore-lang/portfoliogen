import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useEffect } from 'react'
import PortfolioEditor from './pages/PortfolioEditor'
import PublicPreview from './pages/PublicPreview'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'

function App() {
  const navigate = useNavigate()
  useEffect(() => {
    // simple auth redirect example
    const authed = !!localStorage.getItem('authUser')
    if (authed && location.pathname === '/login') navigate('/home')
  }, [navigate])

  const RequireAuth = ({ children }: { children: JSX.Element }) => {
    const authed = !!localStorage.getItem('authUser')
    return authed ? children : <Navigate to="/login" replace />
  }

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
        <Route path="/about" element={<RequireAuth><AboutPage /></RequireAuth>} />
        <Route path="/skills" element={<RequireAuth><SkillsPage /></RequireAuth>} />
        <Route path="/projects" element={<RequireAuth><ProjectsPage /></RequireAuth>} />
        <Route path="/contact" element={<RequireAuth><ContactPage /></RequireAuth>} />
        <Route path="/portfolio-editor" element={<RequireAuth><PortfolioEditor /></RequireAuth>} />
        <Route path="/preview/:userId" element={<PublicPreview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </div>
  )
}

export default App
